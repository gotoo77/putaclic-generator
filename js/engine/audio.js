let audio;

export function initAudio() {
  audio = new (window.AudioContext || window.webkitAudioContext)();
}

function beep({freq=800, dur=0.08, type='square', gain=0.02}={}) {
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.value = gain;
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + dur);
}

export function tick() {
  beep({freq:900, dur:0.04, type:'square', gain:0.03});
}

export function stop() {
  beep({freq:480, dur:0.07, type:'sawtooth', gain:0.035});
}

export function jackpot() {
  const notes = [880, 1175, 1568, 2093];
  notes.forEach((f,i) => {
    setTimeout(() => beep({freq:f, dur:0.12, type:'triangle', gain:0.05}), i*120);
  });
}
