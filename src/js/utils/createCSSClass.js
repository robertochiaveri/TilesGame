export function createCSSClass(selector, style) {
  "use strict";
  if (!document.styleSheets) {
    return false;
  }

  if (document.getElementsByTagName("head").length === 0) {
    return false;
  }

  var styleSheet;
  var mediaType;
  var media;
  var rules;
  var i;

  if (document.styleSheets.length > 0) {
    for (i = 0; i < document.styleSheets.length; i++) {
      var candidate = document.styleSheets[i];
      if (candidate.disabled) {
        continue;
      }

      media = candidate.media;
      mediaType = typeof media;

      var matchesScreen = false;
      if (mediaType === "string") {
        matchesScreen = (media === "" || (media.indexOf("screen") !== -1));
      } else if (mediaType === "object") {
        matchesScreen = (media.mediaText === "" || (media.mediaText.indexOf("screen") !== -1));
      }

      if (!matchesScreen) {
        continue;
      }

      try {
        rules = candidate.cssRules ? candidate.cssRules : candidate.rules;
      } catch (err) {
        console.warn(
          "Cannot access CSS rules in stylesheet (" + (candidate.href || "inline") + "). " +
          "Skipping it and falling back to an inline <style> element if needed " +
          "(this usually happens when opening index.html via file:// or for cross-origin stylesheets).",
          err
        );
        continue;
      }

      styleSheet = candidate;
      break;
    }
  }

  if (typeof styleSheet === "undefined") {
    var styleSheetElement = document.createElement("style");
    styleSheetElement.type = "text/css";

    document.getElementsByTagName("head")[0].appendChild(styleSheetElement);

    styleSheet = styleSheetElement.sheet || document.styleSheets[document.styleSheets.length - 1];
    media = styleSheet.media;
    mediaType = typeof media;
  }

  try {
    if (mediaType === "string") {
      rules = styleSheet.rules;
      for (i = 0; i < rules.length; i++) {
        if (rules[i].selectorText && rules[i].selectorText.toLowerCase() === selector.toLowerCase()) {
          rules[i].style.cssText = style;
          return;
        }
      }

      styleSheet.addRule(selector, style);
    } else if (mediaType === "object") {
      rules = styleSheet.cssRules;
      for (i = 0; i < rules.length; i++) {
        if (rules[i].selectorText && rules[i].selectorText.toLowerCase() === selector.toLowerCase()) {
          rules[i].style.cssText = style;
          return;
        }
      }

      styleSheet.insertRule(selector + "{" + style + "}", 0);
    }
  } catch (err) {
    console.warn("Unable to insert or update CSS rule for selector \"" + selector + "\".", err);
  }
}
