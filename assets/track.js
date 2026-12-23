/* Visit statistics for the owner only. Nothing here is shown to visitors.
   1) GoatCounter (no cookies) counts page views and PDF clicks.
   2) Our own log (Supabase, insert-only) records each visit / CV download / magazine open
      with time, approximate country (from the device time zone), device and browser. */
(function () {
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://mohamed-abdalrhman.goatcounter.com/count");
  document.head.appendChild(s);

  var SB = "https://xhcxesxhixzbkvhlbepu.supabase.co/rest/v1/rpc/mp_track";
  var KEY = "sb_publishable_0UG_6kWz4rhgc0UbuO-9Lw_pIlcAPGl";
  var TZ = {
    "Asia/Riyadh": "Saudi Arabia", "Asia/Dubai": "United Arab Emirates", "Asia/Qatar": "Qatar",
    "Asia/Bahrain": "Bahrain", "Asia/Kuwait": "Kuwait", "Asia/Muscat": "Oman", "Asia/Aden": "Yemen",
    "Asia/Amman": "Jordan", "Asia/Beirut": "Lebanon", "Asia/Baghdad": "Iraq", "Asia/Damascus": "Syria",
    "Africa/Cairo": "Egypt", "Africa/Khartoum": "Sudan", "Asia/Kolkata": "India", "Asia/Calcutta": "India",
    "Asia/Karachi": "Pakistan", "Asia/Dhaka": "Bangladesh", "Asia/Manila": "Philippines",
    "Asia/Shanghai": "China", "Asia/Seoul": "South Korea", "Asia/Tokyo": "Japan", "Asia/Istanbul": "Turkey",
    "Europe/Istanbul": "Turkey", "Europe/London": "United Kingdom", "Europe/Paris": "France",
    "Europe/Berlin": "Germany", "America/New_York": "United States", "America/Chicago": "United States",
    "America/Los_Angeles": "United States", "Asia/Colombo": "Sri Lanka", "Asia/Kathmandu": "Nepal"
  };
  var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  var ua = navigator.userAgent || "";
  var device = /iPad|Tablet/i.test(ua) ? "tablet" : /Mobi|Android|iPhone/i.test(ua) ? "mobile" : "desktop";
  var browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung"
    : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Other";
  var vid = "";
  try {
    vid = localStorage.getItem("mp_vid") || "";
    if (!vid) { vid = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("mp_vid", vid); }
  } catch (e) { vid = ""; }

  function send(kind, detail) {
    try {
      fetch(SB, {
        method: "POST", keepalive: true,
        headers: { "Content-Type": "application/json", "apikey": KEY },
        body: JSON.stringify({
          p_kind: kind, p_page: location.pathname + location.search, p_detail: detail || null,
          p_referrer: document.referrer || null, p_country: TZ[tz] || null, p_timezone: tz || null,
          p_device: device, p_browser: browser, p_lang: (navigator.language || "").slice(0, 20), p_visitor: vid || null
        })
      }).catch(function () {});
    } catch (e) {}
  }

  send(/magazine\.html$/.test(location.pathname) ? "magazine_open" : "pageview", document.title);

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var m = (a.getAttribute("href") || "").match(/([^\/?#]+)\.pdf(?:[?#]|$)/i);
    if (!m) return;
    var name = m[1].toLowerCase();
    var kind = name === "cv" ? "cv_en" : name === "cv-ar" ? "cv_ar" : "certificate";
    send(kind, name + ".pdf");
    var title = name === "cv" ? "CV download (English)" : name === "cv-ar" ? "CV download (Arabic)" : "Certificate opened: " + name;
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: "pdf-" + name, title: title, event: true });
      }
    } catch (err) {}
  }, true);
})();
