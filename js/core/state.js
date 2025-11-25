import { baseData } from "./data.js";

const KEY = "putaclic-gen";

export function loadState(){
  const saved = localStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : structuredClone(baseData);
}

export function saveState(data){
  localStorage.setItem(KEY, JSON.stringify(data));
}
