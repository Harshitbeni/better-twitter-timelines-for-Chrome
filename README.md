# Better Twitter Timelines

> Set your preferred pinned timeline as the default view on Twitter/X

Better Twitter Timelines is a Chrome extension that lets you automatically switch to your favorite pinned timeline when you visit Twitter/X, instead of always seeing the "For You" feed.

## Features

- 🎯 **Choose Your Default** - Select any of your pinned timelines (1-9) as your default home view
- 🎨 **Visual Selector** - Easy-to-use popup showing all your pinned timeline names
- ⚡ **Auto-Switch** - Automatically switches to your preferred timeline when loading Twitter/X
- 🔄 **Real-Time Updates** - Changes take effect immediately without needing to refresh
- 🌙 **Twitter-Styled UI** - Matches Twitter/X's dark mode design

## What Are Pinned Timelines?

Twitter/X allows you to "pin" custom lists to your home feed. These appear as tabs at the top of your timeline, next to "For You" and "Following". This extension lets you automatically switch to one of these pinned lists instead of seeing the default "For You" feed.

## Installation

### From Source (Development Mode)

1. **Download or Clone This Repository**
   ```bash
   git clone https://github.com/yourusername/better-twitter-timelines-for-Chrome.git
   cd better-twitter-timelines-for-Chrome
   ```

2. **Open Chrome Extensions Page**
   - Open Chrome
   - Go to `chrome://extensions/`
   - Or: Menu (⋮) → Extensions → Manage Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the `better-twitter-timelines-for-Chrome` folder
   - The extension icon should appear in your toolbar

## How to Use

### Step 1: Pin Some Timelines on Twitter/X

Before using this extension, you need to have pinned timelines on Twitter/X:

1. Go to [your Twitter/X Lists page](https://x.com/i/lists)
2. Find a list you want to pin
3. Click the **pin icon** (📌) next to the list name
4. The list will appear as a tab at the top of your home feed
5. Repeat for other lists you want quick access to

### Step 2: Select Your Default Timeline

1. **Open Twitter/X** in your browser ([x.com](https://x.com) or [twitter.com](https://twitter.com))

2. **Click the extension icon** in your Chrome toolbar

3. **Choose your default timeline** from the list:
   - You'll see all your pinned timelines with their names
   - Click on the one you want as your default
   - A checkmark (✓) confirms your selection

4. **Done!** Refresh Twitter/X to see it in action

### Step 3: Enjoy Your Custom Timeline

- Every time you visit Twitter/X home page, it will automatically switch to your preferred timeline
- You can still manually switch to other timelines at any time
- To change your default, just open the extension popup and select a different timeline

### Disabling Auto-Switch

If you want to temporarily disable the auto-switch feature:

1. Click the extension icon
2. Click the "Disable Auto-Switch" button
3. Twitter/X will now load the default "For You" feed

To re-enable, just select a timeline again from the popup.

## How It Works

The extension uses three main components:

1. **Content Script** (`content.js`) - Runs when you visit Twitter/X and injects the main script
2. **Main Script** (`script.js`) - Detects your pinned timelines and clicks your preferred one
3. **Popup** (`popup.html`, `popup.js`, `popup.css`) - Provides the interface to select your default timeline

The extension:
- Waits for Twitter/X to finish loading
- Finds the pinned timeline tabs in the navigation bar
- Clicks on your pre-selected timeline
- Works seamlessly with Twitter/X's single-page app architecture

## Troubleshooting

### "No pinned timelines found"

**Problem:** The extension says it can't find any pinned timelines.

**Solution:**
1. Make sure you've pinned at least one list on Twitter/X
2. Go to [x.com/i/lists](https://x.com/i/lists) and pin a list
3. Refresh Twitter and try again

### Extension doesn't switch timelines

**Problem:** The timeline doesn't automatically switch when loading Twitter/X.

**Solutions:**
1. Make sure you've selected a default timeline in the popup
2. Try refreshing the Twitter/X page
3. Check the browser console for errors (F12 → Console tab)
4. Reload the extension:
   - Go to `chrome://extensions/`
   - Click the reload icon (🔄) on the Better Twitter Timelines card

### Timeline switches but to the wrong one

**Problem:** It switches to a different timeline than expected.

**Solution:**
- The timelines are numbered left-to-right (1st, 2nd, 3rd, etc.)
- If you've rearranged your pinned lists, the numbers may have changed
- Open the popup to see the current order and reselect your preferred timeline

### Popup shows "Please open this on twitter.com or x.com"

**Problem:** The extension popup shows an error about not being on Twitter/X.

**Solution:**
- Make sure you're on twitter.com or x.com when opening the popup
- The extension can only read your timelines when you're on the Twitter/X website

## Privacy & Permissions

Better Twitter Timelines respects your privacy:

- ✅ **No data collection** - We don't collect or send any data anywhere
- ✅ **No tracking** - No analytics, no telemetry
- ✅ **Local storage only** - Your preference is stored locally on your computer
- ✅ **Open source** - All code is available for review

### Required Permissions

- **Storage** - To save your selected timeline preference locally
- **Scripting** - To read timeline names from the Twitter/X page
- **Host permissions (twitter.com, x.com)** - To run on Twitter/X websites only

## Known Limitations (v0.1.0)

- ⚠️ Only works on desktop Twitter/X (mobile.twitter.com may have issues)
- ⚠️ Requires page reload to apply changes (immediate switching coming in v0.2.0)
- ⚠️ Limited to 9 pinned timelines (most users have fewer than this)
- ⚠️ Basic placeholder icons (custom icons coming in future versions)

## Roadmap

Future enhancements planned:

- [ ] **Keyboard shortcuts** - Press 1-9 to quickly switch timelines
- [ ] **Better icons** - Custom-designed icons
- [ ] **Instant switching** - No page reload needed
- [ ] **Timeline position memory** - Remember scroll position when switching
- [ ] **Statistics** - Track which timeline you use most
- [ ] **Export/import settings** - Backup and share your configuration
- [ ] **Mobile support** - Better compatibility with mobile.twitter.com

## Development

### Project Structure

```
better-twitter-timelines-for-Chrome/
├── manifest.json          # Extension configuration
├── content.js            # Content script (bridge)
├── script.js             # Main logic (injected into page)
├── background.js         # Background service worker
├── popup.html            # Popup interface (HTML)
├── popup.js              # Popup logic (JavaScript)
├── popup.css             # Popup styling
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── generate-icons.py     # Icon generator (requires Pillow)
└── README.md            # This file
```

### Building

No build process required! This is a vanilla JavaScript extension.

To generate better icons:
```bash
pip install Pillow
python3 generate-icons.py
```

### Testing

1. Load the extension in Chrome (see Installation)
2. Open Twitter/X
3. Pin some lists if you haven't already
4. Click the extension icon and select a timeline
5. Refresh the page
6. Check browser console (F12) for logs prefixed with "Better Twitter Timelines:"

### Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Credits

- Inspired by [Control Panel for Twitter](https://github.com/insin/control-panel-for-twitter)
- Built with vanilla JavaScript
- Icons created with Python + Pillow

## License

MIT License - Feel free to use, modify, and distribute

Copyright (c) 2026 Better Twitter Timelines

## Support

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Look for existing [GitHub Issues](https://github.com/yourusername/better-twitter-timelines-for-Chrome/issues)
3. Open a new issue with:
   - Your Chrome version
   - Steps to reproduce the problem
   - Browser console errors (if any)

---

**Made with ❤️ for Twitter/X power users**

Enjoy your preferred timeline! 🎉
