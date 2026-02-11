// Content script: Runs in isolated extension context
// This script bridges the extension and the Twitter page

(function() {
  'use strict';

  console.log('Better Twitter Timelines: Content script loaded');

  // Get the saved configuration from Chrome storage
  chrome.storage.local.get({
    selectedTimeline: null,
    enabled: true
  }, (config) => {
    if (chrome.runtime.lastError) {
      console.error('Better Twitter Timelines: Error loading config:', chrome.runtime.lastError);
      return;
    }

    console.log('Better Twitter Timelines: Config loaded:', config);

    // Only inject if enabled
    if (!config.enabled) {
      console.log('Better Twitter Timelines: Extension is disabled');
      return;
    }

    // Inject the main script into the page context
    const script = document.createElement('script');
    script.src = chrome.runtime.getURL('script.js');
    script.onload = function() {
      console.log('Better Twitter Timelines: Main script injected');
      this.remove(); // Clean up after injection
    };
    script.onerror = function() {
      console.error('Better Twitter Timelines: Failed to inject main script');
    };

    // Inject configuration as a JSON script element
    // The main script will read this
    const configScript = document.createElement('script');
    configScript.type = 'text/json';
    configScript.id = 'better-twitter-timelines-config';
    configScript.textContent = JSON.stringify(config);

    // Inject both scripts into the page
    (document.head || document.documentElement).appendChild(configScript);
    (document.head || document.documentElement).appendChild(script);
  });

  // Listen for configuration changes from popup
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local') {
      console.log('Better Twitter Timelines: Configuration changed, reloading page to apply changes');

      // Update the config element if it exists
      const configElement = document.getElementById('better-twitter-timelines-config');
      if (configElement) {
        chrome.storage.local.get({
          selectedTimeline: null,
          enabled: true
        }, (config) => {
          configElement.textContent = JSON.stringify(config);

          // Dispatch custom event to notify the injected script
          const event = new CustomEvent('better-twitter-timelines-config-updated', {
            detail: config
          });
          document.dispatchEvent(event);
        });
      }
    }
  });
})();
