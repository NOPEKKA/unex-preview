// Static snapshot helper: labels the page as sample data and makes the phone
// menu button open the sidebar (the live app does this with React).
(function () {
  var note = document.createElement("div");
  note.textContent = "ตัวอย่างหน้าแอดมิน · ข้อมูลสมมติ";
  note.setAttribute(
    "style",
    "position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(" + (window.innerWidth < 768 ? 76 : 12) + "px + env(safe-area-inset-bottom,0px));z-index:30;padding:6px 12px;border-radius:999px;background:rgba(22,35,58,.9);color:#f4efe8;font:500 12px 'Noto Sans Thai',system-ui,sans-serif;pointer-events:none"
  );
  document.body.appendChild(note);

  var btn = document.querySelector('button[aria-label="เปิดเมนู"]');
  var side = document.querySelector("aside > div");
  if (!btn || !side) return;
  var wrap = document.createElement("div");
  wrap.hidden = true;
  wrap.setAttribute("style", "position:fixed;inset:0;z-index:40");
  var scrim = document.createElement("div");
  scrim.setAttribute("style", "position:absolute;inset:0;background:rgba(0,0,0,.5)");
  var panel = document.createElement("div");
  panel.setAttribute("style", "position:absolute;top:0;bottom:0;left:0;width:260px;max-width:85vw");
  panel.appendChild(side.cloneNode(true));
  var close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "ปิดเมนู");
  close.textContent = "✕";
  close.setAttribute("style", "position:absolute;top:16px;right:12px;width:36px;height:36px;border:0;border-radius:8px;background:transparent;color:#f4efe8;font-size:18px;cursor:pointer");
  panel.appendChild(close);
  wrap.appendChild(scrim);
  wrap.appendChild(panel);
  document.body.appendChild(wrap);
  [btn].concat([].slice.call(document.querySelectorAll("nav[aria-label=\"เมนูลัด\"] button"))).forEach(function (b) {
    b.addEventListener("click", function () {
      wrap.hidden = false;
    });
  });
  scrim.addEventListener("click", function () {
    wrap.hidden = true;
  });
  close.addEventListener("click", function () {
    wrap.hidden = true;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") wrap.hidden = true;
  });
})();

// Orders page: one snapshot per tab; the overview tiles and "see all" links open their tab.
(function () {
  if (document.documentElement.getAttribute("data-preview-page") !== "orders") return;
  var files = ["orders.html", "orders-all.html", "orders-pending.html", "orders-accept.html", "orders-done.html", "orders-canceled.html", "orders-overdue.html", "orders-stuck.html"];
  var go = function (f) { return function () { location.href = f; }; };
  document.querySelectorAll("main [role=tab]").forEach(function (tab, i) { if (files[i]) tab.addEventListener("click", go(files[i])); });
  var tiles = [["คำสั่งซื้อทั้งหมด", files[1]], ["รอผู้ขายยืนยัน", files[2]], ["รอนัดรับ", files[3]], ["สำเร็จ", files[4]]];
  var seeAll = 0;
  document.querySelectorAll("main button:not([role=tab])").forEach(function (b) {
    var t = (b.textContent || "").trim();
    if (/^ดูทั้งหมด/.test(t)) return b.addEventListener("click", go(seeAll++ === 0 ? files[6] : files[7]));
    for (var i = 0; i < tiles.length; i++) if (t.indexOf(tiles[i][0]) === 0) return b.addEventListener("click", go(tiles[i][1]));
  });
})();

// Opened full screen (not inside the guide's viewer): offer a way back to the guide.
(function () {
  var inGuide = false;
  try { inGuide = window.parent !== window && !!window.parent.document.getElementById("chips"); } catch (e) {}
  if (inGuide) return;
  var back = document.createElement("a");
  back.href = "guide.html";
  back.textContent = "← กลับไปหน้าคู่มือ";
  back.setAttribute(
    "style",
    "position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(" + (window.innerWidth < 768 ? 76 : 12) + "px + env(safe-area-inset-bottom,0px));z-index:31;padding:8px 14px;border-radius:999px;background:#cf3f79;color:#fff;font:600 13px 'Noto Sans Thai',system-ui,sans-serif;text-decoration:none"
  );
  document.body.appendChild(back);
})();
