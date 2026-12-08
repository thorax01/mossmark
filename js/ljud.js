// ljud.js – lugn musik och små ljudeffekter med Web Audio (inga ljudfiler).
//
// Låtar skrivs som noter i LATAR: varje ord är en åttondel, "-" betyder att
// föregående ton hålls kvar och "." är paus. "|" är bara för läsbarheten.

var Ljud = (function () {
  "use strict";

  var LATAR = {
    lugn: {
      tempo: 84, melodiTyp: "triangle",
      melodi: "E4 - G4 - A4 - G4 E4 | D4 - - - C4 - - - | E4 - G4 - C5 - B4 A4 | G4 - - - - - - - |" +
              "A4 - C5 - D5 - C5 A4 | G4 - E4 - D4 - - - | E4 - D4 - C4 - D4 E4 | C4 - - - - - - -",
      bas:    "C3 - - - G3 - - - | A2 - - - E3 - - - | F2 - - - C3 - - - | G2 - - - D3 - - - |" +
              "F2 - - - C3 - - - | C3 - - - G3 - - - | F2 - - - G2 - - - | C3 - - - G2 - - -"
    },
    troll: {
      tempo: 118, melodiTyp: "square",
      melodi: "A3 - C4 - E4 - D4 C4 | A3 - - - G3 - A3 - | C4 - D4 - E4 - G4 E4 | D4 - - - - - - - |" +
              "A3 - C4 - E4 - D4 C4 | A3 - G3 - E3 - G3 - | A3 - - - C4 - B3 - | A3 - - - - - - -",
      bas:    "A2 - A2 - A2 - A2 - | F2 - F2 - F2 - F2 - | C3 - C3 - C3 - C3 - | G2 - G2 - E2 - E2 - |" +
              "A2 - A2 - A2 - A2 - | F2 - F2 - F2 - F2 - | D2 - D2 - E2 - E2 - | A2 - A2 - A2 - A2 -"
    },
    tempel: {
      tempo: 66, melodiTyp: "sine",
      melodi: "A4 - - - E5 - - - | C5 - - - - - - - | G4 - - - D5 - - - | B4 - - - - - - - |" +
              "F4 - - - C5 - - - | A4 - - - - - - - | E4 - - - B4 - - - | G#4 - - - - - - -",
      bas:    "A2 - - - - - - - | E2 - - - - - - - | G2 - - - - - - - | D2 - - - - - - - |" +
              "F2 - - - - - - - | C3 - - - - - - - | E2 - - - - - - - | E2 - - - - - - -"
    },
    // Skymningsskogen
    skymning: {
      tempo: 72, melodiTyp: "triangle",
      melodi: "A4 - - - C5 - E5 - | D5 - - - C5 - B4 - | A4 - - - E4 - - - | G4 - A4 - B4 - - - |" +
              "C5 - - - B4 - A4 - | G4 - - - E4 - - - | F4 - G4 - A4 - B4 - | A4 - - - - - - -",
      bas:    "A2 - - - E3 - - - | F2 - - - C3 - - - | A2 - - - E3 - - - | G2 - - - D3 - - - |" +
              "F2 - - - C3 - - - | C3 - - - G2 - - - | D3 - - - E3 - - - | A2 - - - E2 - - -"
    },
    lykta: {
      tempo: 92, melodiTyp: "triangle",
      melodi: "G4 - B4 - D5 - B4 - | C5 - - - A4 - - - | G4 - E4 - D4 - E4 - | G4 - - - - - - - |" +
              "A4 - B4 - C5 - D5 - | E5 - D5 - B4 - - - | C5 - A4 - B4 - G4 - | G4 - - - - - - -",
      bas:    "G2 - - - D3 - - - | C3 - - - G2 - - - | E2 - - - B2 - - - | G2 - - - D3 - - - |" +
              "F2 - - - C3 - - - | G2 - - - D3 - - - | C3 - - - D3 - - - | G2 - - - D3 - - -"
    },
    grotta: {
      tempo: 60, melodiTyp: "sine",
      melodi: "E4 - - - . . G4 - | . . . . F#4 - - - | E4 - - - . . B3 - | . . . . . . . . |" +
              "C4 - - - . . E4 - | . . . . D4 - - - | B3 - - - . . . . | . . . . . . . .",
      bas:    "E2 - - - - - - - | E2 - - - - - - - | C2 - - - - - - - | B1 - - - - - - - |" +
              "A1 - - - - - - - | C2 - - - - - - - | B1 - - - - - - - | E2 - - - - - - -"
    },
    // Frostfjället
    frost: {
      tempo: 88, melodiTyp: "triangle",
      melodi: "E5 - D5 - B4 - G4 - | A4 - B4 - D5 - - - | E5 - G5 - E5 - D5 - | B4 - - - - - - - |" +
              "C5 - B4 - A4 - G4 - | A4 - - - E4 - - - | G4 - A4 - B4 - D5 - | E5 - - - - - - -",
      bas:    "E3 - - - B2 - - - | D3 - - - A2 - - - | C3 - - - G2 - - - | G2 - - - D3 - - - |" +
              "A2 - - - E3 - - - | F#2 - - - C#3 - - - | G2 - - - D3 - - - | E3 - - - B2 - - -"
    },
    // Solkusten
    sol: {
      tempo: 100, melodiTyp: "triangle",
      melodi: "C5 - E5 - G5 - E5 - | F5 - - - D5 - - - | E5 - C5 - A4 - C5 - | D5 - - - - - - - |" +
              "C5 - E5 - G5 - A5 - | G5 - E5 - C5 - - - | D5 - E5 - F5 - D5 - | C5 - - - - - - -",
      bas:    "C3 - G3 - C3 - G3 - | F2 - C3 - F2 - C3 - | A2 - E3 - A2 - E3 - | G2 - D3 - G2 - D3 - |" +
              "C3 - G3 - C3 - G3 - | E2 - B2 - E2 - B2 - | F2 - C3 - G2 - D3 - | C3 - G3 - C3 - - -"
    },
    // Molnriket
    moln: {
      tempo: 76, melodiTyp: "sine",
      melodi: "G5 - E5 - D5 - E5 - | C5 - - - D5 - - - | E5 - G5 - A5 - G5 - | E5 - - - - - - - |" +
              "D5 - E5 - G5 - E5 - | D5 - C5 - A4 - - - | C5 - D5 - E5 - D5 - | C5 - - - - - - -",
      bas:    "C3 - - - G3 - - - | A2 - - - E3 - - - | F2 - - - C3 - - - | C3 - - - G2 - - - |" +
              "F2 - - - C3 - - - | D3 - - - A2 - - - | F2 - - - G2 - - - | C3 - - - G2 - - -"
    },
    // Hägringsöknen
    oken: {
      tempo: 96, melodiTyp: "triangle",
      melodi: "E4 - F4 - G#4 - A4 - | B4 - - - A4 - G#4 - | F4 - - - E4 - - - | . . . . . . . . |" +
              "A4 - B4 - C5 - B4 - | A4 - G#4 - F4 - - - | G#4 - F4 - E4 - D4 - | E4 - - - - - - -",
      bas:    "E2 - - - B2 - - - | E2 - - - B2 - - - | F2 - - - C3 - - - | E2 - - - - - - - |" +
              "A2 - - - E3 - - - | D2 - - - A2 - - - | F2 - - - B1 - - - | E2 - - - B2 - - -"
    },
    // Faraonernas dal
    nil: {
      tempo: 90, melodiTyp: "triangle",
      melodi: "D5 - D#5 - F#5 - G5 - | A5 - - - G5 - F#5 - | D#5 - - - D5 - - - | . . . . . . . . |" +
              "G5 - A5 - A#5 - A5 - | G5 - F#5 - D#5 - - - | F#5 - D#5 - D5 - C5 - | D5 - - - - - - -",
      bas:    "D3 - - - A2 - - - | D3 - - - A2 - - - | D#3 - - - A#2 - - - | D3 - - - - - - - |" +
              "G2 - - - D3 - - - | C3 - - - G2 - - - | D#3 - - - A2 - - - | D3 - - - A2 - - -"
    },
    // Nordpolen
    polar: {
      tempo: 72, melodiTyp: "sine",
      melodi: "E5 - - - B4 - - - | C5 - D5 - E5 - - - | A4 - - - E5 - D5 - | C5 - - - B4 - - - |" +
              "A4 - C5 - E5 - A5 - | G5 - E5 - D5 - - - | C5 - B4 - A4 - G#4 - | A4 - - - - - - -",
      bas:    "A2 - - - E3 - - - | F2 - - - C3 - - - | A2 - - - E3 - - - | E2 - - - B2 - - - |" +
              "A2 - - - E3 - - - | C3 - - - G2 - - - | F2 - - - E2 - - - | A2 - - - E2 - - -"
    },
    // Tonstaden
    rock: {
      tempo: 132, melodiTyp: "square",
      melodi: "E4 - G4 - A4 - - - | E4 - G4 - A#4 A4 - - | E4 - G4 - A4 - - - | G4 - E4 - - - - - |" +
              "A4 - C5 - D5 - - - | A4 - C5 - D#5 D5 - - | A4 - C5 - D5 - C5 - | A4 - G4 - E4 - - -",
      bas:    "E2 - E3 - E2 - E3 - | G2 - G3 - G2 - G3 - | A2 - A3 - A2 - A3 - | E2 - E3 - E2 - E3 - |" +
              "A2 - A3 - A2 - A3 - | C3 - C4 - C3 - C4 - | D3 - D4 - D3 - D4 - | E2 - E3 - E2 - E3 -"
    },
    // Kaktusdalen
    western: {
      tempo: 110, melodiTyp: "triangle",
      melodi: "D4 - G4 - B4 - D5 - | C5 - B4 - A4 - - - | D4 - F#4 - A4 - C5 - | B4 - A4 - G4 - - - |" +
              "G4 - B4 - D5 - E5 - | D5 - B4 - G4 - - - | A4 - C5 - B4 - A4 - | G4 - - - - - - -",
      bas:    "G2 - D3 - G2 - D3 - | C3 - G2 - C3 - G2 - | D3 - A2 - D3 - A2 - | G2 - D3 - G2 - D3 - |" +
              "G2 - D3 - G2 - D3 - | C3 - G2 - C3 - G2 - | D3 - A2 - D3 - A2 - | G2 - D3 - G2 - - -"
    },
    // Bubbellabbet
    labb: {
      tempo: 112, melodiTyp: "square",
      melodi: "C5 - E5 - G5 - E5 - | F5 - D5 - B4 - - - | C5 - G4 - E5 - C5 - | D5 - - - - - - - |" +
              "E5 - G5 - C6 - G5 - | A5 - F5 - D5 - - - | G5 - E5 - D5 - B4 - | C5 - - - - - - -",
      bas:    "C3 - G2 - C3 - G2 - | F2 - C3 - G2 - D3 - | C3 - G2 - C3 - G2 - | G2 - D3 - G2 - D3 - |" +
              "C3 - G2 - C3 - G2 - | F2 - C3 - F2 - C3 - | G2 - D3 - G2 - D3 - | C3 - G2 - C3 - - -"
    },
    // Havsdjupet
    hav: {
      tempo: 84, melodiTyp: "triangle",
      melodi: "D5 - - F#5 A5 - - - | G5 - F#5 - E5 - - - | F#5 - - A5 D6 - - - | C#6 - - - - - - - |" +
              "B5 - - A5 G5 - - - | F#5 - E5 - D5 - - - | E5 - - F#5 G5 - E5 - | D5 - - - - - - -",
      bas:    "D3 - A3 - F#3 - A3 - | G2 - D3 - B2 - D3 - | D3 - A3 - F#3 - A3 - | A2 - E3 - C#3 - E3 - |" +
              "G2 - D3 - B2 - D3 - | D3 - A3 - F#3 - A3 - | A2 - E3 - C#3 - E3 - | D3 - A3 - D3 - - -"
    },
    // De åtta nya världarna
    pytte: {
      tempo: 96, melodiTyp: "sine",
      melodi: "E5 G5 E5 C5 D5 - G4 - | E5 G5 E5 C5 D5 - - - | F5 A5 F5 D5 E5 - C5 - | D5 - B4 - C5 - - - |A4 C5 E5 - D5 C5 B4 - | G4 B4 D5 - C5 B4 A4 - | F4 A4 C5 - B4 - G4 - | C5 - - - - - - -",
      bas:    "C3 - G3 - C3 - G3 - | C3 - G3 - C3 - G3 - | F2 - C3 - F2 - C3 - | G2 - D3 - C3 - G2 - |A2 - E3 - A2 - E3 - | E2 - B2 - E2 - B2 - | F2 - C3 - G2 - D3 - | C3 - G2 - C3 - - -"
    },
    djungel: {
      tempo: 100, melodiTyp: "triangle",
      melodi: "A4 - C5 - D5 E5 - - | G5 - E5 - D5 - C5 - | A4 - C5 - D5 E5 - G5 | A5 - - - G5 - E5 - |D5 - E5 - G5 - E5 D5 | C5 - A4 - G4 - A4 - | C5 - D5 - E5 - D5 C5 | A4 - - - - - - -",
      bas:    "A2 - A2 E3 A2 - A2 E3 | C3 - C3 G3 C3 - C3 G3 | A2 - A2 E3 A2 - A2 E3 | E2 - E2 B2 E2 - E2 B2 |D3 - D3 A3 D3 - D3 A3 | C3 - C3 G3 C3 - C3 G3 | F2 - F2 C3 G2 - G2 D3 | A2 - E3 - A2 - - -"
    },
    dino: {
      tempo: 88, melodiTyp: "triangle",
      melodi: "D4 - - A4 - - G4 F4 | E4 - - - D4 - - - | F4 - - C5 - - A4 G4 | A4 - - - - - - - |D5 - C5 - A4 - G4 - | F4 - G4 - A4 - - - | G4 - F4 - E4 - C4 - | D4 - - - - - - -",
      bas:    "D2 - D3 - D2 - D3 - | C2 - C3 - C2 - C3 - | F2 - F3 - F2 - F3 - | A2 - A3 - A2 - A3 - |D2 - D3 - D2 - D3 - | F2 - F3 - F2 - F3 - | C2 - C3 - C2 - C3 - | D2 - A2 - D2 - - -"
    },
    rymd: {
      tempo: 108, melodiTyp: "square",
      melodi: "E5 - B4 - G4 - B4 - | E5 - B4 - G4 - B4 - | D5 - A4 - F#4 - A4 - | D5 - - - - - - - |C5 - G4 - E4 - G4 - | B4 - F#4 - D#4 - F#4 - | E5 - D5 - B4 - G4 - | E5 - - - - - - -",
      bas:    "E2 - - - E3 - - - | E2 - - - E3 - - - | D2 - - - D3 - - - | D2 - - - D3 - - - |C2 - - - C3 - - - | B1 - - - B2 - - - | C2 - - - B1 - - - | E2 - - - E2 - - -"
    },
    godis: {
      tempo: 124, melodiTyp: "triangle",
      melodi: "G5 - B5 - D6 - B5 - | C6 - A5 - F#5 - - - | G5 - B5 - D6 - E6 - | D6 - - - - - - - |E6 - D6 - B5 - G5 - | A5 - B5 - C6 - - - | B5 - A5 - F#5 - A5 - | G5 - - - - - - -",
      bas:    "G2 - D3 - G2 - D3 - | D2 - A2 - D2 - A2 - | G2 - D3 - G2 - D3 - | D2 - A2 - D2 - A2 - |C3 - G2 - C3 - G2 - | D3 - A2 - D3 - A2 - | D2 - A2 - D2 - A2 - | G2 - D3 - G2 - - -"
    },
    leksak: {
      tempo: 92, melodiTyp: "triangle",
      melodi: "C6 - G5 - E5 - G5 - | F5 - A5 - G5 - - - | E5 - G5 - C6 - B5 - | A5 - G5 - - - - - |F5 - A5 - D6 - C6 - | B5 - G5 - E5 - - - | F5 - E5 - D5 - B4 - | C5 - - - - - - -",
      bas:    "C3 - - - G3 - - - | F2 - - - C3 - - - | C3 - - - E3 - - - | F2 - - - G2 - - - |F2 - - - A2 - - - | G2 - - - E3 - - - | F2 - - - G2 - - - | C3 - - - - - - -"
    },
    viking: {
      tempo: 80, melodiTyp: "triangle",
      melodi: "D4 - - - A4 - - - | G4 - F4 - E4 - D4 - | F4 - - - C5 - - - | A4 - - - - - - - |A#4 - A4 - G4 - F4 - | G4 - A4 - D4 - - - | E4 - F4 - G4 - E4 - | D4 - - - - - - -",
      bas:    "D2 - D3 - D2 - D3 - | A#1 - A#2 - A#1 - A#2 - | F2 - F3 - F2 - F3 - | A1 - A2 - A1 - A2 - |A#1 - A#2 - A#1 - A#2 - | G1 - G2 - G1 - G2 - | A1 - A2 - A1 - A2 - | D2 - A2 - D2 - - -"
    },
    urverk: {
      tempo: 104, melodiTyp: "triangle",
      melodi: "A4 . E5 . A4 . E5 . | B4 . E5 . C5 . E5 . | A4 . C5 . E5 . A5 . | G#5 - - - E5 - - - |F5 . E5 . D5 . C5 . | B4 . C5 . D5 . E5 . | C5 . B4 . A4 . G#4 . | A4 - - - - - - -",
      bas:    "A2 - E3 - A2 - E3 - | A2 - E3 - A2 - E3 - | A2 - E3 - A2 - E3 - | E2 - B2 - E2 - B2 - |D3 - A3 - D3 - A3 - | E2 - B2 - E2 - B2 - | E2 - B2 - E2 - B2 - | A2 - E3 - A2 - - -"
    },
    // Åtta världar till
    pirat: {
      tempo: 112, melodiTyp: "square",
      melodi: "A4 - C5 - E5 - A5 - | G5 - E5 - C5 - - - | F5 - E5 - D5 - C5 - | B4 - G4 - E4 - - - |A4 - C5 - E5 - A5 - | B5 - G5 - E5 - - - | F5 - D5 - B4 - G#4 - | A4 - - - - - - -",
      bas:    "A2 - E3 - A2 - E3 - | C3 - G3 - C3 - G3 - | D3 - A3 - D3 - A3 - | E2 - B2 - E2 - B2 - |A2 - E3 - A2 - E3 - | G2 - D3 - G2 - D3 - | D3 - A3 - E2 - B2 - | A2 - E3 - A2 - - -"
    },
    cirkus: {
      tempo: 128, melodiTyp: "square",
      melodi: "C5 - C5 E5 G5 - E5 - | F5 - F5 A5 C6 - A5 - | G5 - E5 - C5 - E5 - | D5 - B4 - G4 - - - |C5 - C5 E5 G5 - E5 - | F5 - A5 - C6 - B5 A5 | G5 - F5 - E5 - D5 - | C5 - - - - - - -",
      bas:    "C3 - G3 - C3 - G3 - | F2 - C3 - F2 - C3 - | C3 - G3 - C3 - G3 - | G2 - D3 - G2 - D3 - |C3 - G3 - C3 - G3 - | F2 - C3 - F2 - C3 - | G2 - D3 - G2 - D3 - | C3 - G2 - C3 - - -"
    },
    spoke: {
      tempo: 76, melodiTyp: "sine",
      melodi: "E4 - - G4 F#4 - - - | E4 - - B3 - - - - | C4 - - E4 D#4 - - - | B3 - - - - - - - |E4 - - G4 B4 - - - | C5 - B4 - A4 - - - | G4 - F#4 - D#4 - - - | E4 - - - - - - -",
      bas:    "E2 - - - B2 - - - | E2 - - - B2 - - - | A2 - - - E3 - - - | B1 - - - F#2 - - - |E2 - - - B2 - - - | A2 - - - E3 - - - | B1 - - - F#2 - - - | E2 - - - - - - -"
    },
    bonde: {
      tempo: 104, melodiTyp: "triangle",
      melodi: "G4 - G4 - B4 - D5 - | E5 - D5 - B4 - - - | C5 - C5 - A4 - B4 - | G4 - E4 - D4 - - - |G4 - B4 - D5 - E5 - | D5 - B4 - G4 - - - | A4 - B4 - A4 - F#4 - | G4 - - - - - - -",
      bas:    "G2 - D3 - G2 - D3 - | C3 - G3 - C3 - G3 - | A2 - E3 - D3 - A3 - | G2 - D3 - G2 - D3 - |G2 - D3 - G2 - D3 - | C3 - G3 - C3 - G3 - | D3 - A3 - D3 - A3 - | G2 - D3 - G2 - - -"
    },
    bokstav: {
      tempo: 96, melodiTyp: "triangle",
      melodi: "C5 - D5 - E5 - C5 - | E5 - F5 - G5 - - - | G5 A5 G5 F5 E5 - C5 - | C5 - G4 - C5 - - - |A4 - B4 - C5 - A4 - | B4 - C5 - D5 - - - | E5 - D5 - C5 - B4 - | C5 - - - - - - -",
      bas:    "C3 - - - G3 - - - | C3 - - - G3 - - - | C3 - - - G3 - - - | G2 - - - C3 - - - |F2 - - - C3 - - - | G2 - - - D3 - - - | G2 - - - G2 - - - | C3 - - - - - - -"
    },
    planet: {
      tempo: 72, melodiTyp: "sine",
      melodi: "E5 - - - B4 - - - | C5 - - - G4 - - - | A4 - - - E5 - - - | D5 - - - - - - - |E5 - - - G5 - - - | F#5 - - - D5 - - - | E5 - - - B4 - - - | E5 - - - - - - -",
      bas:    "E2 - B2 - E3 - B2 - | C2 - G2 - C3 - G2 - | A1 - E2 - A2 - E2 - | D2 - A2 - D3 - A2 - |E2 - B2 - E3 - B2 - | D2 - A2 - D3 - A2 - | C2 - G2 - B1 - F#2 - | E2 - B2 - E2 - - -"
    },
    bona: {
      tempo: 90, melodiTyp: "triangle",
      melodi: "D5 - E5 - F#5 - A5 - | B5 - A5 - F#5 - - - | G5 - F#5 - E5 - D5 - | E5 - - - - - - - |D5 - E5 - F#5 - A5 - | D6 - B5 - A5 - - - | G5 - E5 - C#5 - E5 - | D5 - - - - - - -",
      bas:    "D3 - A3 - D3 - A3 - | G2 - D3 - G2 - D3 - | E2 - B2 - A2 - E3 - | A2 - E3 - A2 - E3 - |D3 - A3 - D3 - A3 - | G2 - D3 - G2 - D3 - | A2 - E3 - A2 - E3 - | D3 - A3 - D3 - - -"
    },
    drake: {
      tempo: 100, melodiTyp: "square",
      melodi: "D4 - F4 - A4 - D5 - | C5 - A4 - F4 - - - | A#4 - A4 - G4 - F4 - | E4 - - - A4 - - - |D4 - F4 - A4 - D5 - | E5 - D5 - C#5 - - - | D5 - A4 - F4 - E4 - | D4 - - - - - - -",
      bas:    "D2 - D2 - A2 - D2 - | F2 - F2 - C3 - F2 - | A#1 - A#1 - F2 - A#1 - | A1 - A1 - E2 - A1 - |D2 - D2 - A2 - D2 - | A1 - A1 - E2 - A1 - | A#1 - F2 - A1 - E2 - | D2 - A2 - D2 - - -"
    },
    arstid: {
      tempo: 92, melodiTyp: "triangle",
      melodi: "E5 - D5 - C5 - G4 - | A4 - C5 - E5 - - - | F5 - E5 - D5 - C5 - | D5 - - - G4 - - - |E5 - D5 - C5 - G4 - | A4 - C5 - F5 - E5 - | D5 - C5 - B4 - D5 - | C5 - - - - - - -",
      bas:    "C3 - G3 - C3 - G3 - | A2 - E3 - A2 - E3 - | F2 - C3 - F2 - C3 - | G2 - D3 - G2 - D3 - |C3 - G3 - C3 - G3 - | F2 - C3 - F2 - C3 - | G2 - D3 - G2 - B2 - | C3 - G2 - C3 - - -"
    },
    siffra: {
      tempo: 112, melodiTyp: "square",
      melodi: "C5 - D5 - E5 - F5 - | G5 - - - G5 - - - | A5 - G5 - F5 - E5 - | D5 - - - - - - - |E5 - F5 - G5 - A5 - | B5 - - - C6 - - - | G5 - E5 - D5 - B4 - | C5 - - - - - - -",
      bas:    "C3 - - - G2 - - - | C3 - - - E3 - - - | F2 - - - C3 - - - | G2 - - - D3 - - - |C3 - - - G2 - - - | G2 - - - C3 - - - | G2 - - - G2 - - - | C3 - - - - - - -"
    },
    robot: {
      tempo: 120, melodiTyp: "square",
      melodi: "A4 A4 - E5 - A4 - G4 | A4 - C5 - D5 - E5 - | A4 A4 - E5 - A4 - G4 | E4 - G4 - A4 - - - |C5 C5 - G5 - C5 - B4 | C5 - D5 - E5 - G5 - | F5 - E5 - D5 - C5 - | A4 - - - - - - -",
      bas:    "A2 A2 A2 A2 A2 A2 A2 A2 | F2 F2 F2 F2 G2 G2 G2 G2 | A2 A2 A2 A2 A2 A2 A2 A2 | E2 E2 E2 E2 E2 E2 E2 E2 |C3 C3 C3 C3 C3 C3 C3 C3 | F2 F2 F2 F2 G2 G2 G2 G2 | D2 D2 D2 D2 E2 E2 E2 E2 | A2 A2 A2 A2 A2 - - -"
    },
    dator: {
      tempo: 126, melodiTyp: "square",
      melodi: "E5 - B4 - E5 - G5 - | F#5 - E5 - D5 - B4 - | C5 - E5 - G5 - C6 - | B5 - - - G5 - - - |E5 - B4 - E5 - G5 - | A5 - G5 - F#5 - D5 - | E5 - F#5 - G5 - B5 - | E5 - - - - - - -",
      bas:    "E2 E3 E2 E3 E2 E3 E2 E3 | D2 D3 D2 D3 D2 D3 D2 D3 | C2 C3 C2 C3 C2 C3 C2 C3 | G2 G3 G2 G3 B2 B3 B2 B3 |E2 E3 E2 E3 E2 E3 E2 E3 | D2 D3 D2 D3 D2 D3 D2 D3 | C2 C3 C2 C3 B2 B3 B2 B3 | E2 E3 E2 E3 E2 - - -"
    },
    groda: {
      tempo: 84, melodiTyp: "triangle",
      melodi: "G4 - - B4 D5 - - - | C5 - B4 - A4 - - - | B4 - - D5 G5 - - - | F#5 - - - - - - - |E5 - - D5 C5 - - - | B4 - A4 - G4 - - - | A4 - - C5 B4 - A4 - | G4 - - - - - - -",
      bas:    "G2 - - - D3 - - - | C3 - - - G2 - - - | G2 - - - D3 - - - | D2 - - - A2 - - - |C3 - - - G2 - - - | G2 - - - D3 - - - | D2 - - - D3 - - - | G2 - - - - - - -"
    },
    farg: {
      tempo: 116, melodiTyp: "square",
      melodi: "F5 - A5 - C6 - A5 - | G5 - F5 - D5 - - - | E5 - G5 - A#5 - G5 - | F5 - - - C5 - - - |F5 - A5 - C6 - D6 - | C6 - A#5 - A5 - - - | G5 - A5 - A#5 - E5 - | F5 - - - - - - -",
      bas:    "F2 - C3 - F2 - C3 - | A#2 - F3 - A#2 - F3 - | C3 - G3 - C3 - G3 - | F2 - C3 - F2 - C3 - |F2 - C3 - F2 - C3 - | A#2 - F3 - A#2 - F3 - | C3 - G3 - C3 - G3 - | F2 - C3 - F2 - - -"
    },
    post: {
      tempo: 132, melodiTyp: "square",
      melodi: "G4 - B4 - D5 - B4 - | C5 - E5 - G5 - E5 - | D5 - C5 - B4 - A4 - | G4 - A4 - B4 - - - |G4 - B4 - D5 - G5 - | E5 - C5 - A4 - C5 - | B4 - D5 - A4 - F#4 - | G4 - - - - - - -",
      bas:    "G2 - D3 - G2 - D3 - | C3 - G3 - C3 - G3 - | D3 - A3 - D3 - A3 - | G2 - D3 - G2 - D3 - |G2 - D3 - G2 - D3 - | C3 - G3 - A2 - E3 - | D3 - A3 - D3 - A3 - | G2 - D3 - G2 - - -"
    },
    pussel: {
      tempo: 100, melodiTyp: "triangle",
      melodi: "D5 - F5 - A5 - F5 - | E5 - G5 - A#5 - G5 - | F5 - A5 - D6 - A5 - | C#5 - E5 - A5 - - - |D5 - F5 - A5 - F5 - | G5 - A#5 - D6 - A#5 - | A5 - G5 - F5 - E5 - | D5 - - - - - - -",
      bas:    "D3 - - - A2 - - - | C3 - - - G2 - - - | A#2 - - - F2 - - - | A2 - - - E2 - - - |D3 - - - A2 - - - | G2 - - - D3 - - - | A2 - - - A2 - - - | D3 - - - - - - -"
    },
    bikupa: {
      tempo: 108, melodiTyp: "square",
      melodi: "E5 D#5 E5 - B4 - G#4 - | A4 - B4 - C#5 - - - | E5 D#5 E5 - B4 - G#4 - | F#4 - - - E4 - - - |A4 - C#5 - E5 - C#5 - | D5 - F#5 - A5 - F#5 - | E5 - D5 - C#5 - B4 - | A4 - - - - - - -",
      bas:    "E2 - B2 - E2 - B2 - | A2 - E3 - A2 - E3 - | E2 - B2 - E2 - B2 - | B1 - F#2 - B1 - F#2 - |A2 - E3 - A2 - E3 - | D2 - A2 - D2 - A2 - | E2 - B2 - E2 - B2 - | A2 - E3 - A2 - - -"
    },
    ballong: {
      tempo: 80, melodiTyp: "sine",
      melodi: "C5 - - E5 G5 - - - | A5 - G5 - E5 - - - | F5 - - A5 C6 - - - | B5 - - - G5 - - - |C6 - - B5 A5 - - - | G5 - E5 - C5 - - - | D5 - - F5 E5 - D5 - | C5 - - - - - - -",
      bas:    "C3 - G3 - E3 - G3 - | F2 - C3 - A2 - C3 - | F2 - C3 - A2 - C3 - | G2 - D3 - B2 - D3 - |A2 - E3 - C3 - E3 - | C3 - G3 - E3 - G3 - | G2 - D3 - B2 - D3 - | C3 - G3 - C3 - - -"
    },
    hack: {
      tempo: 96, melodiTyp: "triangle",
      melodi: "A4 - C5 - E5 - D5 C5 | B4 - - - G4 - - - | A4 - C5 - E5 - A5 - | G#5 - - - E5 - - - |F5 - E5 - D5 - C5 - | B4 - C5 - D5 - - - | C5 - B4 - A4 - G#4 - | A4 - - - - - - -",
      bas:    "A2 - E3 - A2 - E3 - | G2 - D3 - G2 - D3 - | A2 - E3 - A2 - E3 - | E2 - B2 - E2 - B2 - |D3 - A3 - D3 - A3 - | G2 - D3 - G2 - D3 - | E2 - B2 - E2 - B2 - | A2 - E3 - A2 - - -"
    },
    natt: {
      tempo: 104, melodiTyp: "triangle",
      melodi: "E4 - G4 - B4 - A4 G4 | F#4 - - - E4 - - - | E4 - G4 - B4 - C5 B4 | A4 - - - - - - - |" +
              "C5 - B4 - A4 - G4 - | F#4 - G4 - A4 - - - | G4 - F#4 - E4 - D#4 - | E4 - - - - - - -",
      bas:    "E2 - E3 - E2 - E3 - | D2 - D3 - D2 - D3 - | C2 - C3 - C2 - C3 - | B1 - B2 - B1 - B2 - |" +
              "A1 - A2 - A1 - A2 - | B1 - B2 - B1 - B2 - | C2 - C3 - B1 - B2 - | E2 - E3 - E2 - E3 -"
    }
  };

  var ac = null, huvud, musikGain, effektGain, brus = null;
  var musikPa = true, effektPa = true;
  var lat = null, latNamn = null, steg = 0, nastaTid = 0;

  function frek(not) {
    var m = /^([A-G])(#?)(\d)$/.exec(not);
    if (!m) return 0;
    var idx = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0);
    var midi = (parseInt(m[3], 10) + 1) * 12 + idx;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // Gör om notsträngen till en lista: [{steg, f, langd}] (längd i steg)
  function tolka(text) {
    var ord = text.split(/\s+/).filter(function (o) { return o && o !== "|"; });
    var ut = [];
    for (var i = 0; i < ord.length; i++) {
      if (ord[i] === "-" || ord[i] === ".") continue;
      var l = 1;
      while (i + l < ord.length && ord[i + l] === "-") l++;
      ut.push({ steg: i, f: frek(ord[i]), langd: l });
    }
    return { toner: ut, langd: ord.length };
  }
  Object.keys(LATAR).forEach(function (k) {
    LATAR[k].m = tolka(LATAR[k].melodi);
    LATAR[k].b = tolka(LATAR[k].bas);
  });

  function starta() {
    if (ac) { if (ac.state === "suspended") ac.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    huvud = ac.createGain(); huvud.gain.value = 0.8; huvud.connect(ac.destination);
    musikGain = ac.createGain(); musikGain.gain.value = musikPa ? 0.55 : 0; musikGain.connect(huvud);
    effektGain = ac.createGain(); effektGain.gain.value = effektPa ? 0.7 : 0; effektGain.connect(huvud);
    var len = ac.sampleRate;
    brus = ac.createBuffer(1, len, ac.sampleRate);
    var d = brus.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    setInterval(schemalagg, 60);
  }

  function ton(f, t, langd, typ, vol, mal, tillF) {
    if (!ac || !f) return;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = typ;
    o.frequency.setValueAtTime(f, t);
    if (tillF) o.frequency.exponentialRampToValueAtTime(tillF, t + langd);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + langd);
    o.connect(g); g.connect(mal || effektGain);
    o.start(t); o.stop(t + langd + 0.05);
  }

  function brusStot(t, langd, vol, filterTyp, filterF) {
    if (!ac) return;
    var k = ac.createBufferSource(); k.buffer = brus;
    var fl = ac.createBiquadFilter(); fl.type = filterTyp || "lowpass"; fl.frequency.value = filterF || 1200;
    var g = ac.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + langd);
    k.connect(fl); fl.connect(g); g.connect(effektGain);
    k.start(t, Math.random() * 0.5); k.stop(t + langd + 0.05);
  }

  function schemalagg() {
    if (!ac || !lat) return;
    var stegTid = 60 / lat.tempo / 2;
    while (nastaTid < ac.currentTime + 0.25) {
      var s = steg;
      lat.m.toner.forEach(function (n) {
        if (n.steg === s % lat.m.langd) ton(n.f, nastaTid, n.langd * stegTid * 0.95, lat.melodiTyp, lat.melodiTyp === "square" ? 0.05 : 0.13, musikGain);
      });
      lat.b.toner.forEach(function (n) {
        if (n.steg === s % lat.b.langd) ton(n.f, nastaTid, n.langd * stegTid * 0.9, "sine", 0.16, musikGain);
      });
      steg++;
      nastaTid += stegTid;
    }
  }

  function musik(namn) {
    if (namn === latNamn) return;
    latNamn = namn;
    lat = namn ? LATAR[namn] || null : null;
    steg = 0;
    if (ac) nastaTid = ac.currentTime + 0.3;
  }

  function nu() { return ac ? ac.currentTime : 0; }
  function arpeggio(noter, avst, typ, vol, langd) {
    var t = nu();
    noter.forEach(function (n, i) { ton(frek(n), t + i * avst, langd || 0.25, typ || "triangle", vol || 0.2); });
  }

  var KLANG = { bla: "C5", gron: "E5", guld: "G5" };

  var effekter = {
    slag: function () { var t = nu(); brusStot(t, 0.08, 0.15, "highpass", 2500); ton(500, t, 0.08, "triangle", 0.08, null, 250); },
    traff: function () { ton(240, nu(), 0.12, "square", 0.12, null, 90); },
    klonk: function () { var t = nu(); ton(150, t, 0.1, "square", 0.1, null, 110); brusStot(t, 0.06, 0.1, "bandpass", 900); },
    buske: function () { brusStot(nu(), 0.15, 0.2, "bandpass", 1800); },
    skada: function () { ton(330, nu(), 0.28, "square", 0.12, null, 110); },
    plock: function () { arpeggio(["C5", "E5", "G5", "C6"], 0.06, "triangle", 0.16, 0.2); },
    hjarta: function () { arpeggio(["E5", "A5"], 0.06, "triangle", 0.14, 0.15); },
    kista: function () { arpeggio(["G4", "C5", "E5", "G5", "C6"], 0.1, "triangle", 0.18, 0.45); },
    putt: function () { var t = nu(); ton(90, t, 0.18, "sine", 0.25, null, 60); brusStot(t, 0.12, 0.08, "lowpass", 400); },
    platta: function () { var t = nu(); ton(800, t, 0.05, "square", 0.08); arpeggio(["D5", "A5"], 0.12, "sine", 0.18, 0.6); },
    dorr: function () { var t = nu(); ton(200, t, 0.08, "square", 0.08); ton(300, t + 0.1, 0.08, "square", 0.08); brusStot(t + 0.15, 0.5, 0.12, "lowpass", 300); },
    krasch: function () { var t = nu(); brusStot(t, 0.5, 0.35, "lowpass", 500); ton(70, t, 0.4, "sine", 0.35, null, 40); },
    morr: function () { ton(80, nu(), 0.5, "sawtooth", 0.06, null, 60); },
    blip: function () { ton(900, nu(), 0.025, "square", 0.025); },
    fel: function () { var t = nu(); ton(220, t, 0.25, "sine", 0.18); ton(185, t + 0.2, 0.35, "sine", 0.18); },
    losning: function () { arpeggio(["C5", "E5", "G5", "C6", "E6"], 0.12, "sine", 0.2, 0.9); },
    seger: function () { arpeggio(["C4", "G4", "C5", "E5", "G5", "C6", "E6", "G6"], 0.16, "sine", 0.18, 1.6); },
    tand: function () { var t = nu(); brusStot(t, 0.25, 0.14, "bandpass", 1600); ton(300, t, 0.3, "sine", 0.12, null, 720); },
    slack: function () { var t = nu(); brusStot(t, 0.35, 0.1, "lowpass", 700); ton(420, t, 0.3, "sine", 0.08, null, 140); },
    skott: function () { var t = nu(); ton(700, t, 0.09, "triangle", 0.1, null, 1400); brusStot(t, 0.05, 0.06, "highpass", 3000); },
    not: function (n) { ton(frek(n), nu(), 0.4, "triangle", 0.2); },
    ding: function () { var t = nu(); ton(1320, t, 0.4, "sine", 0.16); ton(1980, t, 0.2, "sine", 0.05); },
    frys: function () { var t = nu(); ton(1800, t, 0.25, "sine", 0.08, null, 900); brusStot(t, 0.2, 0.06, "highpass", 5000); },
    bom: function () { var t = nu(); ton(60, t, 0.6, "sine", 0.4, null, 30); brusStot(t, 0.7, 0.4, "lowpass", 300); },
    flojt: function () { arpeggio(["E5", "G5", "A5", "C6", "A5", "E6"], 0.13, "sine", 0.16, 0.5); },
    prassel: function () { brusStot(nu(), 0.09, 0.05, "bandpass", 3200); },
    plask: function () { var t = nu(); brusStot(t, 0.14, 0.06, "bandpass", 1400); ton(600, t, 0.08, "sine", 0.03, null, 900); },
    glid: function () { brusStot(nu(), 0.35, 0.05, "highpass", 4500); },
    hemlis: function () { arpeggio(["G5", "B5", "D6", "G6"], 0.08, "triangle", 0.15, 0.3); },
    klocka: function () {
      var t = nu();
      [0, 1.2].forEach(function (d) {
        ton(196, t + d, 3, "sine", 0.3); ton(196 * 2.76, t + d, 1.6, "sine", 0.07); ton(196 * 5.4, t + d, 0.8, "sine", 0.03);
      });
    },
    klick: function () { var t = nu(); ton(700, t, 0.04, "square", 0.06); ton(350, t + 0.05, 0.08, "sine", 0.1); },
    svimma: function () { arpeggio(["G4", "E4", "C4", "G3"], 0.18, "triangle", 0.15, 0.4); },
    klang: function (farg) {
      var t = nu(), f = frek(KLANG[farg] || "C5");
      ton(f, t, 1.4, "sine", 0.25); ton(f * 2.76, t, 0.6, "sine", 0.05); ton(f * 2, t, 0.9, "triangle", 0.04);
    }
  };

  var api = {
    starta: starta,
    musik: musik,
    satMusik: function (pa) { musikPa = pa; if (musikGain) musikGain.gain.value = pa ? 0.55 : 0; },
    satEffekter: function (pa) { effektPa = pa; if (effektGain) effektGain.gain.value = pa ? 0.7 : 0; },
    pausa: function () { if (ac && ac.state === "running") ac.suspend(); },
    fortsatt: function () { if (ac && ac.state === "suspended") ac.resume(); },
    LATAR: LATAR
  };
  Object.keys(effekter).forEach(function (k) {
    api[k] = function (x) { if (ac && effektPa) effekter[k](x); };
  });
  return api;
})();
