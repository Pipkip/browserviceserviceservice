import { initTyping } from "./typing";
import { mountLayer } from "./layer";

function init() {
  // @ts-ignore
  if (typeof putEvent === "undefined") return;

  // focus page & send click event to browservice to focus on the webview and make it controllable with a remote
  window.focus();
  // @ts-ignore
  putEvent("MDN_511_169_0");

  // creates a layer for displaying messages and such
  mountLayer();

  initTyping();
}

setTimeout(() => {
  // runs after a second to make sure browservice loaded
  init();
}, 1000);
