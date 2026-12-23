// What is liquid glass here: everything that floats over the map. The map is
// the background, so there are no shapes.

import { startGlass } from "./glass-page.js";

startGlass({
  shapes: false,
  lens: [
    ".topbar",
    { select: ".controls", under: true }, // the dropdowns hang inside it
    ".dropdown",
    ".map-controls .icon-btn",
    ".detail",
    ".map-error",
    ".modal",
  ],
});
