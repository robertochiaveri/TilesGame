export function hasClass(element, cls) {
  "use strict";
  return (" " + element.className + " ").indexOf(" " + cls + " ") > -1;
}
