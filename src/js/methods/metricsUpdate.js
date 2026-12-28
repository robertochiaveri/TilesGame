export function metricsUpdate() {
  "use strict";

  this.metrics = this.metrics || {};

  var wrapperHTML = document.getElementById(this.config.labels.WRAPPER_ID); // main wrapper html element
  var gameHTML = document.getElementById(this.config.labels.GAME_ID); // game div html element
  var style = window.getComputedStyle ? window.getComputedStyle(wrapperHTML, null) : null;
  var safeTop = style ? (parseFloat(style.paddingTop) || 0) : 0;
  var safeRight = style ? (parseFloat(style.paddingRight) || 0) : 0;
  var safeBottom = style ? (parseFloat(style.paddingBottom) || 0) : 0;
  var safeLeft = style ? (parseFloat(style.paddingLeft) || 0) : 0;

  var viewportWidth = wrapperHTML.clientWidth;
  var viewportHeight = wrapperHTML.clientHeight;
  if (window.visualViewport && (!window.visualViewport.scale || Math.abs(window.visualViewport.scale - 1) < 0.01)) {
    viewportWidth = Math.min(viewportWidth, Math.floor(window.visualViewport.width));
    viewportHeight = Math.min(viewportHeight, Math.floor(window.visualViewport.height));
  } else if (window.innerHeight && window.innerHeight > 0) {
    viewportHeight = Math.min(viewportHeight, window.innerHeight);
  }

  var wrapperWidth = Math.max(0, viewportWidth - safeLeft - safeRight);
  var wrapperHeight = Math.max(0, viewportHeight - safeTop - safeBottom);
  var cssPrefix = "#" + this.config.labels.BOARD_ID;

  // save values in metrics obj
  this.metrics.transforms3Dsupport = (this.config.use3Dtransforms) ? ["3d", ",0"] : ["", ""]; // allows transformations 2d and 3d
  this.metrics.wrapperOrientation = (wrapperWidth >= wrapperHeight) ? this.config.labels.LANDSCAPE : this.config.labels.PORTRAIT;
  this.metrics.wrapperRatio = wrapperHeight > 0 ? (wrapperWidth / wrapperHeight) : 1;
  this.metrics.pixelRatio = (window.devicePixelRatio > 1) ? window.devicePixelRatio : 1;


  // if it doesn't exists yet, create wrapperSize obj
  if (typeof this.metrics.wrapperSize === "undefined") {
    this.metrics.wrapperSize = {};
  };

  // if it doesn't exist yet, create a sub-obj for storing metric sinformation for each screen orientation
  this.metrics.wrapperSize[this.metrics.wrapperOrientation] = {
    width: wrapperWidth,
    height: wrapperHeight,
  };

  // this is info about the board configuration
  this.metrics.boardLayout = (this.config.size.h >= this.config.size.v) ? this.config.labels.LANDSCAPE : this.config.labels.PORTRAIT;
  this.metrics.boardRatio = this.config.size.h / this.config.size.v;

  // this is a pragmatic way to calculate a good font size for tile numbers
  this.metrics.fontSize = parseInt((document.body.currentStyle || (window.getComputedStyle && getComputedStyle(document.body, null)) || document.body.style).fontSize);

  // initialize the margin around the game board
  this.metrics.marginH = {
    percent: this.config.margin.h,
    pixels: 0
  };

  // initialize the margin around the game board
  this.metrics.marginV = {
    percent: this.config.margin.v,
    pixels: 0
  };

  // initialize the bezel around the game board
  this.metrics.borderSize = {
    percent: this.config.borderSize,
    pixels: 0
  };

  // use the limiting viewport side so landscape fills full usable height (minus margin and bezel)
  // while still fitting cleanly when width is the tighter dimension
  var baseSize = Math.min(wrapperWidth, wrapperHeight);
  this.metrics.borderSize.pixels = Math.round(baseSize / 100 * this.config.borderSize);
  this.metrics.marginH.pixels = Math.round(baseSize / 100 * this.metrics.marginH.percent);
  this.metrics.marginV.pixels = Math.round(baseSize / 100 * this.metrics.marginV.percent);

  var maxBoardWidth = Math.max(0, wrapperWidth - this.metrics.borderSize.pixels * 2 - this.metrics.marginH.pixels * 2);
  var maxBoardHeight = Math.max(0, wrapperHeight - this.metrics.borderSize.pixels * 2 - this.metrics.marginV.pixels * 2);
  var rawHeight = Math.min(maxBoardHeight, maxBoardWidth / this.metrics.boardRatio);

  this.metrics.height = Math.max(this.config.size.v, Math.floor(rawHeight / this.config.size.v) * this.config.size.v);
  this.metrics.width = Math.max(this.config.size.h, Math.floor((this.metrics.height * this.metrics.boardRatio) / this.config.size.h) * this.config.size.h);

  // center #game (content + padding on both sides) inside the safe area
  var totalWidth = this.metrics.width + this.metrics.borderSize.pixels * 2;
  var totalHeight = this.metrics.height + this.metrics.borderSize.pixels * 2;
  this.metrics.left = Math.round(safeLeft + (wrapperWidth - totalWidth) / 2);
  this.metrics.top = Math.round(safeTop + (wrapperHeight - totalHeight) / 2);

  // with the board size, get the tile size
  this.metrics.tileWidth = Math.round(this.metrics.width / this.config.size.h);
  this.metrics.tileHeight = Math.round(this.metrics.height / this.config.size.v);


  // WRITING PHASE

  // write the css for game html element

  var CSSstyleDeclaration = "";
  CSSstyleDeclaration += "padding:" + Math.round(this.metrics.borderSize.pixels) + "px;";
  CSSstyleDeclaration += "width:" + this.metrics.width + "px; ";
  CSSstyleDeclaration += "height:" + this.metrics.height + "px; ";
  CSSstyleDeclaration += "left:" + this.metrics.left + "px; ";
  CSSstyleDeclaration += "top:" + this.metrics.top + "px; ";

  if (typeof this.runtime.backgroundImage !== "undefined") {
    var rgb = this.runtime.backgroundImage.averageRGB_brighter;
    CSSstyleDeclaration += "background-color: " + rgb + ";"
  };

  gameHTML.style.cssText = CSSstyleDeclaration;

  // font size (used both for numbers, spacing and borders)

  document.getElementById(this.config.labels.GAME_ID).style.fontSize = "" + document.getElementById(this.config.labels.BOARD_ID).offsetHeight / this.config.size.v / 2 + "px";


  // css for tile
  var tileWpc = (100 / this.config.size.h) + "%";
  var tileHpc = (100 / this.config.size.v) + "%";

  // if the class rule is not present..
  if (this.utils.editCSSRule(cssPrefix + " ." + this.config.labels.TILE_CLASS) === null) {

    // ...create it
    this.utils.createCSSClass(cssPrefix + " ." + this.config.labels.TILE_CLASS,
      "width: " + tileWpc + "; height: " + tileHpc + ";"
    );

  } else {

    // ...or updated it
    this.utils.editCSSRule(cssPrefix + " ." + this.config.labels.TILE_CLASS, "width", tileWpc);
    this.utils.editCSSRule(cssPrefix + " ." + this.config.labels.TILE_CLASS, "height", tileHpc);

  };

  // same for inner class
  var bgSize = "auto " + this.metrics.height + "px";

  if (this.utils.editCSSRule(cssPrefix + " ." + this.config.labels.TILE_INNER_CLASS) === null) {
    this.utils.createCSSClass(cssPrefix + "." + this.config.labels.TILE_INNER_CLASS, "background-size: " + bgSize + ";");
  } else {
    this.utils.editCSSRule(cssPrefix + " ." + this.config.labels.TILE_INNER_CLASS, "backgroundSize", bgSize);
  }

}
