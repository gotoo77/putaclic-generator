export const dom = {};

export function initUI(){
  dom.reels = [
    document.getElementById("r1"),
    document.getElementById("r2"),
    document.getElementById("r3"),
    document.getElementById("r4")
  ];

  dom.result = document.getElementById("result");

  dom.btnSpin   = document.getElementById("btnSpin");
  dom.btnCopy   = document.getElementById("btnCopy");
  dom.btnClear  = document.getElementById("btnClear");
  dom.btnSave   = document.getElementById("btnSave");
  dom.btnExport = document.getElementById("btnExport");
  dom.btnImport = document.getElementById("btnImport");
  dom.importFile= document.getElementById("importFile");

  dom.ta = [
    document.getElementById("ta1"),
    document.getElementById("ta2"),
    document.getElementById("ta3"),
    document.getElementById("ta4")
  ];
}
