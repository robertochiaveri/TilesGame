export function getAverage(arr) {
  "use strict";

  return arr.reduce(function(p, c) {
    return p + c;
  }) / arr.length;

}
