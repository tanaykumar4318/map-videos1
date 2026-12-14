window.FILM = {
  size: [1080, 1920],
  fps: 30,
  duration: 38,

  camera: [
    { t: 0,    lon: 32.5, lat: 28,  span: 42, rot: -2 },
    { t: 4.5,  lon: 32.5, lat: 27,  span: 40, rot: -1 },
    { t: 6.0,  lon: 42,   lat: 24,  span: 92, rot: 2,  hold: 1.5 }, // pull out: Asia to Europe
    { t: 9.4,  lon: 38,   lat: 26,  span: 84, rot: 1 },
    { t: 10.9, lon: 32.6, lat: 30,  span: 24, rot: -3, hold: 1.5 }, // whip into Suez Canal
    { t: 15.0, lon: 32.6, lat: 29.5, span: 26, rot: -2 },
    { t: 20.0, lon: 33,   lat: 28,  span: 32, rot: -1 },
    { t: 21.6, lon: 22,   lat: -8,  span: 96, rot: 3,  hold: 1.6 }, // pull out: whole Africa detour
    { t: 25.4, lon: 20,   lat: -12, span: 92, rot: 2 },
    { t: 27.0, lon: 32.6, lat: 30,  span: 32, rot: -2, hold: 1.5 }, // back to Suez for the cost
    { t: 31.5, lon: 32.6, lat: 28,  span: 38, rot: -1 },
    { t: 38,   lon: 32.6, lat: 26,  span: 56, rot: 0 },
  ],

  layers: [
    // Dark history mood during the 2021 blockage beats
    { type: 'grade', mode: 'dark', strength: 0.65, in: 10.0, out: 20.2 },

    // Shot 1: Hook on Egypt & Suez Canal
    { type: 'country', name: 'Egypt', color: '#2f8dff', alpha: 0.35, in: 0.6, out: 9.6 },
    { type: 'ring', lon: 32.6, lat: 30.0, r: 2.5, color: '#ffffff', in: 1.2, out: 4.8 },
    { type: 'icon', emoji: '🚢', lon: 32.6, lat: 30.0, size: 130, in: 1.6, out: 4.8 },
    { type: 'label', text: 'Suez Canal', lon: 32.6, lat: 33.2, size: 38, in: 2.0, out: 9.6 },

    // Shot 2: Asia <-> Europe trade flow
    { type: 'wind', from: [72, 16], dest: [32.6, 30.0], bend: 0.12, spread: 5, count: 22, width: 4, color: '#35d6ff', speed: 0.28, in: 5.2, out: 9.8 },
    { type: 'wind', from: [32.6, 30.0], dest: [4, 51], bend: -0.1, spread: 5, count: 22, width: 4, color: '#35d6ff', speed: 0.28, in: 5.8, out: 9.8 },
    { type: 'label', text: 'Asia', lon: 74, lat: 22, size: 42, in: 6.2, out: 9.6 },
    { type: 'label', text: 'Europe', lon: 10, lat: 48, size: 42, in: 6.6, out: 9.6 },

    // Shot 3: March 2021 — Ever Given wedges sideways
    { type: 'title', text: 'March 2021', x: 0.5, y: 0.26, size: 112, glow: '#ff2d2d', in: 10.4, out: 14.8 },
    { type: 'pulse', lon: 32.6, lat: 30.0, r: 3.5, color: '#ff2d2d', in: 11.2, out: 20.0 },
    { type: 'icon', emoji: '🚢', lon: 32.6, lat: 30.0, size: 145, rot: 45, in: 11.8, out: 20.0 },
    { type: 'label', text: 'Ever Given (400 m)', lon: 32.6, lat: 26.8, size: 36, in: 12.4, out: 14.9 },

    // Shot 4: 6 days, 369 ships backed up
    { type: 'zone', lon: 34.0, lat: 26.5, rx: 3.5, ry: 4.5, color: '#ff2d2d', alpha: 0.55, seed: 2, in: 15.2, out: 20.0 },
    { type: 'zone', lon: 31.8, lat: 32.5, rx: 4.5, ry: 2.5, color: '#ff2d2d', alpha: 0.55, seed: 5, in: 15.6, out: 20.0 },
    { type: 'counter', value: 369, suffix: ' ships', after: 'queued at both ends', x: 0.5, y: 0.28, size: 120, glow: '#ff2d2d', dur: 1.4, in: 16.0, out: 20.0 },

    // Shot 5: Detour around Africa
    { type: 'country', name: 'South Africa', color: '#f2a03a', alpha: 0.4, in: 21.4, out: 25.6 },
    { type: 'arrow', from: [50, 12], dest: [18, -36], bend: 0.28, color: '#f2a03a', width: 14, dur: 1.4, in: 21.8, out: 25.6 },
    { type: 'arrow', from: [18, -36], dest: [-12, 36], bend: 0.22, color: '#f2a03a', width: 14, dur: 1.4, in: 22.8, out: 25.6 },
    { type: 'label', text: 'Cape of Good Hope', lon: 18, lat: -41, size: 38, in: 23.2, out: 25.6 },
    { type: 'title', text: '+10 Days', x: 0.5, y: 0.25, size: 118, glow: '#f2a03a', in: 23.6, out: 25.6 },

    // Shot 6: $9.6 billion per day
    { type: 'zone', lon: 32.6, lat: 30.0, rx: 8, ry: 6, color: '#ff2d2d', alpha: 0.45, seed: 8, in: 26.4, out: 31.4 },
    { type: 'counter', before: 'every single day', value: 9.6, decimals: 1, prefix: '$', suffix: 'B', after: 'in trade frozen', x: 0.5, y: 0.29, size: 132, glow: '#ff2d2d', dur: 1.5, in: 26.8, out: 31.4 },

    // Shot 7: Final takeaway
    { type: 'pulse', lon: 32.6, lat: 30.0, r: 5.5, color: '#ff5a4a', in: 31.8 },
    { type: 'title', text: 'One Bottleneck', x: 0.5, y: 0.27, size: 108, glow: '#ff5a4a', in: 32.4 },

    // Source line for verified numbers
    { type: 'source', text: "Sources: Lloyd's List, Suez Canal Authority", in: 16.0 },
  ],

  captions: [
    [0.3,  4.6, 'Just imagine if one single ship could freeze twelve percent of global trade'],
    [4.9,  9.5, "Every day, cargo flows between Asia and Europe through Egypt's narrow Suez Canal"],
    [9.8,  14.8, 'In March 2021, a 400-meter ship called Ever Given wedged completely sideways'],
    [15.1, 20.0, 'For six days, nothing moved as 369 ships backed up at both ends'],
    [20.3, 25.5, "The only other way meant sailing all the way around Africa's southern tip"],
    [25.8, 31.2, 'Every single day it stayed stuck, 9.6 billion dollars of goods waited at sea'],
    [31.5, 37.2, 'One narrow bottleneck in the desert proved how fragile our entire supply chain is'],
  ],
};
