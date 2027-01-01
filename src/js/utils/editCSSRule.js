export function editCSSRule(ruleClass, property, newValue) {

  "use strict";

  for (var s = 0; s < document.styleSheets.length; s++) {
    var sheet = document.styleSheets[s];
    var rules;

    try {
      rules = sheet.cssRules ? sheet.cssRules : sheet.rules;
    } catch (err) {
      console.warn(
        "Cannot access CSS rules in stylesheet (" + (sheet.href || "inline") + "). " +
        "Skipping it; this usually happens when opening index.html via file:// or for cross-origin stylesheets.",
        err
      );
      continue;
    }

    if (!rules) {
      continue;
    }

    for (var i = 0; i < rules.length; i++) {
      if (rules[i].selectorText === ruleClass) {
        if (typeof newValue !== "undefined") {
          return rules[i].style[property] = newValue;
        } else {
          return rules[i].style[property];
        }
      }
    }

  }
  return null;
}
