// The guide pages: Google Analytics without cookies (as on the home page), and the store badges, which
// carry ?ref on to the store and count a tap as store_click with the page it came from
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
(function () {
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=G-YRCZ4TC5DW";
  document.head.appendChild(s);
  var ref = (new URLSearchParams(location.search).get("ref") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30);
  gtag("js", new Date());
  gtag("config", "G-YRCZ4TC5DW", {
    client_storage: "none",
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: false
  });
  gtag("event", "page_view", { ref: ref || "none" });

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("a.badge").forEach(function (a) {
      a.addEventListener("click", function () {
        gtag("event", "store_click", { store: a.classList.contains("apple") ? "apple" : "google", ref: ref || "none", transport_type: "beacon" });
      });
      if (!ref) return;
      var url = new URL(a.href);
      if (url.hostname === "play.google.com") url.searchParams.set("utm_source", ref);
      else if (url.hostname === "apps.apple.com") {
        // Apple counts ct only alongside our provider token (pt) and mt=8
        url.searchParams.set("pt", "129828595");
        url.searchParams.set("ct", ref);
        url.searchParams.set("mt", "8");
      }
      a.href = url.toString();
    });
  });
})();
