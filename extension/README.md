# Project Titan Browser Extension

Universal Price Intelligence Platform - Browser Extension

## Installation

### Development Mode

1. Open Chrome/Edge and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked"
4. Select the `extension` folder

### Features

- **One-Click Tracking**: Track any product price with a single click
- **Floating Button**: Convenient floating button on product pages
- **Real-time Alerts**: Get notified when prices drop
- **Seamless Integration**: Works with the web dashboard
- **Auto Price Detection**: Automatically detects prices on pages

## Usage

1. Navigate to any product page
2. Click the floating "Track Price" button
3. View tracked items in your dashboard
4. Get notifications when prices drop

## Configuration

The extension connects to the backend API at `http://localhost:5000/api` by default.

To change the API URL, update the `API_URL` constant in:
- `popup.js`
- `background.js`

## Permissions

- `storage`: Store authentication tokens and settings
- `activeTab`: Access current tab information
- `notifications`: Show price drop alerts
- `alarms`: Schedule periodic price checks

## Files

- `manifest.json`: Extension configuration
- `popup.html`: Extension popup interface
- `popup.js`: Popup logic
- `content.js`: Content script for page injection
- `content.css`: Content script styles
- `background.js`: Background service worker
- `icons/`: Extension icons

## Development

The extension is built with vanilla JavaScript for maximum compatibility and performance.

### Testing

1. Load the extension in developer mode
2. Navigate to a product page (e.g., Amazon, Udemy)
3. Click the extension icon to open the popup
4. Test tracking functionality

### Building for Production

1. Update API URLs to production endpoints
2. Generate production icons
3. Test thoroughly
4. Package as ZIP for Chrome Web Store submission
