import { game } from "../game.js";

export function addMovingTile(tileObj, cssString) {
  "use strict";

  if (typeof this.runtime.movingTiles !== "object") {
    this.runtime.movingTiles = {};
  }

  this.runtime.movingTiles[tileObj.id] = cssString;
  return this.runtime.movingTiles;

}


export function renderMovingTiles() {

  var movingTiles = game.runtime.movingTiles;

  for (tileId in movingTiles) {
    if (!!movingTiles[tileId]) {
      console.log("--- moving " + tileId)
      game.runtime.tiles[tileId].htmlElement.style.cssText = movingTiles[tileId];
    }
  }
  game.runtime.movingTiles = {};

  return game.runtime.movingTiles;

}
