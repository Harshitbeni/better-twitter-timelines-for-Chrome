// Background service worker
// Handles extension lifecycle events and manages extension state

(function() {
  'use strict';

  console.log('Better Twitter Timelines: Background service worker initialized');

  /**
   * Handle extension installation
   */
  chrome.runtime.onInstalled.addListener((details) => {
    console.log('Better Twitter Timelines: Extension installed/updated', details.reason);

    if (details.reason === 'install') {
      // First time installation
      console.log('Better Twitter Timelines: First time installation detected');

      // Set default configuration
      chrome.storage.local.set({
        selectedTimeline: null,
        enabled: true
      }, () => {
        console.log('Better Twitter Timelines: Default configuration set');
      });

      // Open Twitter in a new tab to help user get started
      chrome.tabs.create({
        url: 'https://x.com/home'
      });

      // Optionally, you could show a welcome notification here
      // (requires 'notifications' permission in manifest)

    } else if (details.reason === 'update') {
      // Extension was updated
      const previousVersion = details.previousVersion;
      const currentVersion = chrome.runtime.getManifest().version;

      console.log(`Better Twitter Timelines: Updated from ${previousVersion} to ${currentVersion}`);

      // Handle any migration logic here if needed for future versions
    }
  });

  /**
   * Update extension icon based on enabled state
   */
  function updateIcon(enabled) {
    const iconSuffix = enabled ? '' : '-disabled';
    const title = enabled ? 'Better Twitter Timelines - Active' : 'Better Twitter Timelines - Disabled';

    // Note: We'd need disabled icon variants for this to work
    // For v0, we'll keep it simple and just update the title
    chrome.action.setTitle({ title });

    // If you create disabled icons, uncomment this:
    // chrome.action.setIcon({
    //   path: {
    //     16: `icons/icon16${iconSuffix}.png`,
    //     48: `icons/icon48${iconSuffix}.png`,
    //     128: `icons/icon128${iconSuffix}.png`
    //   }
    // });
  }

  /**
   * Listen for storage changes to update icon
   */
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local') {
      console.log('Better Twitter Timelines: Storage changed', changes);

      // Update icon if enabled state changed
      if (changes.enabled) {
        const isEnabled = changes.enabled.newValue;
        updateIcon(isEnabled);
      }

      // Or if selectedTimeline changed (null means disabled)
      if (changes.selectedTimeline) {
        const isEnabled = changes.selectedTimeline.newValue !== null;
        updateIcon(isEnabled);
      }
    }
  });

  /**
   * Initialize icon state on startup
   */
  chrome.storage.local.get({ selectedTimeline: null, enabled: true }, (config) => {
    const isEnabled = config.enabled && config.selectedTimeline !== null;
    updateIcon(isEnabled);
  });

  /**
   * Handle messages from content scripts (if needed in future)
   */
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Better Twitter Timelines: Message received', message);

    // Handle different message types
    if (message.type === 'timeline-switched') {
      console.log('Better Twitter Timelines: Timeline successfully switched', message.data);
      sendResponse({ success: true });
    }

    // Return true to indicate we'll send a response asynchronously
    return true;
  });

  console.log('Better Twitter Timelines: Background service worker ready');

})();
