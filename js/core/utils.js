export const rand = arr => arr[Math.floor(Math.random() * arr.length)];

export function cleanLines(txt){
  return txt.split(/\n+/).map(x=>x.trim()).filter(Boolean);
}
