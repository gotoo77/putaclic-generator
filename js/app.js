import { loadState } from "./core/state.js";
import { initUI } from "./ui/dom.js";
import { bindEvents } from "./ui/events.js";
import { initAudio } from "./engine/audio.js";
import { hydrateEditor } from "./ui/editor.js";

export let state = {};

window.addEventListener("DOMContentLoaded", () => {
  state = loadState();
  initUI();
  initAudio();
  hydrateEditor();
  bindEvents();
});

document.body.classList.remove("jackpot");

