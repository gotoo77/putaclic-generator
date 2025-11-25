import { dom } from "./dom.js";
import { saveState } from "../core/state.js";
import { state } from "../app.js";

const clean = txt => txt
  .split(/\n+/)
  .map(l => l.trim())
  .filter(Boolean);

export function hydrateEditor(){
  dom.ta[0].value = state.hooks.join("\n");
  dom.ta[1].value = state.cibles.join("\n");
  dom.ta[2].value = state.actions.join("\n");
  dom.ta[3].value = state.fins.join("\n");
}

export function collectEditor(){
  state.hooks   = clean(dom.ta[0].value);
  state.cibles  = clean(dom.ta[1].value);
  state.actions = clean(dom.ta[2].value);
  state.fins    = clean(dom.ta[3].value);

  saveState(state);
}
