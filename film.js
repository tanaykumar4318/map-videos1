window.FILM = {
  duration: 26,
  camera: [
    { t: 0, lon: 25, lat: -28, span: 44, rot: -1, hold: 1.5 },
    { t: 6, lon: 28.2, lat: -29.6, span: 22, rot: 1, hold: 2.2 },
    { t: 14, lon: 28.2, lat: -29.6, span: 16, rot: 0, hold: 2.0 },
    { t: 20, lon: 25, lat: -29, span: 42, rot: 0, hold: 2.2 },
    { t: 26, lon: 24, lat: -28, span: 46, rot: 0, hold: 2.0 }
  ],
  layers: [
    { type: 'grade', in: 0, out: 26, mode: 'dark', strength: 0.2 },
    { type: 'title', in: 0.3, out: 3.4, x: 0.5, y: 0.22, text: 'TRAPPED INSIDE ONE COUNTRY', size: 74, glow: '#ff2d2d', color: '#ffffff' },
    { type: 'counter', in: 3.5, out: 6.5, x: 0.5, y: 0.34, value: 100, suffix: '%', dur: 0.8, size: 112, glow: '#38bdf8', color: '#ffffff', before: 'SURROUNDED BY SOUTH AFRICA', after: 'LANDLOCKED' },

    { type: 'country', in: 6.2, out: 19.8, name: ['South Africa'], color: '#38bdf8', alpha: 0.24, edge: '#ffffff' },
    { type: 'country', in: 6.5, out: 19.8, name: ['Lesotho'], color: '#ff3b30', alpha: 0.65, edge: '#ffffff' },
    { type: 'ring', in: 6.8, out: 19.8, lon: 28.2, lat: -29.6, r: 2.6, dur: 0.5, width: 7, color: '#ff3b30' },
    { type: 'pulse', in: 7.0, out: 19.8, lon: 28.2, lat: -29.6, r: 2.4, speed: 1.1, color: '#ff3b30' },
    { type: 'icon', in: 7.2, out: 19.8, lon: 28.2, lat: -29.6, emoji: '❄️', size: 84, dy: -54 },
    { type: 'label', in: 7.2, out: 19.8, lon: 28.2, lat: -29.6, text: 'LESOTHO', size: 46, dy: 48, glow: '#ff3b30', color: '#ffffff' },

    { type: 'arrow', in: 13.8, out: 20.5, from: [24.5, -26.5], dest: [28.2, -29.6], bend: 0.18, dur: 0.8, width: 12, color: '#38bdf8' }
  ],
  captions: [
    [0.3, 3.4, "This entire country is locked inside one neighbor."],
    [3.5, 6.5, "Every single border touches South Africa."],
    [6.7, 13.4, "Lesotho doesn't touch the ocean—or any other nation."],
    [13.8, 19.8, "Yet high in the mountains, it gets snow while neighbors bake."],
    [20.1, 25.6, "A country inside a country—still standing on its own."]
  ]
};
