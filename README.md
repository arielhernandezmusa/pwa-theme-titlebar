# PWA Title Bar Theme

A Chrome extension that colors the title bar of installed web apps (PWAs) to match your system's light or dark theme.

![Light and dark title bars](store/screenshot-1280x800.png)

## How it works

Chrome colors an installed app's title bar from the page's `<meta name="theme-color">` tag, which most sites set to a single fixed color. This extension takes over that tag and sets it from your system's `prefers-color-scheme`, switching instantly when you change between light and dark mode. Turning the extension off restores the site's original tags.

## Features

- Title bar follows the system light/dark setting automatically
- Your own light and dark colors, or match the page's background color
- Runs only in installed app windows by default (normal tabs are left alone)
- Per-site on/off from the toolbar popup
- No data collection: settings live in `chrome.storage.sync`, nothing is sent anywhere

## Install from source

1. Clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the repo folder.

## Notes

- Chrome must follow the system theme: in Chrome's Settings → Appearance, set **Mode** to **Device**. On Linux, the desktop must report its color scheme (for example `gsettings set org.gnome.desktop.interface color-scheme prefer-dark`).
- The color only shows where Chrome draws the app's title bar itself.

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Extension manifest (MV3) |
| `content.js` | Sets the theme-color tag and reacts to theme changes |
| `options.html`, `options.js`, `defaults.js` | Settings page and toolbar popup |
| `icons/` | Extension icons |
| `store/` | Chrome Web Store assets and listing text |

## License

MIT
