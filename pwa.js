(() => {
  let installPrompt = null;
  const addInstallButton = () => {
    if (document.getElementById("maklubo-install-app")) return;
    const button = document.createElement("button");
    button.id = "maklubo-install-app";
    button.type = "button";
    button.textContent = "Install maKlubo App";
    button.setAttribute("aria-label", "Install maKlubo app");
    button.style.cssText = "position:fixed;right:16px;bottom:18px;z-index:9999;padding:12px 16px;border:0;border-radius:999px;background:#102B50;color:#fff;font-weight:700;box-shadow:0 4px 16px #0003;cursor:pointer";
    button.addEventListener("click", async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      button.remove();
    });
    document.body.appendChild(button);
  };
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    addInstallButton();
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    document.getElementById("maklubo-install-app")?.remove();
  });
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/service-worker.js", {scope:"/"})
        .catch(error => console.warn("maKlubo app setup could not complete:", error));
    });
  }
})();