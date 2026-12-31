// pwa.js — PC & Mobile PWA Installer + 15s Floating Pill + Pinned Nav Install Button
(function () {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredPrompt = null;
  let pillTimer = null;
  let pillDismissedByTabSwitch = false;
  let pillExpired = false;

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function isDesktopView() {
    return window.innerWidth >= 981;
  }

  function showDesktopInstallTip() {
    const existing = document.getElementById("fea-pc-install-tip");
    if (existing) {
      existing.remove();
      return;
    }
    const tip = document.createElement("div");
    tip.id = "fea-pc-install-tip";
    tip.style.cssText = [
      "position:fixed",
      "right:22px",
      "bottom:78px",
      "z-index:2200",
      "width:min(360px,calc(100vw - 32px))",
      "background:rgba(10,16,30,0.96)",
      "color:#f3f5fa",
      "border:1px solid rgba(243,210,116,0.65)",
      "border-radius:12px",
      "padding:14px 16px",
      "box-shadow:0 16px 40px rgba(0,0,0,0.45)",
      "font-size:0.86rem",
      "line-height:1.45"
    ].join(";");
    tip.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
        <strong style="color:#f5d36c;font-size:0.92rem;">Install FEA App</strong>
        <button type="button" id="fea-close-pc-tip" style="background:#162238;border:1px solid rgba(243,210,116,0.45);color:#f6e27a;border-radius:6px;padding:2px 8px;font-weight:700;cursor:pointer;">✕</button>
      </div>
      <p style="margin:0 0 6px;color:#dce3f2;">Open over <strong>HTTPS</strong> or <strong>localhost</strong>, then use browser <strong>Install / Add to Home Screen</strong> (Chrome menu <strong>⋮ → Install FEA UK</strong>) to run as a standalone app.</p>
      <div style="font-size:0.74rem;color:#d6b85a;">Shortcut: Alt + Shift + P</div>
    `;
    document.body.appendChild(tip);
    document.getElementById("fea-close-pc-tip")?.addEventListener("click", () => tip.remove());
  }

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice.catch(() => null);
      deferredPrompt = null;
      if (choice && choice.outcome === "accepted") {
        document.getElementById("fea-pwa-install-pill")?.remove();
      }
    } else {
      showDesktopInstallTip();
    }
  }

  function syncFloatingButtonsAboveFooter() {
    const footerEl = document.querySelector("footer");
    const installBtn = document.getElementById("fea-pwa-install-pill");
    const topBtn = document.querySelector(".back-to-top");
    let bottomOffset = 22;

    if (footerEl) {
      const rect = footerEl.getBoundingClientRect();
      const visibleFooterHeight = Math.max(0, window.innerHeight - rect.top);
      if (visibleFooterHeight > 0) {
        bottomOffset = Math.ceil(visibleFooterHeight) + 14;
      }
    }

    if (installBtn) installBtn.style.bottom = bottomOffset + "px";
    if (topBtn) topBtn.style.bottom = bottomOffset + "px";
  }

  function hideFloatingPillPermanently() {
    if (pillTimer) {
      clearTimeout(pillTimer);
      pillTimer = null;
    }
    document.getElementById("fea-pwa-install-pill")?.remove();
  }

  function mountTemporaryInstallPill() {
    if (isStandalone() || pillDismissedByTabSwitch || pillExpired) return;
    if (document.getElementById("fea-pwa-install-pill")) return;

    const btn = document.createElement("button");
    btn.id = "fea-pwa-install-pill";
    btn.type = "button";
    btn.innerHTML = isDesktopView() ? "💻 Install FEA" : "📲 Install FEA";
    btn.style.cssText = [
      "position:fixed",
      "left:18px",
      "bottom:22px",
      "z-index:1600",
      "background:linear-gradient(135deg,#0b1324 0%,#15223d 100%)",
      "color:#f5d36c",
      "border:1px solid rgba(243,210,116,0.75)",
      "border-radius:999px",
      "padding:10px 16px",
      "font-weight:700",
      "font-size:0.86rem",
      "cursor:pointer",
      "box-shadow:0 10px 26px rgba(0,0,0,0.42)",
      "display:inline-flex",
      "align-items:center",
      "gap:6px"
    ].join(";");

    btn.addEventListener("click", triggerInstall);
    document.body.appendChild(btn);
    syncFloatingButtonsAboveFooter();

    // Auto-hide after 15 seconds
    pillTimer = setTimeout(() => {
      pillExpired = true;
      hideFloatingPillPermanently();
    }, 15000);
  }

  function pinNavInstallButton() {
    if (isStandalone()) return;
    const navList =
      document.querySelector("header nav ul") ||
      document.querySelector(".nav-links") ||
      document.querySelector("nav ul");
    if (!navList) return;
    if (document.getElementById("fea-nav-install-btn")) return;

    const li = document.createElement("li");
    li.className = "fea-nav-install-item";

    const btn = document.createElement("button");
    btn.id = "fea-nav-install-btn";
    btn.type = "button";
    btn.textContent = "⬇ Install FEA";
    btn.title = "Install FEA App";
    btn.style.cssText = [
      "background:rgba(212,175,55,0.16)",
      "color:#f6e27a",
      "border:1px solid rgba(243,210,116,0.72)",
      "border-radius:999px",
      "padding:6px 12px",
      "font-size:0.8rem",
      "font-weight:700",
      "cursor:pointer",
      "white-space:nowrap"
    ].join(";");

    btn.addEventListener("click", triggerInstall);
    li.appendChild(btn);
    navList.appendChild(li);
  }

  // If user switches tab, hide the floating pill and never show it again for this session
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pillDismissedByTabSwitch = true;
      hideFloatingPillPermanently();
    }
  });

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    mountTemporaryInstallPill();
    pinNavInstallButton();
  });

  window.addEventListener("DOMContentLoaded", () => {
    pinNavInstallButton();
    mountTemporaryInstallPill();
    syncFloatingButtonsAboveFooter();
    window.addEventListener("scroll", syncFloatingButtonsAboveFooter, { passive: true });
    window.addEventListener("resize", () => {
      pinNavInstallButton();
      syncFloatingButtonsAboveFooter();
      const pill = document.getElementById("fea-pwa-install-pill");
      if (pill) pill.innerHTML = isDesktopView() ? "💻 Install FEA" : "📲 Install FEA";
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && (e.key === "P" || e.key === "p")) {
      showDesktopInstallTip();
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    hideFloatingPillPermanently();
    document.getElementById("fea-pc-install-tip")?.remove();
    document.getElementById("fea-nav-install-btn")?.closest("li")?.remove();
  });
})();
