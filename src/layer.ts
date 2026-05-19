import { html } from "./util/html";

export const layer = html(/*html*/ `
<div
  id="pip"
  style="position:fixed;top:0;left:0;z-index:100;height:100%;width:100%;pointer-events:none;cursor:none"
>
  <style>
    * { margin: 0; padding: 0; }
  </style>
</div>
`);

export const messageContainer = html(/*html*/ `
<div style="position:absolute;top:0;left:0;height:24px;width:100%;background-color:#383838;color:white">
  <p id="pip-message">Custom code loaded!</p>
</div>
`);

layer.appendChild(messageContainer);

export function mountLayer() {
  document.body.appendChild(layer);
}
