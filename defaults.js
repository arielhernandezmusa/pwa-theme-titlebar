// Shared default settings (used by the content script and the options page).
const DEFAULTS = {
  enabled: true,
  pwaOnly: true,          // only touch pages running as an installed app window
  mode: "fixed",          // "fixed" = use the colors below, "page" = sample the page background
  lightColor: "#ffffff",
  darkColor: "#1e1e1e",
  disabledSites: []       // hostnames where the extension does nothing
};
