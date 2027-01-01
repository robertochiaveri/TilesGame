export function animate(params) {
  "use strict";

  if (
    typeof params === "undefined" ||
    !params.element ||
    typeof params.animation !== "string") {
    console.log("wrong parameters in animate call", params);
    return false;
  }
  if (typeof params.duration !== "number") {
    params.duration = this.config.transitionDuration.generic;
  }

  var element = params.element;
  var delay = (typeof params.delay === "number") ? params.delay : 0;
  var CSSstyleDeclaration = "";
  var prefixes = [""];

  if (this.config.browserPrefixes && this.config.browserPrefixes.css) {
    for (var i = 0; i < this.config.browserPrefixes.css.length; i++) {
      var candidatePrefix = this.config.browserPrefixes.css[i];
      if (candidatePrefix && prefixes.indexOf(candidatePrefix) === -1) {
        prefixes.push(candidatePrefix);
      }
    }
  }

  for (var p = 0; p < prefixes.length; p++) {
    var prefix = prefixes[p];

    CSSstyleDeclaration += prefix + "animation-fill-mode:both;";
    CSSstyleDeclaration += prefix + "animation-duration:" + params.duration + "ms;";
    CSSstyleDeclaration += prefix + "animation-name:" + params.animation + ";";

    if (typeof params.iterations !== "undefined") {
      CSSstyleDeclaration += prefix + "animation-iteration-count:" + params.iterations + ";";
    }

    if (delay > 0) {
      CSSstyleDeclaration += prefix + "animation-delay:" + delay + "ms;";
    }

    if (typeof params.easing === "string") {
      CSSstyleDeclaration += prefix + "animation-timing-function:" + params.easing + ";";
    }
  }

  var eventNames = ["animationend"];
  if (this.config.browserPrefixes && this.config.browserPrefixes.lowercase) {
    for (var e = 0; e < this.config.browserPrefixes.lowercase.length; e++) {
      var prefixedEvent = this.config.browserPrefixes.lowercase[e] + "AnimationEnd";
      if (eventNames.indexOf(prefixedEvent) === -1) {
        eventNames.push(prefixedEvent);
      }
    }
  }

  var self = this;
  var finished = false;
  var fallbackTimer;

  function cleanup(event) {
    if (finished) {
      return;
    }
    finished = true;

    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
    }

    for (var k = 0; k < eventNames.length; k++) {
      self.utils.stopListeningTo(element, eventNames[k], self.runtime.eventListeners);
    }

    if (event && event.target && event.target.style) {
      if (event.type === "animationend") {
        event.target.style.animationName = "";
      } else {
        event.target.style[event.type.replace("End", "Name")] = "";
      }
    } else if (element.style) {
      element.style.animationName = "";
      element.style.webkitAnimationName = "";
    }

    self.utils.removeClass(element, self.config.labels.ANIMATED_LABEL);
  }

  for (var n = 0; n < eventNames.length; n++) {
    this.utils.listenTo(element, eventNames[n], cleanup, this.runtime.eventListeners, this);
  }

  this.utils.addClass(element, this.config.labels.ANIMATED_LABEL);
  element.style.cssText += CSSstyleDeclaration;

  fallbackTimer = window.setTimeout(function() {
    cleanup(null);
  }, params.duration + delay + 100);
}
