import { game } from "./game.js";
import { config } from "./config.js";
import { bgImages } from "./config/bgImages.js";
import { easings } from "./config/easings.js";
import { keycodes } from "./config/keyCodes.js";
import { labels } from "./config/labels.js";
import { toolbarButtons } from "./config/toolbarButtons.js";

import { addClass } from "./utils/addClass.js";
import { checkBrowser } from "./utils/checkBrowser.js";
import { cloneObj } from "./utils/cloneObj.js";
import { createCSSClass } from "./utils/createCSSClass.js";
import { debounce } from "./utils/debounce.js";
import { detectFullscreen } from "./utils/detectFullscreen.js";
import { editCSSRule } from "./utils/editCSSRule.js";
import { getAverage } from "./utils/getAverage.js";
import { getAverageRGB } from "./utils/getAverageRGB.js";
import { getBrowserPrefix } from "./utils/getBrowserPrefix.js";
import { hasClass } from "./utils/hasClass.js";
import { isArray } from "./utils/isArray.js";
import { listenTo } from "./utils/listenTo.js";
import { removeClass } from "./utils/removeClass.js";
import { roundTo } from "./utils/roundTo.js";
import { stopListeningTo } from "./utils/stopListeningTo.js";
import { throttle } from "./utils/throttle.js";
import { trim } from "./utils/trim.js";

import { ajaxCall } from "./methods/ajaxCall.js";
import { animate } from "./methods/animate.js";
import { canMove } from "./methods/canMove.js";
import { canPush } from "./methods/canPush.js";
import { changeBg } from "./methods/changeBg.js";
import { checkFeatures } from "./methods/checkFeatures.js";
import { countMove } from "./methods/countMove.js";
import { createBoard } from "./methods/createBoard.js";
import { deselectTile } from "./methods/deselectTile.js";
import { dragTile } from "./methods/dragTile.js";
import { getMovableTiles } from "./methods/getMovableTiles.js";
import { getTile } from "./methods/getTile.js";
import { gravity } from "./methods/gravity.js";
import { init } from "./methods/init.js";
import { initListeners } from "./methods/initListeners.js";
import { isTile } from "./methods/isTile.js";
import { layoutChange } from "./methods/layoutChange.js";
import { loadGame } from "./methods/loadGame.js";
import { metricsUpdate } from "./methods/metricsUpdate.js";
import { moveAnyTile } from "./methods/moveAnyTile.js";
import { moveTile } from "./methods/moveTile.js";
import { newGame } from "./methods/newGame.js";
import { optimizeRedraws } from "./methods/optimizeRedraws.js";
import { refresh } from "./methods/refresh.js";
import { addMovingTile, renderMovingTiles } from "./methods/reqAnimFrame.js";
import { saveGame } from "./methods/saveGame.js";
import { selectTile } from "./methods/selectTile.js";
import { setBgImage, unsetBgImage, handleBgImageLoaded, handleBgImageError, applyBgImage, unApplyBgImage, adjustColor, applyBgColor, unApplyBgColor } from "./methods/setBg.js";
import { shuffle } from "./methods/shuffle.js";
import { start } from "./methods/start.js";
import { stop } from "./methods/stop.js";
import { vibrate } from "./methods/vibrate.js";

/* Configuration */
game.config = config;
game.config.bgImages = bgImages;
game.config.easings = easings;
game.config.keycodes = keycodes;
game.config.labels = labels;
game.config.toolbarButtons = toolbarButtons;

/* Utility helpers */
game.utils = {
  addClass: addClass,
  checkBrowser: checkBrowser,
  cloneObj: cloneObj,
  createCSSClass: createCSSClass,
  debounce: debounce,
  detectFullscreen: detectFullscreen,
  editCSSRule: editCSSRule,
  getAverage: getAverage,
  getAverageRGB: getAverageRGB,
  getBrowserPrefix: getBrowserPrefix,
  hasClass: hasClass,
  isArray: isArray,
  listenTo: listenTo,
  removeClass: removeClass,
  roundTo: roundTo,
  stopListeningTo: stopListeningTo,
  throttle: throttle,
  trim: trim
};

/* Game methods */
game.ajaxCall = ajaxCall;
game.animate = animate;
game.canMove = canMove;
game.canPush = canPush;
game.changeBg = changeBg;
game.checkFeatures = checkFeatures;
game.countMove = countMove;
game.createBoard = createBoard;
game.deselectTile = deselectTile;
game.dragTile = dragTile;
game.getMovableTiles = getMovableTiles;
game.getTile = getTile;
game.gravity = gravity;
game.init = init;
game.initListeners = initListeners;
game.isTile = isTile;
game.layoutChange = layoutChange;
game.loadGame = loadGame;
game.metricsUpdate = metricsUpdate;
game.moveAnyTile = moveAnyTile;
game.moveTile = moveTile;
game.newGame = newGame;
game.optimizeRedraws = optimizeRedraws;
game.refresh = refresh;
game.addMovingTile = addMovingTile;
game.renderMovingTiles = renderMovingTiles;
game.saveGame = saveGame;
game.selectTile = selectTile;
game.setBgImage = setBgImage;
game.unsetBgImage = unsetBgImage;
game.handleBgImageLoaded = handleBgImageLoaded;
game.handleBgImageError = handleBgImageError;
game.applyBgImage = applyBgImage;
game.unApplyBgImage = unApplyBgImage;
game.adjustColor = adjustColor;
game.applyBgColor = applyBgColor;
game.unApplyBgColor = unApplyBgColor;
game.shuffle = shuffle;
game.start = start;
game.stop = stop;
game.vibrate = vibrate;

/* Expose game on window for inline onload handler and debugging */
window.game = game;
