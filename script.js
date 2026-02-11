// Main script: Runs in the page context (has full access to Twitter's DOM)
// This is where the magic happens - finding and clicking the pinned timeline

(function() {
  'use strict';

  console.log('Better Twitter Timelines: Main script executing');

  // Configuration (will be populated from injected config)
  let config = {
    selectedTimeline: null,
    enabled: true
  };

  // State tracking
  let lastUrl = location.href;
  let isProcessing = false;
  let hasTriedSwitch = false;

  /**
   * Wait for an element to appear in the DOM
   * Uses requestAnimationFrame for efficient polling
   */
  async function waitForElement(selector, timeout = 5000) {
    const startTime = performance.now();

    return new Promise((resolve) => {
      const check = () => {
        const element = document.querySelector(selector);

        if (element) {
          const elapsed = performance.now() - startTime;
          console.log(`Better Twitter Timelines: Found ${selector} in ${elapsed.toFixed(0)}ms`);
          resolve(element);
          return;
        }

        if (performance.now() - startTime > timeout) {
          console.log(`Better Twitter Timelines: Timeout waiting for ${selector}`);
          resolve(null);
          return;
        }

        requestAnimationFrame(check);
      };
      check();
    });
  }

  /**
   * Check if we're on a Twitter/X domain
   */
  function isOnTwitter() {
    return location.hostname.includes('twitter.com') ||
           location.hostname.includes('x.com');
  }

  /**
   * Check if we're on the home page
   */
  function isHomePage() {
    return /^\/home\/?(\?.*)?$/.test(location.pathname);
  }

  /**
   * Find all pinned timeline tabs in the navigation
   * Retries multiple times because Twitter loads tabs asynchronously
   */
  async function findPinnedTimelines(retryCount = 0, maxRetries = 5) {
    // Strategy 1: Use the reliable data-testid selector
    let tablist = await waitForElement('[data-testid="ScrollSnap-List"]', 3000);

    // Strategy 2: Fallback to role-based selector
    if (!tablist) {
      console.log('Better Twitter Timelines: ScrollSnap-List not found, trying role="tablist"');
      tablist = await waitForElement('[role="tablist"]', 3000);
    }

    // Strategy 3: Fallback to navigation-based search
    if (!tablist) {
      console.log('Better Twitter Timelines: Trying nav-based search');
      const nav = await waitForElement('nav[role="navigation"]:not([aria-label="Primary"])', 3000);
      if (nav) {
        tablist = nav.querySelector('[role="tablist"]');
      }
    }

    if (!tablist) {
      console.log('Better Twitter Timelines: Timeline tablist not found');
      return [];
    }

    console.log('Better Twitter Timelines: Found timeline tablist');

    // Find all tab elements
    const tabs = tablist.querySelectorAll('[role="tab"]');
    console.log(`Better Twitter Timelines: Found ${tabs.length} total tabs (attempt ${retryCount + 1}/${maxRetries + 1})`);

    if (tabs.length < 3) {
      // If we have retries left, wait and try again (tabs might still be loading)
      if (retryCount < maxRetries) {
        console.log(`Better Twitter Timelines: Only ${tabs.length} tabs found, waiting 1s before retry ${retryCount + 2}/${maxRetries + 1}...`);
        await new Promise(resolve => setTimeout(resolve, 1000));
        return findPinnedTimelines(retryCount + 1, maxRetries);
      }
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
      pinnedTabs.push(tab);
    });

    console.log(`Better Twitter Timelines: Found ${pinnedTabs.length} pinned timeline(s)`);

    // If no pinned timelines found and we have retries left, wait and try again
    // Twitter loads pinned timelines after the standard tabs
    if (pinnedTabs.length === 0 && retryCount < maxRetries) {
      console.log(`Better Twitter Timelines: No pinned timelines yet, waiting 1s before retry ${retryCount + 2}/${maxRetries + 1}...`);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return findPinnedTimelines(retryCount + 1, maxRetries);
    }

    return pinnedTabs;
  }

  /**
   * Main function: Switch to the preferred timeline
   */
  async function switchToPreferredTimeline() {
    // Prevent multiple simultaneous runs
    if (isProcessing) {
      console.log('Better Twitter Timelines: Already processing, skipping');
      return;
    }

    // Only run once per page load unless URL changes
    if (hasTriedSwitch && lastUrl === location.href) {
      return;
    }

    isProcessing = true;

    try {
      // Only run on home page
      if (!isHomePage()) {
        console.log('Better Twitter Timelines: Not on home page, skipping');
        return;
      }

      // Check if extension is enabled
      if (!config.enabled) {
        console.log('Better Twitter Timelines: Extension is disabled');
        return;
      }

      // Check if a timeline is selected
      if (config.selectedTimeline === null || config.selectedTimeline === undefined) {
        console.log('Better Twitter Timelines: No timeline selected yet');
        return;
      }

      const selectedIndex = parseInt(config.selectedTimeline);

      // Find all pinned timelines
      const pinnedTabs = await findPinnedTimelines();

      if (pinnedTabs.length === 0) {
        console.log('Better Twitter Timelines: No pinned timelines found. Please pin some lists first!');
        return;
      }

      // Check if the selected index is valid
      if (selectedIndex >= pinnedTabs.length) {
        console.log(`Better Twitter Timelines: Selected timeline #${selectedIndex + 1} doesn't exist (only ${pinnedTabs.length} available)`);
        return;
      }

      // Get the tab to click
      const targetTab = pinnedTabs[selectedIndex];

      // Check if it's already active
      const isActive = targetTab.getAttribute('aria-selected') === 'true';

      if (isActive) {
        console.log(`Better Twitter Timelines: Already on timeline #${selectedIndex + 1}`);
        hasTriedSwitch = true;
        return;
      }

      // Get the timeline name for logging (text is directly in the tab element)
      const timelineName = targetTab.textContent.trim() || `Timeline #${selectedIndex + 1}`;

      // Click to switch
      console.log(`Better Twitter Timelines: Switching to "${timelineName}" (position ${selectedIndex + 1})`);
      targetTab.click();

      hasTriedSwitch = true;

      // Small delay to let Twitter update the DOM, then verify
      setTimeout(() => {
        if (targetTab.getAttribute('aria-selected') === 'true') {
          console.log('Better Twitter Timelines: Successfully switched timeline ✓');
        } else {
          console.log('Better Twitter Timelines: Warning - aria-selected did not update as expected');
        }
      }, 1000);

    } catch (error) {
      console.error('Better Twitter Timelines: Error switching timeline:', error);
    } finally {
      isProcessing = false;
    }
  }

  /**
   * Handle URL changes (Twitter is a Single Page App)
   */
  function handleUrlChange() {
    const currentUrl = location.href;

    if (currentUrl !== lastUrl) {
      console.log('Better Twitter Timelines: URL changed from', lastUrl, 'to', currentUrl);
      lastUrl = currentUrl;
      hasTriedSwitch = false; // Reset so we can try switching again

      // Small delay to let Twitter render new content
      setTimeout(() => {
        switchToPreferredTimeline();
      }, 500);
    }
  }

  /**
   * Initialize the extension
   */
  function init() {
    console.log('Better Twitter Timelines: Initializing...');

    // Read the injected configuration
    const configElement = document.getElementById('better-twitter-timelines-config');
    if (configElement) {
      try {
        config = JSON.parse(configElement.textContent);
        console.log('Better Twitter Timelines: Configuration loaded:', config);
      } catch (error) {
        console.error('Better Twitter Timelines: Failed to parse config:', error);
      }
    } else {
      console.warn('Better Twitter Timelines: No configuration found, using defaults');
    }

    // Only run on Twitter/X
    if (!isOnTwitter()) {
      console.log('Better Twitter Timelines: Not on Twitter/X, exiting');
      return;
    }

    // Run initial switch after a delay to let Twitter load
    // Twitter loads tabs asynchronously, so we need to wait
    console.log('Better Twitter Timelines: Waiting 2s for Twitter to load tabs...');
    setTimeout(() => {
      console.log('Better Twitter Timelines: Starting initial timeline switch');
      switchToPreferredTimeline();
    }, 2000);

    // Watch for URL changes (SPA navigation)
    const observer = new MutationObserver(() => {
      handleUrlChange();
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    // Also listen for browser back/forward buttons
    window.addEventListener('popstate', () => {
      console.log('Better Twitter Timelines: popstate event detected');
      hasTriedSwitch = false;
      setTimeout(switchToPreferredTimeline, 300);
    });

    // Listen for configuration updates from the popup
    document.addEventListener('better-twitter-timelines-config-updated', (event) => {
      console.log('Better Twitter Timelines: Configuration updated via popup:', event.detail);
      config = event.detail;
      hasTriedSwitch = false; // Allow switching again
      switchToPreferredTimeline();
    });

    console.log('Better Twitter Timelines: Initialization complete');
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // DOM already loaded
    init();
  }
})();
