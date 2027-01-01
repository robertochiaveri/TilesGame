export function detectFullscreen() {
  "use strict";
  if (("standalone" in window.navigator) && window.navigator.standalone) {
    return true;
  }
  if (window.matchMedia && (
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.matchMedia("(display-mode: standalone)").matches
  )) {
    return true;
  }
  if (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement) {
    return true;
  }
  return false;
}
