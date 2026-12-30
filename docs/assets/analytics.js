(function () {
  // Count only the final production page after language selection.
  if (
    window.location.origin !== "https://prodesire.github.io" ||
    !window.location.pathname.startsWith("/py-libterraform/") ||
    document.documentElement.dataset.languageRedirect
  ) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag("js", new Date());

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-MG28D5MX";
  document.head.appendChild(script);
})();
