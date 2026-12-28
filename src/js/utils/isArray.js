export function isArray(arr) {
  "use strict";

  if (typeof arr === "object") {
    return arr.constructor.toString().indexOf("Array") > -1;
  }

  return false;

}
