const $ = (id) => document.getElementById(id);

chrome.storage.sync.get(DEFAULTS, (s) => {
  $("enabled").checked = s.enabled;
  $("pwaOnly").checked = s.pwaOnly;
  $("lightColor").value = s.lightColor;
  $("darkColor").value = s.darkColor;
  document.querySelector(`input[name=mode][value=${s.mode}]`).checked = true;
  setupSiteToggle(s.disabledSites);
});

const save = (obj) => chrome.storage.sync.set(obj);

$("enabled").addEventListener("change", (e) => save({ enabled: e.target.checked }));
$("pwaOnly").addEventListener("change", (e) => save({ pwaOnly: e.target.checked }));
$("lightColor").addEventListener("input", (e) => save({ lightColor: e.target.value }));
$("darkColor").addEventListener("input", (e) => save({ darkColor: e.target.value }));
document.querySelectorAll("input[name=mode]").forEach((r) =>
  r.addEventListener("change", (e) => save({ mode: e.target.value }))
);

// When opened as the toolbar popup, offer a per-site on/off toggle.
function setupSiteToggle(disabledSites) {
  if (!chrome.tabs) return;
  chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    let host;
    try { host = new URL(tab?.url).hostname; } catch { return; }
    if (!host) return;
    let list = [...disabledSites];
    const btn = $("toggleSite");
    const render = () => {
      btn.textContent = list.includes(host)
        ? `Enable on ${host}`
        : `Disable on ${host}`;
    };
    btn.addEventListener("click", () => {
      list = list.includes(host) ? list.filter((h) => h !== host) : [...list, host];
      save({ disabledSites: list });
      render();
    });
    render();
    $("siteBox").hidden = false;
  });
}
