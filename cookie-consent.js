(function () {
  "use strict";
  var KEY = "maklubo_analytics_consent";
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (_) {}
    var panel = document.getElementById("maklubo-cookie-consent");
    if (panel) panel.remove();
    if (value === "accepted") {
      // Reload so the analytics script can start with the saved choice.
      window.location.reload();
    }
  }
  function show() {
    try { if (localStorage.getItem(KEY)) return; } catch (_) { return; }
    if (document.getElementById("maklubo-cookie-consent")) return;
    var panel = document.createElement("section");
    panel.id = "maklubo-cookie-consent";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Optional analytics choice");
    panel.setAttribute("aria-describedby", "maklubo-cookie-copy");
    panel.style.cssText = "position:fixed;z-index:99999;left:16px;right:16px;bottom:16px;max-width:680px;margin:auto;background:#fff;color:#183247;border:1px solid #cbd8e4;border-radius:14px;box-shadow:0 8px 32px #0003;padding:18px;font:14px/1.5 Arial,sans-serif";
    var title = document.createElement("strong");
    title.textContent = "Your privacy choices";
    title.style.cssText = "display:block;font-size:17px;margin-bottom:6px;color:#102b50";
    var copy = document.createElement("p");
    copy.id = "maklubo-cookie-copy";
    copy.textContent = "maKlubo uses essential browser storage for sign-in and security. With your permission, we also use optional anonymous analytics to understand visits and improve the marketplace. You can accept or reject optional analytics.";
    copy.style.margin = "0 0 12px";
    var links = document.createElement("p");
    links.style.margin = "0 0 12px";
    var a = document.createElement("a");
    a.href = "cookie-policy.html";
    a.textContent = "Read our Cookie Policy";
    a.style.color = "#075b9a";
    links.appendChild(a);
    var actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:10px;flex-wrap:wrap";
    function button(label, value, primary) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = "border:1px solid #102b50;border-radius:8px;padding:10px 14px;font-weight:700;cursor:pointer;background:" + (primary ? "#102b50;color:#fff" : "#fff;color:#102b50");
      b.addEventListener("click", function () { save(value); });
      return b;
    }
    actions.appendChild(button("Accept analytics", "accepted", true));
    actions.appendChild(button("Reject analytics", "rejected", false));
    panel.appendChild(title); panel.appendChild(copy); panel.appendChild(links); panel.appendChild(actions);
    document.body.appendChild(panel);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show, { once: true });
  else show();
})();