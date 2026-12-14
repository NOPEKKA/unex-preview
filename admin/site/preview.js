// Makes the static snapshots clickable: closet tabs, booking button, light/dark switch.
(function () {
  var root = document.documentElement;
  function getTheme() {
    try { return localStorage.getItem("unex-preview-theme"); } catch (e) { return null; }
  }
  function setTheme(t, remember) {
    root.classList.toggle("dark", t === "dark");
    root.classList.toggle("light", t !== "dark");
    root.style.colorScheme = t === "dark" ? "dark" : "light";
    if (remember) { try { localStorage.setItem("unex-preview-theme", t); } catch (e) {} }
  }
  function hostTheme() {
    var t = root.getAttribute("data-theme");
    if (t === "dark" || t === "light") return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  setTheme(getTheme() || hostTheme());
  // Follow the viewer's theme switch when the visitor has not picked one here.
  new MutationObserver(function () { if (!getTheme()) setTheme(hostTheme()); })
    .observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  var pageMeta = document.querySelector('meta[name="preview-page"]');
  if (pageMeta && !root.getAttribute("data-preview-page")) root.setAttribute("data-preview-page", pageMeta.content);

  // Closet tabs -> one snapshot per tab
  var closetFiles = ["closet.html", "closet-listings.html", "closet-orders.html", "closet-boost.html", "closet-sales.html"];
  var closetTabs = document.querySelectorAll("[role=tablist][aria-label] [role=tab]");
  if (root.getAttribute("data-preview-page") === "closet") {
    closetTabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { location.href = closetFiles[i]; });
    });
  }

  // Order tabs (overview + statuses) -> one snapshot per tab
  if (root.getAttribute("data-preview-page") === "orders") {
    var orderFiles = ["orders.html", "orders-wait.html", "orders-accept.html", "orders-overdue.html", "orders-done.html", "orders-cancel.html"];
    var byName = {};
    document.querySelectorAll("[role=tab]").forEach(function (tab, i) {
      byName[(tab.textContent || "").replace(/\d+/g, "").trim()] = orderFiles[i];
      tab.addEventListener("click", function () { location.href = orderFiles[i]; });
    });
    // Tile links ("รอนัดรับ →") and the two "see all" buttons on the overview
    var seeAll = 0;
    document.querySelectorAll("main button:not([role=tab])").forEach(function (b) {
      var text = (b.textContent || "").replace("→", "").trim();
      var file = byName[text];
      if (!file && /ดูทั้งหมด|See all/.test(text)) file = seeAll++ === 0 ? orderFiles[2] : orderFiles[1];
      if (file) b.addEventListener("click", function () { location.href = file; });
    });
  }

  // Buttons that lead somewhere in the real app
  document.querySelectorAll("button").forEach(function (b) {
    var text = (b.textContent || "").trim();
    if (/จองนัดรับ|Book a meetup/.test(text)) b.addEventListener("click", function () { location.href = "orders.html"; });
  });

  // Small floating switch: theme + note that this is a preview
  var bar = document.createElement("div");
  bar.setAttribute("style", "position:fixed;left:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:9999;display:flex;gap:6px;align-items:center;font:500 12px 'Noto Sans Thai',system-ui,sans-serif");
  var btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "สลับโหมดสว่าง/มืด");
  btn.setAttribute("style", "min-height:36px;padding:0 12px;border-radius:999px;border:1px solid #C9CFD8;background:#fff;color:#121826;box-shadow:0 1px 3px rgba(18,24,38,.14);cursor:pointer");
  function label() { btn.textContent = root.classList.contains("dark") ? "☀ โหมดสว่าง" : "☾ โหมดมืด"; }
  label();
  btn.addEventListener("click", function () { setTheme(root.classList.contains("dark") ? "light" : "dark", true); label(); });
  var note = document.createElement("span");
  note.textContent = "ตัวอย่าง (ข้อมูลสมมติ)";
  note.setAttribute("style", "padding:4px 10px;border-radius:999px;background:rgba(22,28,40,.85);color:#F3F5F8");
  bar.appendChild(btn);
  bar.appendChild(note);
  document.body.appendChild(bar);
})();
