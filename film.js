window.FILM = {
  duration: 28,
  camera: [
    { t: 0, lon: 12, lat: 48, span: 42, rot: -1, hold: 1.5 },
    { t: 6.5, lon: 4.93, lat: 51.44, span: 18, rot: 1, hold: 2.0 },
    { t: 14, lon: 14, lat: 52, span: 34, rot: 0, hold: 2.0 },
    { t: 20.5, lon: 20.45, lat: 54.71, span: 22, rot: -1, hold: 2.5 },
    { t: 28, lon: 15, lat: 50, span: 44, rot: 0, hold: 2.0 }
  ],
  layers: [
    { type: 'grade', in: 0, out: 28, mode: 'dark', strength: 0.25 },
    { type: 'title', in: 0.3, out: 3.5, x: 0.5, y: 0.22, text: 'BROKEN BORDERS', size: 84, glow: '#ff2d2d', color: '#ffffff' },
    { type: 'counter', in: 3.6, out: 6.8, x: 0.5, y: 0.34, value: 30, dur: 0.8, size: 112, glow: '#ff2d2d', color: '#ffffff', before: 'ONE TOWN SPLIT INTO', after: 'PIECES' },

    { type: 'country', in: 6.5, out: 14.5, name: ['Belgium', 'Netherlands'], color: '#ff3b30', alpha: 0.32, edge: '#ffffff' },
    { type: 'ring', in: 6.8, out: 14.5, lon: 4.93, lat: 51.44, r: 2.2, dur: 0.5, width: 7, color: '#ff3b30' },
    { type: 'pulse', in: 7.0, out: 14.5, lon: 4.93, lat: 51.44, r: 2.0, speed: 1.1, color: '#ff3b30' },
    { type: 'icon', in: 7.2, out: 14.5, lon: 4.93, lat: 51.44, emoji: '🛂', size: 86, dy: -55 },
    { type: 'label', in: 7.2, out: 14.5, lon: 4.93, lat: 51.44, text: 'BAARLE', size: 46, dy: 48, glow: '#ff3b30', color: '#ffffff' },

    { type: 'arrow', in: 14.2, out: 21.5, from: [4.93, 51.44], dest: [20.45, 54.71], bend: 0.22, dur: 0.9, width: 14, color: '#38bdf8' },
    { type: 'wind', in: 14.8, out: 21.5, from: [4.93, 51.44], dest: [20.45, 54.71], bend: 0.22, count: 16, speed: 0.35, color: '#38bdf8' },

    { type: 'country', in: 20.2, out: 27.8, name: ['Poland', 'Lithuania', 'Russia'], color: '#38bdf8', alpha: 0.28, edge: '#ffffff' },
    { type: 'ring', in: 20.5, out: 27.8, lon: 20.45, lat: 54.71, r: 2.8, dur: 0.5, width: 7, color: '#38bdf8' },
    { type: 'pulse', in: 20.7, out: 27.8, lon: 20.45, lat: 54.71, r: 2.5, speed: 1.1, color: '#38bdf8' },
    { type: 'icon', in: 20.9, out: 27.8, lon: 20.45, lat: 54.71, emoji: '⚠️', size: 86, dy: -55 },
    { type: 'label', in: 20.9, out: 27.8, lon: 20.45, lat: 54.71, text: 'KALININGRAD', size: 46, dy: 48, glow: '#38bdf8', color: '#ffffff' }
  ],
  captions: [
    [0.3, 3.5, "This border turns a normal town into chaos."],
    [3.6, 6.6, "Thirty separate pieces. Two countries."],
    [6.8, 13.8, "In Baarle, the border cuts straight through houses and front doors."],
    [14.2, 20.2, "Walk through one door—you're in Belgium. Walk out another—Netherlands."],
    [20.5, 27.5, "And Kaliningrad? Trapped miles away from Russia on the Baltic."]
  ]
};
