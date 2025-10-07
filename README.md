# Grok Omnibox Extension

A Chrome extension that allows you to quickly search Grok (X's AI assistant) directly from your browser's omnibox by typing `g <query>`.

## Features

- **Quick Access**: Type `g <your query>` in the Chrome omnibox to instantly search Grok
- **Smart Navigation**: Automatically opens Grok in a new tab, current tab, or background tab based on your selection
- **Auto-Fill**: Automatically fills and submits your query to Grok's interface
- **Universal Compatibility**: Works with both `grok.com` and X's integrated Grok UI

## Installation

### From Source (Developer Mode)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the project directory
5. The extension should now appear in your extensions list

### Using the Extension

1. After installation, you'll see a new omnibox keyword `g` available
2. Click in the omnibox and type `g` followed by a space
3. Type your query and press Enter
4. Your query will be automatically sent to Grok

## How It Works

The extension consists of three main components:

### 1. Background Script (`background.js`)
- Listens for omnibox input with the keyword `g`
- Constructs the appropriate Grok URL with your query
- Opens the URL in a new tab (or current tab based on your choice)

### 2. Content Script (`content.js`)
- Runs on Grok.com and X's Grok interface pages
- Automatically finds the query input field on the page
- Fills in your search query and submits it
- Supports different input types: textarea, contenteditable, and regular input fields

### 3. Manifest (`manifest.json`)
- Defines the extension configuration
- Sets up the omnibox keyword `g`
- Configures permissions and content script injection

## Configuration

The extension is configured to use `grok.com` by default. If you prefer X's integrated Grok UI, you can modify the URL in `background.js`:

```javascript
// Change this line in background.js:
let url = `https://grok.com/#q=${encoded}`;

// To this:
let url = `https://x.com/i/grok#q=${encoded}`;
```

## Permissions

The extension requires the following permissions:
- `tabs`: To open new tabs and navigate
- `scripting`: To inject content scripts
- `activeTab`: To interact with the current tab
- Host permissions for `grok.com` and `x.com` domains

## Browser Compatibility

- Chrome (Manifest V3)
- Other Chromium-based browsers (Edge, Brave, etc.)

## Development

### Project Structure

```
grok-ombibox/
├── manifest.json          # Extension configuration
├── background.js          # Service worker for omnibox handling
├── content.js            # Script injected into Grok pages
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   └── icon128.png
└── README.md
```

### Making Changes

1. Modify the source files as needed
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

## License

This project is open source. Feel free to use, modify, and distribute as needed.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Disclaimer

This extension is not officially affiliated with X (formerly Twitter) or Grok. It's an independent project created to enhance user experience with Grok.
