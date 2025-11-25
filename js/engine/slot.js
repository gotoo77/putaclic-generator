import { dom } from "../ui/dom.js";
import { tick, stop, jackpot } from "./audio.js";
import { state } from "../app.js";
import { speak } from "./voice.js";

const rand = arr => arr[Math.floor(Math.random() * arr.length)];
let spinning = false;

export async function spin() {
  if (spinning) return;
  spinning = true;

  const values = [
    rand(state.hooks),
    rand(state.cibles),
    rand(state.actions),
    rand(state.fins)
  ];

  for (let i = 0; i < dom.reels.length; i++) {
    await spinOne(dom.reels[i], values[i], i);
  }

  const finalSentence = values.join(" — ");
  dom.result.textContent = finalSentence;

  if (/jamais|choquante|incroyable/i.test(finalSentence)) {
    jackpot();
  }

  const sentence = finalSentence.toLowerCase();
  const isUltra =
    sentence.includes("jamais") ||
    sentence.includes("choqu") ||
    sentence.includes("incroyable") ||
    sentence.includes("secret") ||
    sentence.includes("vérité") ||
    sentence.includes("personne ne");

  const slotBox = document.querySelector(".slot");

  if (isUltra) {
    const mode = speak(finalSentence);

    // nettoyage anciens modes
    document.body.classList.remove(
      "voice-cinema",
      "voice-robot",
      "voice-grave",
      "voice-glitch",
      "voice-normal"
    );

    // ajout du mode actuel
    document.body.classList.add("voice-" + mode);

    // effets jackpot visuels
    slotBox?.classList.add("jackpot");
    dom.reels.forEach(r => r.classList.add("jackpot"));
    dom.btnSpin.classList.add("jackpot");

    setTimeout(() => {
      slotBox?.classList.remove("jackpot");
      dom.reels.forEach(r => r.classList.remove("jackpot"));
      dom.btnSpin.classList.remove("jackpot");
      document.body.classList.remove("voice-" + mode);
    }, 3000);
  }

  spinning = false;
}

function spinOne(el, finalText, index) {
  return new Promise(resolve => {
    const pools = [state.hooks, state.cibles, state.actions, state.fins];
    const pool = pools[index];
    const dur = 500 + index * 200;

    const it = setInterval(() => {
      el.classList.remove("spin");
      void el.offsetWidth;
      el.classList.add("spin");
      el.textContent = rand(pool);
      tick();
    }, 50);

    setTimeout(() => {
      clearInterval(it);
      el.textContent = finalText;
      stop();
      resolve();
    }, dur);
  });
}
