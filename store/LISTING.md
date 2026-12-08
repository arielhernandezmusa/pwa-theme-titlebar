# Chrome Web Store listing — PWA Title Bar Theme

## Package
Upload: /home/ariel/Work/pwa-theme-titlebar.zip

## Store listing tab

Description:
Make your installed web apps (PWAs) follow your system's light or dark theme.

Chrome colors an installed app's title bar from the site's theme color, which is usually fixed to a single color. This extension replaces it with a color that matches your system theme and switches instantly when you change between light and dark mode.

Features:
• Title bar follows the system light/dark setting automatically
• Choose your own light and dark colors, or match the page's background color
• Works only in installed app windows by default (normal tabs are left alone)
• Turn it off for individual sites from the toolbar popup
• No data collection: settings are stored in Chrome sync storage and nothing is sent anywhere

Open source: https://github.com/arielhernandezmusa/pwa-theme-titlebar

Category: Accessibility   (alternative: Tools)
Language: English

Additional fields (bottom of the Store listing tab):
Homepage URL: https://github.com/arielhernandezmusa/pwa-theme-titlebar
Support URL: https://github.com/arielhernandezmusa/pwa-theme-titlebar/issues

Store icon (128x128): /home/ariel/Work/pwa-theme-titlebar/icons/128.png
Screenshot (1280x800): /home/ariel/Work/pwa-theme-titlebar/store/screenshot-1280x800.png
Small promo tile (440x280): /home/ariel/Work/pwa-theme-titlebar/store/promo-440x280.png

## Privacy practices tab

Single purpose description:
Sets the title bar color of installed web apps (PWAs) to match the operating system's light or dark theme.

storage justification:
Saves the user's settings (on/off, light and dark colors, color mode, and sites where the extension is turned off).

activeTab justification:
When the user opens the toolbar popup, reads the current tab's hostname so they can turn the extension off for that site.

Host permission justification (content script on all URLs):
An installed web app can be any website, so the content script must be able to run on any site to set that app's theme-color meta tag. It only changes the theme-color tag; it does not read page content or send any data.

Remote code: No, I am not using remote code.

Data usage: tick nothing (collects no user data), then tick all three certifications:
- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

Privacy policy URL: leave blank (no user data is collected)

## Distribution tab
Visibility: Public (or Unlisted)
Regions: All regions
Payment: Free
