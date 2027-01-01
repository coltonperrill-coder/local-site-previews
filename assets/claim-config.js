/* Lane B pay-to-claim checkout config.
   THE ONLY PLACE TO EDIT WHEN GOING LIVE:
   1. Replace claimUrl and hostingUrl with the LIVE Payment Link URLs (buy.stripe.com/... without "test_").
   2. Set testMode to false (hides the small "test mode" note in the claim modal).
   Each preview page sets <body data-claim-slug="..."> and this file appends ?client_reference_id=<slug>. */
(function () {
  var CONFIG = {
    testMode: true,
    claimUrl: "https://buy.stripe.com/test_7sY8wO3188rb5SYdLD2wU00",
    hostingUrl: "https://buy.stripe.com/test_4gM9AS0T0gXH95agXP2wU01"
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
    var note = document.getElementById("checkoutStatus");
    if (note) {
      if (CONFIG.testMode) {
        note.textContent = "Test mode \u00b7 Stripe test checkout, no real charge.";
        note.hidden = false;
      } else {
        note.textContent = "";
        note.hidden = true;
      }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
