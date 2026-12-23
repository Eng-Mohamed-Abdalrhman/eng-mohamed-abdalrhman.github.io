/* Visit statistics (GoatCounter: no cookies, no personal data).
   Page views are counted automatically by count.js.
   This file also counts each click on a PDF link (CV, Arabic CV, certificates) as an event. */
(function () {
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://mohamed-abdalrhman.goatcounter.com/count");
  document.head.appendChild(s);

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var m = (a.getAttribute("href") || "").match(/([^\/?#]+)\.pdf(?:[?#]|$)/i);
    if (!m) return;
    var name = m[1].toLowerCase();
    var kind = name === "cv" ? "CV download (English)"
             : name === "cv-ar" ? "CV download (Arabic)"
             : "Certificate opened: " + name;
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: "pdf-" + name, title: kind, event: true });
      }
    } catch (err) {}
  }, true);
})();
