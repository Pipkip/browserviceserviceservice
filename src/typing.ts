import { layer, messageContainer } from "./layer";
import { html } from "./util/html";

const keycodeMap: Record<number, string> = {
  38: "up",
  40: "down",
  37: "left",
  39: "right",
  13: "enter",
  412: "green",
  415: "yellow",
  417: "blue",
  461: "back",
  112: "f1",
  // 48 through 57 is 0-9
};

const letterMap: Record<number, number[]> = {
  48: [64, 46],
  50: [65, 66, 67],
  51: [68, 69, 70],
  52: [71, 72, 73],
  53: [74, 75, 76],
  54: [77, 78, 79],
  55: [80, 81, 82, 83],
  56: [84, 85, 86],
  57: [87, 88, 89, 90],
};

// whether the numpad will function as a nokia-style keyboard
let lettersActive = false;
let capsLockActive = false;

// system for nokia-style cycling through letters
let cyclingThroughKey: { key: number; index: number } | null = null;
let cycleResetTimeout: number | null = null;

const referenceImage = html(
  /*html*/ `<img src="/keyboard.jpg" alt="typing mode reference" style="position:absolute;z-index:101;top:0;right:0;display:none" />`,
);

export function initTyping() {
  layer.appendChild(referenceImage);

  window.addEventListener(
    "keydown",
    (e) => {
      messageContainer.textContent = `pressed ${e.keyCode}`;

      if (
        lettersActive &&
        keycodeMap[e.keyCode] !== "left" &&
        keycodeMap[e.keyCode] !== "right"
      )
        e.stopPropagation();

      if (keycodeMap[e.keyCode] === "blue" || keycodeMap[e.keyCode] === "f1") {
        lettersActive = !lettersActive;
        if (lettersActive) referenceImage.style.display = "block";
        else referenceImage.style.display = "none";
      }

      if (lettersActive) {
        if (keycodeMap[e.keyCode] === "back") pressAndRelease(8);
        if (keycodeMap[e.keyCode] === "enter") pressAndRelease(32);
      }
    },
    true,
  );

  window.addEventListener(
    "keypress",
    (e) => {
      if (!lettersActive) return;
      e.stopPropagation();

      if (e.keyCode === 49) capsLockActive = !capsLockActive;
      else if ((e.keyCode >= 50 && e.keyCode <= 57) || e.keyCode === 48) {
        const letterGroup = letterMap[e.keyCode];
        let keyLetterIndex = 0;

        if (cyclingThroughKey) {
          if (cyclingThroughKey.key !== e.keyCode) cyclingThroughKey = null;
          else {
            pressAndRelease(8);
            let nextIndex = cyclingThroughKey.index + 1;
            keyLetterIndex = !letterGroup[nextIndex] ? 0 : nextIndex;
          }
        }

        const baseCharCode = letterGroup[keyLetterIndex];

        const charCode =
          !capsLockActive && baseCharCode >= 65 && baseCharCode <= 90
            ? baseCharCode + 32
            : baseCharCode;

        // @ts-ignore
        putEvent(`KPR_${encodeKey(charCode)}`);

        cyclingThroughKey = { key: e.keyCode, index: keyLetterIndex };
        if (cycleResetTimeout) clearTimeout(cycleResetTimeout);
        cycleResetTimeout = setTimeout(() => (cyclingThroughKey = null), 1200);
      }
    },
    true,
  );
}

function pressAndRelease(code: number) {
  // @ts-ignore
  putEvent(`KDN_${encodeKey(code)}`);
  // @ts-ignore
  putEvent(`KUP_${encodeKey(code)}`);
}
