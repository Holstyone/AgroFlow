(function () {
  const ua = navigator.userAgent || '';
  const isIos = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  if (isIos) {
    document.getElementById('download-actions').hidden = true;
    document.getElementById('install-steps').hidden = true;
    document.getElementById('ios-note').hidden = false;
  }
})();
