import { game } from "../game.js";

export function checkFeatures() {
  "use strict";


  this.config.browserOK = game.utils.checkBrowser();

  if (!this.config.browserOK) {
    console.log("Browser not supported");
    alert("this browser version isn't supported")
    return false;
  }

  function supportsCSSProperty(prop) {
    var style = document.documentElement && document.documentElement.style;
    if (!style) {
      return false;
    }
    var capitalized = prop.charAt(0).toUpperCase() + prop.slice(1);
    return (
      prop in style ||
      ("Webkit" + capitalized) in style ||
      ("Moz" + capitalized) in style ||
      ("O" + capitalized) in style ||
      ("ms" + capitalized) in style
    );
  }

  function supportsLocalStorage() {
    try {
      var testKey = "__tilesgame_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  /*
    use CSS transitions when supported by the browser
   */
  this.config.useCSStransitions = supportsCSSProperty("transition");

  if (!this.config.useCSStransitions) {

    console.log("css transitions are disabled");

    this.utils.createCSSClass(
      "#" + this.config.labels.GAME_ID + " * ",
      "transition: none !important;"
    );

  }

  /*
    if the device supports it use 3D transforms
    (which should be hardware accellerated)
    instead of 2D transforms
   */
  this.config.use3Dtransforms = (
    (window.CSS && window.CSS.supports && window.CSS.supports("transform", "translate3d(0,0,0)")) ||
    supportsCSSProperty("perspective")
  );


  /*
    if the devive supports it, use HTML5
    localStorage to save games
   */
  this.config.useLstorage = supportsLocalStorage();


  this.config.useVibration = true;


  /*
    if the devive supports it, use CSS3
    animations
   */
  this.config.useCssAnimations = supportsCSSProperty("animationName");


  /*
    detects Safari fullscreen mode (for ex.
    launched as app from home screen)
   */
  this.config.launchedAsApp = this.utils.detectFullscreen();


  /*
    list of browser vendors prefixes to
    support for CSS3 properties
   */
  this.config.browserPrefixes = this.utils.getBrowserPrefix();


  /*
    will use RAF when supported by the browser
  */
  this.config.useReqAnimFrame = !!window.requestAnimationFrame;

}
