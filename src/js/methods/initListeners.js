export function initListeners() {
  "use strict";

  // BEGIN TOUCH/CLICK EVENTS

  // start/down
  // board
  this.utils.listenTo(
    document.getElementById(this.config.labels.BOARD_ID),
    "touchstart mousedown",
    function(event, context) {

      // ignore doubleclicks
      if (event.timeStamp - context.runtime.latestSelection < 300) {
        return false;
      }
      context.runtime.latestSelection = event.timeStamp;

      context.selectTile(context.getTile(event), event);

    },
    this.runtime.eventListeners,
    this);

  // ignore swipes outside the board
  this.utils.listenTo(
    document.getElementById(this.config.labels.WRAPPER_ID),
    "touchmove mousemove",
    function(event, context) {
      return false;
    },
    this.runtime.eventListeners,
    this);

  // swipes on the board;
  this.utils.listenTo(
    document.getElementById(this.config.labels.BOARD_ID),
    "touchmove mousemove",
    function(event, context) {


      if (!!context.runtime.selectedTile) {
        context.dragTile(event);
      } else if (event.type !== "mousemove") {

        // ignore doubleclicks
        if (event.timeStamp - context.runtime.latestSelection < 300) {
          return false;
        }
        context.runtime.latestSelection = event.timeStamp;

        context.selectTile(context.getTile(event), event);
      }


    },
    this.runtime.eventListeners,
    this);

  //  end/up
  this.utils.listenTo(
    document.getElementById(this.config.labels.WRAPPER_ID),
    "touchend mouseup",
    function(event, context) {

      if (
        event.type === "touchend" &&
        context.config.autoFullscreenOnMobile &&
        !context.runtime.fullscreenAttempted &&
        !context.utils.detectFullscreen() &&
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "")
      ) {
        context.runtime.fullscreenAttempted = true;
        var el = document.documentElement;
        var request = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
        if (request) {
          try {
            var fsResult = request.call(el);
            if (fsResult && typeof fsResult["catch"] === "function") {
              fsResult["catch"](function() {});
            }
          } catch (e) {
            // Fullscreen blocked or unsupported by the browser
          }
        }
      }

      if (typeof context.runtime.selectedTile === "undefined" || context.runtime.selectedTile === null) {
        return false;
      }

      if ((event.timeStamp - context.runtime.selectedTile.timeStamp) > context.config.maxTimeForClickMove) {

        if (
          context.runtime.selectedTile.newPosition.top.newValue.pixels === null &&
          context.runtime.selectedTile.newPosition.left.newValue.pixels === null
        ) {
          context.runtime.selectedTile.newPosition = undefined;
        }
      };

      context.deselectTile();

    },
    this.runtime.eventListeners,
    this);

  // mouseout
  this.utils.listenTo(
    document.getElementById(this.config.labels.GAME_ID),
    "mouseout",
    function(event, context) {
      event = event ? event : window.event;
      var from = event.relatedTarget || event.toElement;
      if (!from || from.nodeName === "HTML") {
        context.deselectTile();
      }
    },
    this.runtime.eventListeners,
    this);


  // END TOUCH/MOUSE EVENTS

  if (this.config.useKeyboard) {
    this.utils.listenTo(
      document.body,
      "keyup",
      function(event, context) {

        switch (event.which) {
          case context.config.keycodes.KEY_ARROW_LEFT:
            context.moveAnyTile({
              direction: context.config.labels.LEFT,
              pushing: event.ctrlKey
            });
            break;

          case context.config.keycodes.KEY_ARROW_UP:
            context.moveAnyTile({
              direction: context.config.labels.UP,
              pushing: event.ctrlKey
            });
            break;

          case context.config.keycodes.KEY_ARROW_RIGHT:
            context.moveAnyTile({
              direction: context.config.labels.RIGHT,
              pushing: event.ctrlKey
            });
            break;

          case context.config.keycodes.KEY_ARROW_DOWN:
            context.moveAnyTile({
              direction: context.config.labels.DOWN,
              pushing: event.ctrlKey
            });
            break;

        }

      },
      this.runtime.eventListeners,
      this);
  }

  function dispatchLayoutChange() {
    var layoutEvent;
    if (typeof Event === "function") {
      layoutEvent = new Event("layoutChange");
    } else {
      layoutEvent = document.createEvent("Event");
      layoutEvent.initEvent("layoutChange", true, true);
    }
    window.dispatchEvent(layoutEvent);
  }

  // resize event will fire a layoutChange event
  this.utils.listenTo(window,
    "resize",
    dispatchLayoutChange,
    this.runtime.eventListeners,
    this
  );

  // orientationchange event will fire a layoutChange event
  this.utils.listenTo(window,
    "orientationchange",
    dispatchLayoutChange,
    this.runtime.eventListeners,
    this
  );

  // visualViewport resize fires on mobile when browser toolbars collapse/expand
  if (window.visualViewport && window.visualViewport.addEventListener) {
    window.visualViewport.addEventListener("resize", dispatchLayoutChange);
  }

  // fullscreenchange updates metrics immediately when entering/leaving fullscreen
  this.utils.listenTo(document,
    "fullscreenchange webkitfullscreenchange",
    function(event, context) {
      context.config.launchedAsApp = context.utils.detectFullscreen();
      dispatchLayoutChange();
    },
    this.runtime.eventListeners,
    this
  );

  // layoutChange custom event: fired when resized, rotated, or toolbar visibility changes
  this.utils.listenTo(window,
    "layoutChange",
    function(event, context) {

      console.log("layout change detected, handling it using optimizeRedraws...");

      if (context.config.useOptimizeRedraws && context.runtime.resizeTimer === -1) {
        context.optimizeRedraws("on");
      }

      if (context.runtime.resizeTimer !== -1) {
        clearTimeout(context.runtime.resizeTimer);
      }

      context.runtime.resizeTimer = window.setTimeout(function() {

        context.runtime.resizeTimer = -1;
        context.layoutChange();

        if (context.config.useOptimizeRedraws) {
          context.optimizeRedraws("off");
        }

      }, 250);

    },
    this.runtime.eventListeners,
    this
  );


  this.utils.listenTo(document,
    "visibilitychange",
    function(event, context) {

      if (document.visibilityState == "visible") {
        console.log("game is now visible, refreshing...");
        context.metricsUpdate();
        context.refresh();
      } else {
        console.log("game is now hidden, saving...");
        context.saveGame();
      }

    },
    this.runtime.eventListeners,
    this
  );

}
