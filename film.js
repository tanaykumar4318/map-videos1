window.FILM = {
  duration: 34,
  camera: [
    { t: 0, lon: 4.93, lat: 51.44, span: 28, rot: 0, hold: 1.5 },
    { t: 9, lon: 4.93, lat: 51.44, span: 4.5, rot: -2, hold: 3.0 },
    { t: 19, lon: 20.45, lat: 54.71, span: 16, rot: 2, hold: 3.5 },
    { t: 28, lon: 10, lat: 52, span: 34, rot: 0, hold: 3.0 }
  ],
  layers: [
    { type: 'zone', in: 4.0, out: 18.5, lon: 4.93, lat: 51.44, rx: 1.4, ry: 1.0, color: '#ff3b30', alpha: 0.65, grow: 0.9 },
    { type: 'pulse', in: 4.5, out: 18.5, lon: 4.93, lat: 51.44, r: 1.2, speed: 0.8, color: '#ff3b30' },
    { type: 'label', in: 5.5, out: 18.5, lon: 4.93, lat: 51.44, text: 'BAARLE', size: 42, dy: -36, glow: '#ff3b30', color: '#ffffff' },
    { type: 'arrow', in: 16.5, out: 27.5, from: [4.93, 51.44], dest: [20.45, 54.71], bend: 0.18, dur: 1.2, width: 12, color: '#38bdf8' },
    { type: 'zone', in: 18.5, out: 33.5, lon: 20.45, lat: 54.71, rx: 2.2, ry: 1.5, color: '#38bdf8', alpha: 0.65, grow: 0.9 },
    { type: 'pulse', in: 19.0, out: 33.5, lon: 20.45, lat: 54.71, r: 1.6, speed: 0.8, color: '#38bdf8' },
    { type: 'label', in: 20.0, out: 33.5, lon: 20.45, lat: 54.71, text: 'KALININGRAD', size: 42, dy: -36, glow: '#38bdf8', color: '#ffffff' },
    { type: 'title', in: 0.4, out: 4.2, x: 0.5, y: 0.24, text: 'ONE BORDER, 30 PIECES', size: 78, glow: '#ff3b30', color: '#ffffff' },
    { type: 'counter', in: 4.5, out: 9.0, x: 0.5, y: 0.34, value: 30, dur: 1.2, size: 108, glow: '#ff3b30', color: '#ffffff', before: 'SPLIT INTO', after: 'PIECES' }
  ],
  captions: [
    [0.5, 5.2, "One border. Thirty pieces. This town makes zero sense."],
    [5.6, 13.2, "In Baarle, Belgium and the Netherlands zigzag straight through houses, cafes, and front doors."],
    [13.6, 20.8, "Some buildings even have two house numbers depending on which side you walk in."],
    [21.2, 32.5, "And hundreds of miles away, Kaliningrad sits cut off from Russia on the Baltic coast."]
  ]
};
