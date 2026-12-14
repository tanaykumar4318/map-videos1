window.FILM = {
  duration: 34,
  camera: {
    start: { lat: 51.44, lon: 4.93, alt: 9000 },
    keyframes: [
      { t: 0, lat: 51.44, lon: 4.93, alt: 4200, pitch: 28 },
      { t: 9, lat: 51.44, lon: 4.93, alt: 1600, pitch: 38 },
      { t: 19, lat: 54.71, lon: 20.45, alt: 2600, pitch: 32 },
      { t: 28, lat: 51.44, lon: 4.93, alt: 5500, pitch: 25 }
    ]
  },
  zones: [
    { lat: 51.44, lon: 4.93, radiusKm: 18, color: "#ff3b30", label: "Baarle-Nassau / Baarle-Hertog" },
    { lat: 54.71, lon: 20.45, radiusKm: 85, color: "#38bdf8", label: "Kaliningrad" }
  ],
  arrows: [
    { from: { lat: 51.44, lon: 4.93 }, to: { lat: 54.71, lon: 20.45 }, color: "#ff3b30" }
  ],
  titles: [
    { at: 0.5, duration: 3.5, text: "ONE BORDER, 30 PIECES", sub: "Why some maps make zero sense" },
    { at: 10.0, duration: 4.0, text: "BAARLE", sub: "Split between Belgium & the Netherlands" },
    { at: 20.0, duration: 4.0, text: "KALININGRAD", sub: "Cut off from Russia by hundreds of miles" }
  ],
  counters: [
    { at: 4.5, to: 30, label: "Separate border pieces in Baarle" }
  ],
  captions: [
    [0.5, 5.5, "Some borders don't just divide countries—they turn a single town into a jigsaw puzzle."],
    [6.0, 13.5, "In Baarle, the border between Belgium and the Netherlands zigzags through houses, cafes, and front doors."],
    [14.0, 21.5, "Some buildings even have two house numbers, depending on which country's side your front door opens into."],
    [22.0, 32.5, "And hundreds of miles away, Kaliningrad sits completely cut off from mainland Russia—a leftover piece of history on the Baltic coast."]
  ]
};
