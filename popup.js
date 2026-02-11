// Popup script: Handles the extension popup UI and user interactions

(function() {
  'use strict';

  console.log('Better Timeline Popup: Initializing');

  // DOM elements
  let timelineListElement;
  let statusMessageElement;
  let disableButton;
  let disableButtonText;

  /**
   * Show a status message to the user
   */
  function showStatus(message, type = 'success', duration = 3000) {
    statusMessageElement.textContent = message;
    statusMessageElement.className = `status-message ${type}`;

    if (duration > 0) {
      setTimeout(() => {
        statusMessageElement.classList.add('hidden');
      }, duration);
    }
  }

  /**
   * Show error message with helpful instructions
   */
  function showError(message, showInstructions = false) {
    timelineListElement.innerHTML = `
      <div class="error-message">
        <span class="emoji">⚠️</span>
        <p>${message}</p>
        ${showInstructions ? `
          <div class="error-instructions">
            <strong>How to pin a timeline:</strong>
            <ol>
              <li>Go to your <a href="https://x.com/i/lists" target="_blank" style="color: #1d9bf0;">Lists page</a></li>
              <li>Find a list you want to pin</li>
              <li>Click the pin icon next to the list name</li>
              <li>The list will appear as a tab at the top of your home feed</li>
              <li>Come back here to select it as your default</li>
            </ol>
          </div>
        ` : ''}
      </div>
    `;
  }

  /**
   * Inject code into Twitter page to read timeline names
   * This function runs IN THE TWITTER PAGE context
   */
  function getTimelineNamesFromPage() {
    console.log('Better Twitter Timelines: Starting timeline detection...');

    // Strategy 1: Use the reliable data-testid selector
    let tablist = document.querySelector('[data-testid="ScrollSnap-List"]');

    // Strategy 2: Fallback to role-based selector
    if (!tablist) {
      console.log('Better Twitter Timelines: ScrollSnap-List not found, trying role="tablist"');
      tablist = document.querySelector('[role="tablist"]');
    }

    // Strategy 3: Fallback to navigation-based search
    if (!tablist) {
      console.log('Better Twitter Timelines: Trying nav-based search');
      const navs = document.querySelectorAll('nav[role="navigation"]:not([aria-label="Primary"])');
      for (const nav of navs) {
        const list = nav.querySelector('[role="tablist"]');
        if (list) {
          tablist = list;
          break;
        }
      }
    }

    if (!tablist) {
      console.log('Better Twitter Timelines: Timeline tablist not found');
      return [];
    }

    console.log('Better Twitter Timelines: Found timeline tablist');

    // Find all tab elements
    const tabs = tablist.querySelectorAll('[role="tab"]');
    console.log(`Better Twitter Timelines: Found ${tabs.length} total tabs`);

    if (tabs.length < 3) {
      console.log('Better Twitter Timelines: No pinned timelines found (only standard tabs)');
      return [];
    }

    // Skip first 2 tabs (For you, Following) - only get pinned timelines
    const pinnedTabs = [];

    tabs.forEach((tab, index) => {
      // Skip standard tabs (first 2 positions)
      if (index < 2) {
        console.log(`Better Twitter Timelines: Skipping standard tab at position ${index}: "${tab.textContent.trim()}"`);
        return;
      }

      // Get the text content
      const name = tab.textContent.trim();

      // Skip if empty
      if (!name) {
        console.log(`Better Twitter Timelines: Skipping tab at index ${index} (no text)`);
        return;
      }

      // Check if tab is visible
      const style = window.getComputedStyle(tab);
      const isVisible = style.display !== 'none' && style.visibility !== 'hidden';

      if (!isVisible) {
        console.log(`Better Twitter Timelines: Skipping hidden tab: "${name}"`);
        return;
      }

      // This is a pinned timeline!
      console.log(`Better Twitter Timelines: Including pinned timeline: "${name}" at position ${index}`);
      pinnedTabs.push({ name, index });
    });

    console.log(`Better Twitter Timelines: Found ${pinnedTabs.length} pinned timeline(s)`);

    return pinnedTabs;
  }

  /**
   * Load and display timeline options
   */
  async function loadTimelines() {
    try {
      // Get the currently selected timeline from storage
      const { selectedTimeline } = await chrome.storage.local.get({ selectedTimeline: null });

      // Get the active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      // Check if we're on Twitter/X
      if (!tab || (!tab.url.includes('twitter.com') && !tab.url.includes('x.com'))) {
        showError('Please open this extension on twitter.com or x.com', false);
        return;
      }

      // Inject script to read timeline names from the page
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: getTimelineNamesFromPage
      });

      const timelines = results[0].result;

      if (!timelines || timelines.length === 0) {
        showError('No pinned timelines found.', true);
        return;
      }

      console.log('Found timelines:', timelines);

      // Render the timeline list
      renderTimelines(timelines, selectedTimeline);

    } catch (error) {
      console.error('Error loading timelines:', error);
      showError(`Error: ${error.message}`, false);
    }
  }

  /**
   * Render the list of timelines
   */
  function renderTimelines(timelines, selectedIndex) {
    timelineListElement.innerHTML = '';

    timelines.forEach((timeline, index) => {
      const item = document.createElement('div');
      item.className = 'timeline-item';
      if (index === selectedIndex) {
        item.classList.add('selected');
      }

      const radioId = `timeline-${index}`;

      item.innerHTML = `
        <input type="radio"
               name="timeline"
               id="${radioId}"
               value="${index}"
               ${index === selectedIndex ? 'checked' : ''}>
        <label for="${radioId}">
          <span class="timeline-number">${index + 1}</span>
          <span class="timeline-name">${escapeHtml(timeline.name)}</span>
        </label>
      `;

      timelineListElement.appendChild(item);
    });

    // Add event listeners to all radio buttons
    const radioButtons = timelineListElement.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
      radio.addEventListener('change', handleTimelineSelect);
    });

    // Add click handlers to entire timeline items
    const timelineItems = timelineListElement.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
      item.addEventListener('click', (e) => {
        // Don't trigger if clicking the radio button itself
        if (e.target.type === 'radio') return;

        const radio = item.querySelector('input[type="radio"]');
        radio.checked = true;
        radio.dispatchEvent(new Event('change'));
      });
    });

    // Update disable button text
    updateDisableButtonText(selectedIndex !== null);
  }

  /**
   * Handle timeline selection
   */
  async function handleTimelineSelect(event) {
    const index = parseInt(event.target.value);

    try {
      // Save to storage
      await chrome.storage.local.set({ selectedTimeline: index, enabled: true });

      // Update visual selection
      const allItems = timelineListElement.querySelectorAll('.timeline-item');
      allItems.forEach(item => item.classList.remove('selected'));

      const selectedItem = event.target.closest('.timeline-item');
      selectedItem.classList.add('selected');

      // Show success message
      const timelineName = selectedItem.querySelector('.timeline-name').textContent;
      showStatus(`✓ Set "${timelineName}" as default`, 'success', 2000);

      // Update disable button
      updateDisableButtonText(true);

      console.log(`Timeline ${index + 1} selected`);

    } catch (error) {
      console.error('Error saving selection:', error);
      showStatus('Error saving selection', 'error', 3000);
    }
  }

  /**
   * Handle disable button click
   */
  async function handleDisableClick() {
    try {
      const { selectedTimeline } = await chrome.storage.local.get({ selectedTimeline: null });

      if (selectedTimeline !== null) {
        // Disable auto-switch
        await chrome.storage.local.set({ selectedTimeline: null, enabled: false });

        // Uncheck all radio buttons
        const radioButtons = timelineListElement.querySelectorAll('input[type="radio"]');
        radioButtons.forEach(radio => radio.checked = false);

        // Remove selection styling
        const allItems = timelineListElement.querySelectorAll('.timeline-item');
        allItems.forEach(item => item.classList.remove('selected'));

        showStatus('✓ Auto-switch disabled', 'success', 2000);
        updateDisableButtonText(false);

      } else {
        // Already disabled, re-enable by loading timelines again
        showStatus('Select a timeline to enable auto-switch', 'success', 2000);
      }

    } catch (error) {
      console.error('Error toggling extension:', error);
      showStatus('Error updating settings', 'error', 3000);
    }
  }

  /**
   * Update disable button text based on state
   */
  function updateDisableButtonText(isEnabled) {
    disableButtonText.textContent = isEnabled ? 'Disable Auto-Switch' : 'Auto-Switch Disabled';
  }

  /**
   * Escape HTML to prevent XSS
   */
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Detect the platform (iOS vs macOS) and apply appropriate class to body
   */
  function detectPlatform() {
    const platform = navigator.platform.toLowerCase();
    const userAgent = navigator.userAgent.toLowerCase();

    // Check for iOS devices
    const isIOS = /iphone|ipad|ipod/.test(userAgent) ||
                  /iphone|ipad|ipod/.test(platform);

    // Apply platform class to body
    document.body.classList.add(isIOS ? 'platform-ios' : 'platform-macos');

    console.log('Better Twitter Timelines: Platform detected -', isIOS ? 'iOS' : 'macOS');
  }

  /**
   * Initialize the popup
   */
  function init() {
    // Detect platform first
    detectPlatform();

    // Get DOM elements
    timelineListElement = document.getElementById('timeline-list');
    statusMessageElement = document.getElementById('status-message');
    disableButton = document.getElementById('disable-btn');
    disableButtonText = document.getElementById('disable-btn-text');

    // Add event listener to disable button
    disableButton.addEventListener('click', handleDisableClick);

    // Load and display timelines
    loadTimelines();
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
