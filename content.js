(() => {
  const DEFAULTS = {
    enabled: true,
    pwaOnly: true,
    mode: "fixed",
    lightColor: "#ffffff",
    darkColor: "#1e1e1e",
    disabledSites: []
  };

  const OUR_ATTR = "data-pwa-titlebar-theme";
  const PARKED_NAME = "x-theme-color-parked"; // site's own theme-color tags get renamed to this

  const darkQuery = matchMedia("(prefers-color-scheme: dark)");
  const appQuery = matchMedia(
    "(display-mode: standalone), (display-mode: minimal-ui), " +
    "(display-mode: window-controls-overlay), (display-mode: fullscreen)"
  );

  let settings = { ...DEFAULTS };
  let active = false;
  let observer = null;

  const isDark = () => darkQuery.matches;

  function shouldRun() {
    if (!settings.enabled) return false;
    if (settings.disabledSites.includes(location.hostname)) return false;
    if (settings.pwaOnly && !appQuery.matches) return false;
    return true;
  }

  // Read the page's actual background color (for "page" mode).
  function pageBackground() {
    for (const el of [document.body, document.documentElement]) {
      if (!el) continue;
      const bg = getComputedStyle(el).backgroundColor;
      if (bg && bg !== "transparent" && !/rgba\(.*,\s*0\)$/.test(bg)) return bg;
    }
    return null;
  }

  function targetColor() {
    if (settings.mode === "page") {
      const bg = pageBackground();
      if (bg) return bg;
    }
    return isDark() ? settings.darkColor : settings.lightColor;
  }

  function ourMeta() {
    let meta = document.head?.querySelector(`meta[${OUR_ATTR}]`);
    if (!meta && document.head) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.setAttribute(OUR_ATTR, "");
      document.head.appendChild(meta);
    }
    return meta;
  }

  // Rename the site's own theme-color tags so they can't override ours.
  function parkSiteMetas() {
    document
      .querySelectorAll(`meta[name="theme-color"]:not([${OUR_ATTR}])`)
      .forEach((m) => m.setAttribute("name", PARKED_NAME));
  }

  function restoreSiteMetas() {
    document
      .querySelectorAll(`meta[name="${PARKED_NAME}"]`)
      .forEach((m) => m.setAttribute("name", "theme-color"));
    document.querySelector(`meta[${OUR_ATTR}]`)?.remove();
  }

  function apply() {
    if (!document.head) return;
    if (!shouldRun()) {
      if (active) {
        restoreSiteMetas();
        observer?.disconnect();
        observer = null;
        active = false;
      }
      return;
    }
    active = true;
    parkSiteMetas();
    const meta = ourMeta();
    const color = targetColor();
    if (meta && meta.content !== color) meta.content = color;
    watch();
  }

  // Sites (e.g. SPAs) often add/modify theme-color later; keep ours in charge.
  function watch() {
    if (observer) return;
    let queued = false;
    observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        apply();
      });
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["name", "content", "class", "style", "data-theme"]
    });
  }

  function whenHeadReady(fn) {
    if (document.head) return fn();
    const o = new MutationObserver(() => {
      if (document.head) {
        o.disconnect();
        fn();
      }
    });
    o.observe(document.documentElement || document, { childList: true, subtree: true });
  }

  darkQuery.addEventListener("change", apply);
  appQuery.addEventListener("change", apply);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    for (const [key, { newValue }] of Object.entries(changes)) {
      settings[key] = newValue ?? DEFAULTS[key];
    }
    apply();
  });

  chrome.storage.sync.get(DEFAULTS, (stored) => {
    settings = { ...DEFAULTS, ...stored };
    whenHeadReady(apply);
    // In "page" mode the background may only be final after styles load.
    window.addEventListener("load", apply, { once: true });
  });
})();
