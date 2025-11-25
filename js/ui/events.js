import { dom } from "./dom.js";
import { spin } from "../engine/slot.js";
import { collectEditor, hydrateEditor } from "./editor.js";
import { saveState } from "../core/state.js";
import { state } from "../app.js";

export function bindEvents(){

  dom.btnSpin.onclick = () => {
    window.audio?.resume?.();
    spin();
  };

  dom.btnCopy.onclick = () => {
    navigator.clipboard.writeText(dom.result.textContent);
  };

  dom.btnClear.onclick = () => {
    location.reload();
  };

  dom.btnSave.onclick = () => collectEditor();

  dom.btnExport.onclick = () => {
    const blob = new Blob([JSON.stringify(state,null,2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'putaclic_lists.json';
    a.click();
  };

  dom.btnImport.onclick = () => dom.importFile.click();

  dom.importFile.onchange = (e) => {
    const f = e.target.files[0];
    const r = new FileReader();
    r.onload = () => {
      Object.assign(state, JSON.parse(r.result));
      saveState(state);
      hydrateEditor();
    };
    r.readAsText(f);
  };
}
