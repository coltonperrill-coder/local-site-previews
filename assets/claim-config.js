/* Lane B pay-to-claim checkout config (live since Jan 1, 2027).
   If changing claimUrl or hostingUrl, also update the fallback hrefs in each preview page.
   Each preview page sets <body data-claim-slug="..."> and this file appends ?client_reference_id=<slug>. */
(function () {
  var CONFIG = {
    testMode: false,
    claimUrl: "https://buy.stripe.com/eVq8wP5DicsfeAt8QadMI00",
    hostingUrl: "https://buy.stripe.com/bJe00jfdSgIv8c53vQdMI01"
  };
  window.LANE_B_CHECKOUT = CONFIG;

  function slug() {
    var s = document.body.getAttribute("data-claim-slug");
    if (s) return s;
    var parts = location.pathname.split("/").filter(Boolean);
    var last = parts[parts.length - 1] || "";
    if (last === "index.html") last = parts[parts.length - 2] || "";
    return last;
  }
  function withRef(url) {
    var ref = slug();
    if (!url || !ref) return url;
    return url + (url.indexOf("?") === -1 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(ref);
  }
  function wire() {
    var claim = document.getElementById("claimCheckout");
    var hosting = document.getElementById("claimHostingCheckout");
    if (claim) claim.href = withRef(CONFIG.claimUrl);
    if (hosting) hosting.href = withRef(CONFIG.hostingUrl);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
