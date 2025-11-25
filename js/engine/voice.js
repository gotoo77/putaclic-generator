function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function speak(text) {
  if (!window.speechSynthesis) return "normal";

  const msg = new SpeechSynthesisUtterance(text);

  const modes = [
    "cinema",
    "robot",
    "grave",
    "glitch",
    "normal"
  ];

  const mode = getRandom(modes);

  const voices = speechSynthesis.getVoices();
  const frVoices = voices.filter(v => v.lang.includes("fr"));
  if (frVoices.length) {
    msg.voice = getRandom(frVoices);
  }

  switch (mode) {
    case "cinema":
      msg.pitch = 0.6;
      msg.rate = 0.85;
      break;

    case "robot":
      msg.pitch = 0.9;
      msg.rate = 1.1;
      break;

    case "grave":
      msg.pitch = 0.4;
      msg.rate = 0.9;
      break;

    case "glitch":
      msg.pitch = 1.6;
      msg.rate = 1.4;
      break;

    default:
      msg.pitch = 1.0;
      msg.rate = 1.0;
  }

  speechSynthesis.cancel();
  speechSynthesis.speak(msg);

  return mode; // ✅ IMPORTANT
}
