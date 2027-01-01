const M = {
  // =========================================================================
  // STEEL — PLAIN CARBON & MILD STEEL
  // =========================================================================
  aisi1020: {
    g: "Steel — Plain Carbon Steel",
    t: "AISI 1020 Carbon Steel", u: "420 MPa", y: "350 MPa", e: "15–25%", h: "121 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.18–0.23"],["Mn","0.30–0.60"],["P","≤0.04"],["S","≤0.05"]],
    a: "Pins, bushings, shafts, light structural parts",
    eq: [["USA (AISI / SAE)","1020, G10200"],["EU (EN / WNr)","C22 (1.0402), C22E (1.1151)"],["Germany (DIN)","C22, CK22"],["Japan (JIS)","S20C"],["UK (BS)","070M20, EN3B"],["India (IS)","C20, 20C8"]]
  },
  aisi1045: {
    g: "Steel — Plain Carbon Steel",
    t: "AISI 1045 Carbon Steel", u: "565–625 MPa", y: "310–450 MPa", e: "12–16%", h: "163–207 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.43–0.50"],["Mn","0.60–0.90"],["P","≤0.04"],["S","≤0.05"]],
    a: "Axles, gears, bolts, crankshafts, shafts",
    eq: [["USA (AISI / SAE)","1045, G10450"],["EU (EN / WNr)","C45 (1.0503), C45E (1.1191)"],["Germany (DIN)","C45, CK45"],["Japan (JIS)","S45C"],["UK (BS)","080M46, EN8"],["India (IS)","C45, 45C8"]]
  },
  a36: {
    g: "Steel — Mild Steel",
    t: "ASTM A36 Mild Steel", u: "400–550 MPa", y: "250 MPa", e: "20–23%", h: "119–162 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.26"],["Mn","0.60–0.90"],["Si","≤0.40"],["P","≤0.04"],["S","≤0.05"]],
    a: "Structural beams, plates, welded frames, bridges",
    eq: [["USA (ASTM / UNS)","A36, K02600"],["EU (EN / WNr)","S235JR (1.0038), S275JR (1.0044)"],["Germany (DIN)","St37-2"],["Japan (JIS)","SS400"],["UK (BS)","40A, 43A"],["India (IS)","E250 (IS 2062)"]]
  },
  a516g70: {
    g: "Steel — Plain Carbon Steel",
    t: "ASTM A516 Grade 70", u: "485–620 MPa", y: "260 MPa", e: "17–21%", h: "137–187 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.28"],["Mn","0.85–1.20"],["Si","0.15–0.40"],["P","≤0.035"],["S","≤0.035"]],
    a: "Pressure vessels, boilers, storage tanks",
    eq: [["USA (ASTM / ASME)","A516 Gr. 70, SA516-70, K02700"],["EU (EN / WNr)","P295GH (1.0481), P355GH (1.0473)"],["Japan (JIS)","SB480, SGV480"],["India (IS)","IS 2041 R260 / R280"]]
  },

  // =========================================================================
  // STEEL — BS EN 10025-2:2019 (NON-ALLOY STRUCTURAL STEELS)
  // =========================================================================
  s185: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S185 (1.0035)", u: "310–540 MPa", y: "185 MPa", e: "18%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."]],
    a: "General light structural applications",
    eq: [["EU (EN / WNr)","S185 (1.0035)"],["Germany (DIN)","St33"]]
  },
  s235jr: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S235JR (1.0038)", u: "360–510 MPa", y: "235 MPa", e: "26%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.17"],["Mn","≤1.40"],["P","≤0.035"],["S","≤0.035"],["N","≤0.012"],["Cu","≤0.55"]],
    a: "Bridges, buildings, welded structures (27 J @ +20°C)",
    eq: [["EU (EN / WNr)","S235JR (1.0038)"],["USA (ASTM)","A36 (closest)"],["Japan (JIS)","SS400"],["India (IS)","IS 2062 E250"]]
  },
  s235j0: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S235J0 (1.0114)", u: "360–510 MPa", y: "235 MPa", e: "26%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.17"],["Mn","≤1.40"],["P","≤0.030"],["S","≤0.030"],["N","≤0.012"],["Cu","≤0.55"]],
    a: "Structural steel (27 J @ 0°C)",
    eq: [["EU (EN / WNr)","S235J0 (1.0114)"],["Germany (DIN)","St37-3U"]]
  },
  s235j2: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S235J2 (1.0117)", u: "360–510 MPa", y: "235 MPa", e: "26%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.17"],["Mn","≤1.40"],["P","≤0.025"],["S","≤0.025"],["Cu","≤0.55"]],
    a: "Structural steel (27 J @ -20°C)",
    eq: [["EU (EN / WNr)","S235J2 (1.0117)"],["Germany (DIN)","St37-3N"]]
  },
  s275jr: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S275JR (1.0044)", u: "430–580 MPa", y: "275 MPa", e: "23%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.21"],["Mn","≤1.50"],["P","≤0.035"],["S","≤0.035"],["N","≤0.012"],["Cu","≤0.55"]],
    a: "General structural steel (27 J @ +20°C)",
    eq: [["EU (EN / WNr)","S275JR (1.0044)"],["UK (BS)","43B"],["India (IS)","IS 2062 E275 (closest)"]]
  },
  s275j0: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S275J0 (1.0143)", u: "430–580 MPa", y: "275 MPa", e: "23%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.50"],["P","≤0.030"],["S","≤0.030"],["N","≤0.012"],["Cu","≤0.55"]],
    a: "Structural steel (27 J @ 0°C)",
    eq: [["EU (EN / WNr)","S275J0 (1.0143)"],["UK (BS)","43C"]]
  },
  s275j2: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S275J2 (1.0145)", u: "430–580 MPa", y: "275 MPa", e: "23%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.50"],["P","≤0.025"],["S","≤0.025"],["Cu","≤0.55"]],
    a: "Structural steel (27 J @ -20°C)",
    eq: [["EU (EN / WNr)","S275J2 (1.0145)"],["UK (BS)","43D"]]
  },
  s355jr: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S355JR (1.0045)", u: "510–680 MPa", y: "355 MPa", e: "22%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.24"],["Si","≤0.55"],["Mn","≤1.60"],["P","≤0.035"],["S","≤0.035"],["N","≤0.012"],["Cu","≤0.55"]],
    a: "Heavy structural steelwork (27 J @ +20°C)",
    eq: [["EU (EN / WNr)","S355JR (1.0045)"],["USA (ASTM)","A572 Gr. 50"],["UK (BS)","50B"],["India (IS)","IS 2062 E350"]]
  },
  s355j0: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S355J0 (1.0553)", u: "510–680 MPa", y: "355 MPa", e: "22%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.55"],["Mn","≤1.60"],["P","≤0.030"],["S","≤0.030"],["N","≤0.012"],["Cu","≤0.55"]],
    a: "Heavy structural steelwork (27 J @ 0°C)",
    eq: [["EU (EN / WNr)","S355J0 (1.0553)"],["UK (BS)","50C"]]
  },
  s355j2: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S355J2 (1.0577)", u: "510–680 MPa", y: "355 MPa", e: "22%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.55"],["Mn","≤1.60"],["P","≤0.025"],["S","≤0.025"],["Cu","≤0.55"]],
    a: "Heavy structural steelwork (27 J @ -20°C)",
    eq: [["EU (EN / WNr)","S355J2 (1.0577)"],["Germany (DIN)","St52-3N"],["UK (BS)","50D"]]
  },
  s355k2: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S355K2 (1.0596)", u: "510–680 MPa", y: "355 MPa", e: "22%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.55"],["Mn","≤1.60"],["P","≤0.025"],["S","≤0.025"],["Cu","≤0.55"]],
    a: "High-impact structural steelwork (40 J @ -20°C)",
    eq: [["EU (EN / WNr)","S355K2 (1.0596)"],["UK (BS)","50DD"]]
  },
  s460jr: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S460JR (1.0507)", u: "550–720 MPa", y: "460 MPa", e: "17%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.55"],["Mn","≤1.70"],["P","≤0.030"],["S","≤0.030"],["N","≤0.025"],["Cu","≤0.55"]],
    a: "High-strength long products (27 J @ +20°C)",
    eq: [["EU (EN / WNr)","S460JR (1.0507)"]]
  },
  s500j0: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 S500J0 (1.0502)", u: "580–760 MPa", y: "500 MPa", e: "15%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.55"],["Mn","≤1.70"],["P","≤0.030"],["S","≤0.030"],["N","≤0.025"],["Cu","≤0.55"]],
    a: "High-strength long products (27 J @ 0°C)",
    eq: [["EU (EN / WNr)","S500J0 (1.0502)"]]
  },
  e295: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 E295 (1.0050)", u: "490–660 MPa", y: "295 MPa", e: "20%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["P","≤0.045"],["S","≤0.045"],["N","≤0.012"]],
    a: "Engineering steel for machinery parts",
    eq: [["EU (EN / WNr)","E295 (1.0050)"],["Germany (DIN)","St50-2"]]
  },
  e335: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 E335 (1.0060)", u: "590–770 MPa", y: "335 MPa", e: "16%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["P","≤0.045"],["S","≤0.045"],["N","≤0.012"]],
    a: "Engineering steel for shafts and heavy components",
    eq: [["EU (EN / WNr)","E335 (1.0060)"],["Germany (DIN)","St60-2"]]
  },
  e360: {
    g: "Steel — EN 10025-2 Structural",
    t: "EN 10025-2 E360 (1.0070)", u: "690–900 MPa", y: "360 MPa", e: "11%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["P","≤0.045"],["S","≤0.045"],["N","≤0.012"]],
    a: "High-strength engineering steel",
    eq: [["EU (EN / WNr)","E360 (1.0070)"],["Germany (DIN)","St70-2"]]
  },

  // =========================================================================
  // STEEL — BS EN 10025-3:2019 (NORMALIZED FINE GRAIN STRUCTURAL)
  // =========================================================================
  s275n: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S275N (1.0490)", u: "370–510 MPa", y: "275 MPa", e: "24%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Si","≤0.40"],["Mn","0.50–1.50"],["P","≤0.030"],["S","≤0.025"],["Nb","≤0.05"],["V","≤0.05"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.30"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.015"]],
    a: "Bridges, flood gates, storage tanks (40 J @ -20°C)",
    eq: [["EU (EN / WNr)","S275N (1.0490)"],["Germany (DIN)","StE 285"]]
  },
  s275nl: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S275NL (1.0491)", u: "370–510 MPa", y: "275 MPa", e: "24%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.16"],["Si","≤0.40"],["Mn","0.50–1.50"],["P","≤0.025"],["S","≤0.020"],["Nb","≤0.05"],["V","≤0.05"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.30"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.015"]],
    a: "Low-temp welded structures (27 J @ -50°C)",
    eq: [["EU (EN / WNr)","S275NL (1.0491)"],["Germany (DIN)","TStE 285"]]
  },
  s355n: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S355N (1.0545)", u: "470–630 MPa", y: "355 MPa", e: "22%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.50"],["Mn","0.90–1.65"],["P","≤0.030"],["S","≤0.025"],["Nb","≤0.05"],["V","≤0.12"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.50"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.015"]],
    a: "Heavily loaded bridges & tanks (40 J @ -20°C)",
    eq: [["EU (EN / WNr)","S355N (1.0545)"],["Germany (DIN)","StE 355"]]
  },
  s355nl: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S355NL (1.0546)", u: "470–630 MPa", y: "355 MPa", e: "22%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Si","≤0.50"],["Mn","0.90–1.65"],["P","≤0.025"],["S","≤0.020"],["Nb","≤0.05"],["V","≤0.12"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.50"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.015"]],
    a: "Low-temp heavy welded structures (27 J @ -50°C)",
    eq: [["EU (EN / WNr)","S355NL (1.0546)"],["Germany (DIN)","TStE 355"]]
  },
  s420n: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S420N (1.8902)", u: "520–680 MPa", y: "420 MPa", e: "19%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.60"],["Mn","1.00–1.70"],["P","≤0.030"],["S","≤0.025"],["Nb","≤0.05"],["V","≤0.20"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.80"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.025"]],
    a: "High-strength welded structures (40 J @ -20°C)",
    eq: [["EU (EN / WNr)","S420N (1.8902)"],["Germany (DIN)","StE 420"]]
  },
  s420nl: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S420NL (1.8912)", u: "520–680 MPa", y: "420 MPa", e: "19%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.60"],["Mn","1.00–1.70"],["P","≤0.025"],["S","≤0.020"],["Nb","≤0.05"],["V","≤0.20"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.80"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.025"]],
    a: "Low-temp high-strength structures (27 J @ -50°C)",
    eq: [["EU (EN / WNr)","S420NL (1.8912)"],["Germany (DIN)","TStE 420"]]
  },
  s460n: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S460N (1.8901)", u: "540–720 MPa", y: "460 MPa", e: "17%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.60"],["Mn","1.00–1.70"],["P","≤0.030"],["S","≤0.025"],["Nb","≤0.05"],["V","≤0.20"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.80"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.025"]],
    a: "Heavy-duty offshore & bridges (40 J @ -20°C)",
    eq: [["EU (EN / WNr)","S460N (1.8901)"],["Germany (DIN)","StE 460"]]
  },
  s460nl: {
    g: "Steel — EN 10025-3 Fine Grain",
    t: "EN 10025-3 S460NL (1.8903)", u: "540–720 MPa", y: "460 MPa", e: "17%", h: "—", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Si","≤0.60"],["Mn","1.00–1.70"],["P","≤0.025"],["S","≤0.020"],["Nb","≤0.05"],["V","≤0.20"],["Al","≥0.02"],["Ti","≤0.05"],["Cr","≤0.30"],["Ni","≤0.80"],["Mo","≤0.10"],["Cu","≤0.55"],["N","≤0.025"]],
    a: "Extreme low-temp heavy structures (27 J @ -50°C)",
    eq: [["EU (EN / WNr)","S460NL (1.8903)"],["Germany (DIN)","TStE 460"]]
  },

  // =========================================================================
  // STEEL — LOW-ALLOY & TOOL STEEL
  // =========================================================================
  a4130: {
    g: "Steel — Low-Alloy Steel",
    t: "AISI 4130 (Chromoly)", u: "560–750 MPa", y: "435–585 MPa", e: "18–21%", h: "156–217 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.28–0.33"],["Cr","0.80–1.10"],["Mo","0.15–0.25"],["Mn","0.40–0.60"],["Si","0.15–0.35"]],
    a: "Aerospace tubing, roll cages, hydraulic fittings",
    eq: [["USA (AISI / SAE / UNS)","4130, G41300"],["EU (EN / WNr)","25CrMo4 (1.7218)"],["Japan (JIS)","SCM430"],["UK (BS)","708A25"],["India (IS)","25Cr4Mo2"]]
  },
  "42crmo4": {
    g: "Steel — Low-Alloy Steel",
    t: "AISI 4140 / 42CrMo4", u: "655–1100 MPa", y: "415–900 MPa", e: "12–25%", h: "197–311 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.38–0.43"],["Cr","0.80–1.10"],["Mo","0.15–0.25"],["Mn","0.75–1.00"],["Si","0.15–0.35"]],
    a: "Heavy-duty shafts, gears, spindles, fasteners",
    eq: [["USA (AISI / SAE / UNS)","4140, 4142, G41400"],["EU (EN / WNr)","42CrMo4 (1.7225), 42CrMoS4 (1.7227)"],["Japan (JIS)","SCM440"],["UK (BS)","708M40, EN19"],["India (IS)","40Cr4Mo3, 42CrMo4"]]
  },
  d2: {
    g: "Steel — Tool Steel",
    t: "AISI D2 (1.2379) Tool Steel", u: "1730 MPa", y: "1520 MPa", e: "1–3%", h: "58–62 HRC", m: "210 GPa",
    c: [["Fe","Bal."],["C","1.40–1.60"],["Cr","11.0–13.0"],["Mo","0.70–1.20"],["V","≤1.10"]],
    a: "Blanking dies, punches, shear blades, slitting knives",
    eq: [["USA (AISI / UNS)","D2, T30402"],["EU (EN / WNr)","X153CrMoV12 (1.2379)"],["Japan (JIS)","SKD11"],["UK (BS)","BD2"],["India (IS)","T160Cr12"]]
  },
  h13: {
    g: "Steel — Tool Steel",
    t: "AISI H13 Hot-Work Steel", u: "1200–1590 MPa", y: "1000–1380 MPa", e: "9–13%", h: "45–52 HRC", m: "210 GPa",
    c: [["Fe","Bal."],["C","0.32–0.45"],["Cr","4.75–5.50"],["Mo","1.10–1.75"],["Si","0.80–1.20"],["V","0.80–1.20"]],
    a: "Die casting molds, extrusion dies, forging tools",
    eq: [["USA (AISI / UNS)","H13, T20813"],["EU (EN / WNr)","X40CrMoV5-1 (1.2344)"],["Japan (JIS)","SKD61"],["UK (BS)","BH13"]]
  },
  m2: {
    g: "Steel — Tool Steel",
    t: "AISI M2 High-Speed Steel", u: "2200 MPa", y: "1900 MPa", e: "1–2%", h: "62–66 HRC", m: "207 GPa",
    c: [["Fe","Bal."],["C","0.78–1.05"],["W","5.50–6.75"],["Mo","4.50–5.50"],["Cr","3.75–4.50"],["V","1.75–2.20"]],
    a: "Drill bits, end mills, broaches, cutting tools",
    eq: [["USA (AISI / UNS)","M2, T11302"],["EU (EN / WNr)","HS6-5-2 (1.3343)"],["Japan (JIS)","SKH51"],["UK (BS)","BM2"]]
  },

  // =========================================================================
  // STAINLESS STEEL — AUSTENITIC (ASTM A240/A240M – 05a)
  // =========================================================================
  ss201: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "AISI 201 (S20100)", u: "515–655 MPa", y: "260–310 MPa", e: "40%", h: "217 HB / 95 HRB", m: "197 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Mn","5.5–7.5"],["Ni","3.5–5.5"],["C","≤0.15"],["N","≤0.25"]],
    a: "Cookware, sinks, trim, hose clamps",
    eq: [["USA (ASTM / UNS)","A240 201, S20100"],["EU (EN / WNr)","1.4372"],["Japan (JIS)","SUS201"]]
  },
  ss304: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "AISI 304 (S30400)", u: "515 MPa", y: "205 MPa", e: "40%", h: "201 HB / 92 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","18.0–20.0"],["Ni","8.0–10.5"],["Mn","≤2.0"],["Si","≤0.75"],["C","≤0.08"]],
    a: "Food processing, tanks, piping, general fabrication",
    eq: [["USA (ASTM / UNS)","A240 304, S30400"],["EU (EN / WNr)","X5CrNi18-10 (1.4301)"],["Japan (JIS)","SUS304"],["UK (BS)","304S31"],["India (IS)","04Cr18Ni10"]]
  },
  x2crni189: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "AISI 304L (S30403)", u: "485 MPa", y: "170 MPa", e: "40%", h: "201 HB / 92 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","18.0–20.0"],["Ni","8.0–12.0"],["Mn","≤2.0"],["C","≤0.03"]],
    a: "Welded chemical tanks, heat exchangers, brewing",
    eq: [["USA (ASTM / UNS)","A240 304L, S30403"],["EU (EN / WNr)","X2CrNi18-9 (1.4307)"],["Japan (JIS)","SUS304L"],["India (IS)","02Cr18Ni11"]]
  },
  ss316: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "AISI 316 (S31600)", u: "515 MPa", y: "205 MPa", e: "40%", h: "217 HB / 95 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","10.0–14.0"],["Mo","2.0–3.0"],["Mn","≤2.0"],["C","≤0.08"]],
    a: "Marine hardware, chemical piping, pharmaceutical",
    eq: [["USA (ASTM / UNS)","A240 316, S31600"],["EU (EN / WNr)","X5CrNiMo17-12-2 (1.4401)"],["Japan (JIS)","SUS316"],["India (IS)","04Cr17Ni12Mo2"]]
  },
  x2crnimo17122: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "AISI 316L (S31603)", u: "485 MPa", y: "170 MPa", e: "40%", h: "217 HB / 95 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","10.0–14.0"],["Mo","2.0–3.0"],["C","≤0.03"]],
    a: "Welded marine, offshore, medical implants, chemical",
    eq: [["USA (ASTM / UNS)","A240 316L, S31603"],["EU (EN / WNr)","X2CrNiMo17-12-2 (1.4404)"],["Japan (JIS)","SUS316L"],["India (IS)","02Cr17Ni12Mo2"]]
  },
  ss321: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "AISI 321 (S32100)", u: "515 MPa", y: "205 MPa", e: "40%", h: "217 HB / 95 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","17.0–19.0"],["Ni","9.0–12.0"],["C","≤0.08"],["Ti","5×(C+N) min"]],
    a: "High-temp exhausts, thermal oxidizers, bellows",
    eq: [["USA (ASTM / UNS)","A240 321, S32100"],["EU (EN / WNr)","X6CrNiTi18-10 (1.4541)"],["Japan (JIS)","SUS321"]]
  },
  ss310s: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "AISI 310S (S31008)", u: "515 MPa", y: "205 MPa", e: "40%", h: "217 HB / 95 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["Cr","24.0–26.0"],["Ni","19.0–22.0"],["C","≤0.08"],["Si","≤1.50"],["Mn","≤2.00"]],
    a: "Furnace parts, kilns, heat-treating baskets",
    eq: [["USA (ASTM / UNS)","A240 310S, S31008"],["EU (EN / WNr)","X8CrNi25-21 (1.4845)"],["Japan (JIS)","SUS310S"]]
  },
  n08904: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "Alloy 904L (N08904)", u: "490 MPa", y: "220 MPa", e: "35%", h: "90 HRB", m: "195 GPa",
    c: [["Fe","Bal."],["Cr","19.0–23.0"],["Ni","23.0–28.0"],["Mo","4.0–5.0"],["Cu","1.0–2.0"],["C","≤0.020"]],
    a: "Sulfuric acid handling, seawater cooling, scrubbers",
    eq: [["USA (ASTM / UNS)","A240 904L, N08904"],["EU (EN / WNr)","X1NiCrMoCu25-20-5 (1.4539)"]]
  },
  s38100: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "XM-15 (S38100)", u: "515 MPa", y: "205 MPa", e: "40%", h: "217 HB / 95 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["C","≤0.08"],["Mn","≤2.00"],["P","≤0.030"],["S","≤0.030"],["Si","1.50–2.50"],["Cr","17.0–19.0"],["Ni","17.5–18.5"]],
    a: "High-silicon corrosion-resistant pressure vessels",
    eq: [["USA (ASTM / UNS)","A240 XM-15, S38100"]]
  },
  s38815: {
    g: "Stainless Steel — Austenitic (A240)",
    t: "ASTM A240 S38815", u: "540 MPa", y: "255 MPa", e: "30%", h: "—", m: "193 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤2.00"],["P","≤0.040"],["S","≤0.020"],["Si","5.5–6.5"],["Cr","13.0–15.0"],["Ni","13.0–17.0"],["Mo","0.75–1.50"],["Cu","0.75–1.50"],["Al","≤0.30"]],
    a: "Sulfuric acid & high-temp oxidizing service",
    eq: [["USA (ASTM / UNS)","A240 S38815"]]
  },

  // =========================================================================
  // STAINLESS STEEL — DUPLEX (AUSTENITIC-FERRITIC, ASTM A240/A240M – 05a)
  // =========================================================================
  s31200: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex S31200", u: "690 MPa", y: "450 MPa", e: "25%", h: "293 HB / 31 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤2.00"],["P","≤0.045"],["S","≤0.030"],["Si","≤1.00"],["Cr","24.0–26.0"],["Ni","5.5–6.5"],["Mo","1.20–2.00"],["N","0.14–0.20"]],
    a: "Chemical vessels, chloride-bearing environments",
    eq: [["USA (ASTM / UNS)","A240 S31200"],["Trade","44LN"]]
  },
  s31260: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex S31260", u: "690 MPa", y: "485 MPa", e: "20%", h: "290 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.03"],["Mn","≤1.00"],["P","≤0.030"],["S","≤0.030"],["Si","≤0.75"],["Cr","24.0–26.0"],["Ni","5.5–7.5"],["Mo","2.5–3.5"],["N","0.10–0.30"],["Cu","0.20–0.80"],["W","0.10–0.50"]],
    a: "Sour gas, seawater exchangers, pulp & paper",
    eq: [["USA (ASTM / UNS)","A240 S31260"],["Trade","DP3"]]
  },
  s31803: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex S31803 (2205)", u: "620 MPa", y: "450 MPa", e: "25%", h: "293 HB / 31 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤2.00"],["P","≤0.030"],["S","≤0.020"],["Si","≤1.00"],["Cr","21.0–23.0"],["Ni","4.5–6.5"],["Mo","2.5–3.5"],["N","0.08–0.20"]],
    a: "Oil & gas piping, pressure vessels, offshore",
    eq: [["USA (ASTM / UNS)","A240 S31803"],["EU (EN / WNr)","1.4462 (X2CrNiMoN22-5-3)"],["Japan (JIS)","SUS329J3L"]]
  },
  s32001: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Lean Duplex S32001", u: "620 MPa", y: "450 MPa", e: "25%", h: "25 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","4.0–6.0"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","19.5–21.5"],["Ni","1.00–3.00"],["Mo","≤0.60"],["N","0.05–0.17"],["Cu","≤1.00"]],
    a: "Storage tanks, architectural & structural panels",
    eq: [["USA (ASTM / UNS)","A240 S32001"],["EU (EN / WNr)","1.4482"]]
  },
  s32003: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Lean Duplex S32003", u: "620 MPa", y: "450 MPa", e: "25%", h: "293 HB / 31 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤2.00"],["P","≤0.030"],["S","≤0.020"],["Si","≤1.00"],["Cr","19.5–22.5"],["Ni","3.0–4.0"],["Mo","1.50–2.00"],["N","0.14–0.20"]],
    a: "Water treatment, storage tanks, piping",
    eq: [["USA (ASTM / UNS)","A240 S32003"]]
  },
  s32101: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Lean Duplex S32101 (LDX 2101)", u: "650–700 MPa", y: "450–530 MPa", e: "30%", h: "290 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.040"],["Mn","4.0–6.0"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","21.0–22.0"],["Ni","1.35–1.70"],["Mo","0.10–0.80"],["N","0.20–0.25"],["Cu","0.10–0.80"]],
    a: "Water heaters, bridges, storage tanks",
    eq: [["USA (ASTM / UNS)","A240 S32101"],["EU (EN / WNr)","1.4162 (X2CrMnNiN21-5-1)"]]
  },
  ss2205: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex 2205 (S32205)", u: "655 MPa", y: "450 MPa", e: "25%", h: "293 HB / 31 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤2.00"],["P","≤0.030"],["S","≤0.020"],["Si","≤1.00"],["Cr","22.0–23.0"],["Ni","4.5–6.5"],["Mo","3.0–3.5"],["N","0.14–0.20"]],
    a: "Offshore oil & gas, desalination, chemical vessels",
    eq: [["USA (ASTM / UNS)","A240 2205, S32205"],["EU (EN / WNr)","1.4462"],["Japan (JIS)","SUS329J3L"]]
  },
  s32304: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex 2304 (S32304)", u: "600 MPa", y: "400 MPa", e: "25%", h: "290 HB / 32 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤2.50"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","21.5–24.5"],["Ni","3.0–5.5"],["Mo","0.05–0.60"],["N","0.05–0.20"],["Cu","0.05–0.60"]],
    a: "Piping, tanks, bridges, heat exchangers",
    eq: [["USA (ASTM / UNS)","A240 2304, S32304"],["EU (EN / WNr)","1.4362 (X2CrNiN23-4)"]]
  },
  s32506: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex S32506", u: "620 MPa", y: "450 MPa", e: "18%", h: "302 HB / 32 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.015"],["Si","≤0.90"],["Cr","24.0–26.0"],["Ni","5.5–7.2"],["Mo","3.0–3.5"],["N","0.08–0.20"],["W","0.05–0.30"]],
    a: "Chemical & petrochemical pressure vessels",
    eq: [["USA (ASTM / UNS)","A240 S32506"]]
  },
  s32520: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Super Duplex S32520", u: "770 MPa", y: "550 MPa", e: "25%", h: "310 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤1.50"],["P","≤0.035"],["S","≤0.020"],["Si","≤0.80"],["Cr","24.0–26.0"],["Ni","5.5–8.0"],["Mo","3.0–4.0"],["N","0.20–0.35"],["Cu","0.50–2.00"]],
    a: "Severe marine & acid environments",
    eq: [["USA (ASTM / UNS)","A240 S32520"],["EU (EN / WNr)","1.4507"]]
  },
  f255: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Super Duplex 255 (S32550)", u: "760 MPa", y: "550 MPa", e: "15%", h: "302 HB / 32 HRC", m: "205 GPa",
    c: [["Fe","Bal."],["C","≤0.04"],["Mn","≤1.50"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","24.0–27.0"],["Ni","4.5–6.5"],["Mo","2.9–3.9"],["N","0.10–0.25"],["Cu","1.50–2.50"]],
    a: "Seawater pumps, marine shafts, chemical valves",
    eq: [["USA (ASTM / UNS)","A240 255, S32550"],["EU (EN / WNr)","1.4507"]]
  },
  s32750: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Super Duplex 2507 (S32750)", u: "795 MPa", y: "550 MPa", e: "15%", h: "310 HB / 32 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤1.20"],["P","≤0.035"],["S","≤0.020"],["Si","≤0.80"],["Cr","24.0–26.0"],["Ni","6.0–8.0"],["Mo","3.0–5.0"],["N","0.24–0.32"],["Cu","≤0.50"]],
    a: "Subsea, desalination, heat exchangers, offshore",
    eq: [["USA (ASTM / UNS)","A240 2507, S32750"],["EU (EN / WNr)","1.4410 (X2CrNiMoN25-7-4)"]]
  },
  s32760: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Super Duplex S32760 (Zeron 100)", u: "750 MPa", y: "550 MPa", e: "25%", h: "270 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤1.00"],["P","≤0.030"],["S","≤0.010"],["Si","≤1.00"],["Cr","24.0–26.0"],["Ni","6.0–8.0"],["Mo","3.0–4.0"],["N","0.20–0.30"],["Cu","0.50–1.00"],["W","0.50–1.00"]],
    a: "Seawater cooling, oilfield, FGD systems",
    eq: [["USA (ASTM / UNS)","A240 S32760"],["EU (EN / WNr)","1.4501 (X2CrNiMoCuWN25-7-4)"]]
  },
  s32900: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex 329 (S32900)", u: "620 MPa", y: "485 MPa", e: "15%", h: "269 HB / 28 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.08"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.030"],["Si","≤0.75"],["Cr","23.0–28.0"],["Ni","2.0–5.0"],["Mo","1.00–2.00"]],
    a: "Heat exchangers, marine & chemical processing",
    eq: [["USA (ASTM / UNS)","A240 329, S32900"],["EU (EN / WNr)","1.4460"],["Japan (JIS)","SUS329J1"]]
  },
  s32906: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Super Duplex S32906", u: "750–800 MPa", y: "550–650 MPa", e: "25%", h: "310 HB / 32 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","0.80–1.50"],["P","≤0.030"],["S","≤0.030"],["Si","≤0.50"],["Cr","28.0–30.0"],["Ni","5.8–7.5"],["Mo","1.50–2.60"],["N","0.30–0.40"],["Cu","≤0.80"]],
    a: "Urea plants, nitric acid & seawater service",
    eq: [["USA (ASTM / UNS)","A240 S32906"]]
  },
  s32950: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Duplex S32950 (7-Mo Plus)", u: "690 MPa", y: "485 MPa", e: "15%", h: "293 HB / 32 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤2.00"],["P","≤0.035"],["S","≤0.010"],["Si","≤0.60"],["Cr","26.0–29.0"],["Ni","3.5–5.2"],["Mo","1.00–2.50"],["N","0.15–0.35"]],
    a: "Heat exchangers, desalination, chemical tanks",
    eq: [["USA (ASTM / UNS)","A240 S32950"]]
  },
  s39274: {
    g: "Stainless Steel — Duplex (A240)",
    t: "Super Duplex S39274", u: "800 MPa", y: "550 MPa", e: "15%", h: "310 HB / 32 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤1.00"],["P","≤0.030"],["S","≤0.020"],["Si","≤0.80"],["Cr","24.0–26.0"],["Ni","6.0–8.0"],["Mo","2.5–3.5"],["N","0.24–0.32"],["Cu","0.20–0.80"],["W","1.50–2.50"]],
    a: "High-strength seawater & offshore lines",
    eq: [["USA (ASTM / UNS)","A240 S39274"]]
  },

  // =========================================================================
  // STAINLESS STEEL — FERRITIC & MARTENSITIC (ASTM A240/A240M – 05a)
  // =========================================================================
  s32803: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "Ferritic S32803", u: "600 MPa", y: "500 MPa", e: "16%", h: "241 HB / 100 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.015"],["Mn","≤0.50"],["P","≤0.020"],["S","≤0.0035"],["Si","≤0.55"],["Cr","28.0–29.0"],["Ni","3.0–4.0"],["Mo","1.80–2.50"],["N","≤0.020"],["Cb","0.15–0.50"]],
    a: "High-chromium seawater condensers",
    eq: [["USA (ASTM / UNS)","A240 S32803"]]
  },
  ss405: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "AISI 405 (S40500)", u: "415 MPa", y: "170 MPa", e: "20%", h: "179 HB / 88 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.08"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","11.5–14.5"],["Ni","≤0.60"],["Al","0.10–0.30"]],
    a: "Steam nozzles, annealing boxes, partitions",
    eq: [["USA (ASTM / UNS)","A240 405, S40500"],["EU (EN / WNr)","1.4002"],["Japan (JIS)","SUS405"]]
  },
  s40910: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "Type 409 (S40910)", u: "380 MPa", y: "170 MPa", e: "20%", h: "179 HB / 88 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.020"],["Si","≤1.00"],["Cr","10.5–11.7"],["Ni","≤0.50"],["N","≤0.030"],["Cb","≤0.17"]],
    a: "Automotive exhaust systems, heat exchangers",
    eq: [["USA (ASTM / UNS)","A240 409, S40910"],["EU (EN / WNr)","1.4512"],["Japan (JIS)","SUH409"]]
  },
  ss410: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "AISI 410 (S41000)", u: "450 MPa", y: "205 MPa", e: "20%", h: "217 HB / 96 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","0.08–0.15"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","11.5–13.5"],["Ni","≤0.75"]],
    a: "Valves, pump shafts, turbine blades, cutlery",
    eq: [["USA (ASTM / UNS)","A240 410, S41000"],["EU (EN / WNr)","1.4006 (X12Cr13)"],["Japan (JIS)","SUS410"]]
  },
  s41008: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "Type 410S (S41008)", u: "415 MPa", y: "205 MPa", e: "22%", h: "183 HB / 89 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.08"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","11.5–13.5"],["Ni","≤0.60"]],
    a: "Refinery tower trays, heat-resistant liners",
    eq: [["USA (ASTM / UNS)","A240 410S, S41008"],["EU (EN / WNr)","1.4000"],["Japan (JIS)","SUS410S"]]
  },
  s41500: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "Martensitic S41500 (CA-6NM)", u: "795 MPa", y: "620 MPa", e: "15%", h: "302 HB / 32 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.05"],["Mn","0.50–1.00"],["P","≤0.030"],["S","≤0.030"],["Si","≤0.60"],["Cr","11.5–14.0"],["Ni","3.5–5.5"],["Mo","0.50–1.00"]],
    a: "Hydro turbines, compressors, high-pressure valves",
    eq: [["USA (ASTM / UNS)","A240 S41500, F6NM"],["EU (EN / WNr)","1.4313 (X3CrNiMo13-4)"]]
  },
  ss430: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "AISI 430 (S43000)", u: "450 MPa", y: "205 MPa", e: "22%", h: "183 HB / 89 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.12"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","16.0–18.0"],["Ni","≤0.75"]],
    a: "Appliance panels, automotive trim, flue liners",
    eq: [["USA (ASTM / UNS)","A240 430, S43000"],["EU (EN / WNr)","1.4016 (X6Cr17)"],["Japan (JIS)","SUS430"]]
  },
  s43035: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "Type 439 (S43035)", u: "415 MPa", y: "205 MPa", e: "22%", h: "183 HB / 89 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.030"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","17.0–19.0"],["Ni","≤0.50"],["N","≤0.030"],["Al","≤0.15"]],
    a: "Heat exchangers, exhaust manifolds, sugar equipment",
    eq: [["USA (ASTM / UNS)","A240 439, S43035"],["EU (EN / WNr)","1.4510"]]
  },
  s44400: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "Type 444 (S44400)", u: "415 MPa", y: "275 MPa", e: "20%", h: "217 HB / 96 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.025"],["Mn","≤1.00"],["P","≤0.040"],["S","≤0.030"],["Si","≤1.00"],["Cr","17.5–19.5"],["Ni","≤1.00"],["Mo","1.75–2.50"],["N","≤0.035"]],
    a: "Solar collectors, water tanks, food processing",
    eq: [["USA (ASTM / UNS)","A240 444, S44400"],["EU (EN / WNr)","1.4521"]]
  },
  s44627: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "XM-27 (S44627)", u: "450 MPa", y: "275 MPa", e: "22%", h: "187 HB / 90 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.010"],["Mn","≤0.40"],["P","≤0.020"],["S","≤0.020"],["Si","≤0.40"],["Cr","25.0–27.5"],["Ni","≤0.50"],["Mo","0.75–1.50"],["N","≤0.015"],["Cu","≤0.20"],["Cb","0.05–0.20"]],
    a: "Severe caustic & chloride-SCC resistance",
    eq: [["USA (ASTM / UNS)","A240 XM-27, S44627"]]
  },
  s44700: {
    g: "Stainless Steel — Ferritic/Martensitic (A240)",
    t: "Ferritic S44700 (AL 29-4)", u: "550 MPa", y: "415 MPa", e: "20%", h: "223 HB / 20 HRC", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.010"],["Mn","≤0.30"],["P","≤0.025"],["S","≤0.020"],["Si","≤0.20"],["Cr","28.0–30.0"],["Ni","≤0.15"],["Mo","3.5–4.2"],["N","≤0.020"],["Cu","≤0.15"]],
    a: "Seawater condensers, flue gas venting",
    eq: [["USA (ASTM / UNS)","A240 S44700"]]
  },

  // =========================================================================
  // ALUMINUM ALLOYS — 1xxx, 2xxx, 3xxx, 4xxx, 5xxx, 6xxx, 7xxx SERIES
  // =========================================================================
  al1100: {
    g: "Aluminum — 1xxx Series",
    t: "Aluminum 1100 (O / H14)", u: "90–125 MPa", y: "35–115 MPa", e: "9–35%", h: "23–32 HB", m: "69 GPa",
    c: [["Al","≥99.0"],["Si+Fe","≤0.95"],["Cu","0.05–0.20"]],
    a: "Chemical equipment, ductwork, food containers, foil",
    eq: [["USA (AA / UNS)","1100, A91100"],["EU (EN AW)","EN AW-1100"],["Japan (JIS)","A1100"]]
  },
  al2014: {
    g: "Aluminum — 2xxx Series",
    t: "Aluminum 2014 (T6)", u: "483 MPa", y: "414 MPa", e: "13%", h: "135 HB", m: "73 GPa",
    c: [["Al","Bal."],["Cu","3.9–5.0"],["Si","0.5–1.2"],["Mn","0.4–1.2"],["Mg","0.2–0.8"]],
    a: "Aerospace structural components, forgings",
    eq: [["USA (AA / UNS)","2014, A92014"],["EU (EN AW)","EN AW-2014 (AlCu4SiMg)"],["Japan (JIS)","A2014"]]
  },
  al2024: {
    g: "Aluminum — 2xxx Series",
    t: "Aluminum 2024 (T3)", u: "469 MPa", y: "324 MPa", e: "19%", h: "120 HB", m: "73 GPa",
    c: [["Al","Bal."],["Cu","3.8–4.9"],["Mg","1.2–1.8"],["Mn","0.3–0.9"]],
    a: "Aircraft wings, fuselages, fasteners",
    eq: [["USA (AA / UNS)","2024, A92024"],["EU (EN AW)","EN AW-2024 (AlCu4Mg1)"],["Japan (JIS)","A2024"]]
  },
  al3003: {
    g: "Aluminum — 3xxx Series",
    t: "Aluminum 3003 (H14)", u: "150 MPa", y: "145 MPa", e: "8–16%", h: "40 HB", m: "69 GPa",
    c: [["Al","Bal."],["Mn","1.0–1.5"],["Cu","0.05–0.20"],["Fe","≤0.7"],["Si","≤0.6"]],
    a: "Sheet metal work, cooking utensils, chemical tanks",
    eq: [["USA (AA / UNS)","3003, A93003"],["EU (EN AW)","EN AW-3003 (AlMn1Cu)"],["Japan (JIS)","A3003"]]
  },
  al4032: {
    g: "Aluminum — 4xxx Series",
    t: "Aluminum 4032 (T6)", u: "380 MPa", y: "315 MPa", e: "9%", h: "120 HB", m: "79 GPa",
    c: [["Al","Bal."],["Si","11.0–13.5"],["Cu","0.5–1.3"],["Mg","0.8–1.3"],["Ni","0.5–1.3"]],
    a: "Forged pistons, low-thermal-expansion engine parts",
    eq: [["USA (AA / UNS)","4032, A94032"],["EU (EN AW)","EN AW-4032"],["Japan (JIS)","A4032"]]
  },
  al5052: {
    g: "Aluminum — 5xxx Series",
    t: "Aluminum 5052 (H32)", u: "228 MPa", y: "193 MPa", e: "12%", h: "60 HB", m: "70 GPa",
    c: [["Al","Bal."],["Mg","2.2–2.8"],["Cr","0.15–0.35"]],
    a: "Marine sheet, fuel tanks, enclosures",
    eq: [["USA (AA / UNS)","5052, A95052"],["EU (EN AW)","EN AW-5052 (AlMg2.5)"],["Japan (JIS)","A5052"]]
  },
  al5083: {
    g: "Aluminum — 5xxx Series",
    t: "Aluminum 5083 (H116)", u: "317 MPa", y: "228 MPa", e: "16%", h: "87 HB", m: "71 GPa",
    c: [["Al","Bal."],["Mg","4.0–4.9"],["Mn","0.4–1.0"],["Cr","0.05–0.25"]],
    a: "Ship hulls, cryogenic vessels, railcars",
    eq: [["USA (AA / UNS)","5083, A95083"],["EU (EN AW)","EN AW-5083 (AlMg4.5Mn0.7)"],["Japan (JIS)","A5083"]]
  },
  al6061: {
    g: "Aluminum — 6xxx Series",
    t: "Aluminum 6061 (T6)", u: "310 MPa", y: "276 MPa", e: "12–17%", h: "95 HB", m: "69 GPa",
    c: [["Al","Bal."],["Mg","0.8–1.2"],["Si","0.4–0.8"],["Cu","0.15–0.4"],["Cr","0.04–0.35"]],
    a: "Structural frames, bicycle frames, CNC parts",
    eq: [["USA (AA / UNS)","6061, A96061"],["EU (EN AW)","EN AW-6061 (AlMg1SiCu)"],["Japan (JIS)","A6061"],["India (IS)","H20 / 65032"]]
  },
  al6082: {
    g: "Aluminum — 6xxx Series",
    t: "Aluminum 6082 (T6)", u: "310–340 MPa", y: "260–290 MPa", e: "10%", h: "95 HB", m: "70 GPa",
    c: [["Al","Bal."],["Si","0.7–1.3"],["Mg","0.6–1.2"],["Mn","0.4–1.0"]],
    a: "Heavy trusses, bridges, cranes, transport",
    eq: [["EU (EN AW)","EN AW-6082 (AlSi1MgMn)"],["UK (BS)","HE30"],["Japan (JIS)","A6082"]]
  },
  al7075: {
    g: "Aluminum — 7xxx Series",
    t: "Aluminum 7075 (T6)", u: "572 MPa", y: "503 MPa", e: "11%", h: "150 HB", m: "72 GPa",
    c: [["Al","Bal."],["Zn","5.1–6.1"],["Mg","2.1–2.9"],["Cu","1.2–2.0"],["Cr","0.18–0.28"]],
    a: "Aerospace fittings, high-stress shafts, molds",
    eq: [["USA (AA / UNS)","7075, A97075"],["EU (EN AW)","EN AW-7075 (AlZn5.5MgCu)"],["Japan (JIS)","A7075"]]
  },

  // =========================================================================
  // TITANIUM ALLOYS
  // =========================================================================
  ti2: {
    g: "Titanium Alloys",
    t: "Titanium CP Grade 2", u: "345 MPa", y: "275 MPa", e: "20%", h: "145–200 HB", m: "105 GPa",
    c: [["Ti","Bal."],["O","≤0.25"],["Fe","≤0.30"],["C","≤0.08"]],
    a: "Chemical exchangers, marine, medical tubing",
    eq: [["USA (ASTM / UNS)","Gr. 2, R50400"],["EU (DIN / WNr)","3.7035"],["Japan (JIS)","TP340"]]
  },
  ti5al: {
    g: "Titanium Alloys",
    t: "Ti-5Al-2.5Sn (Grade 6)", u: "790–860 MPa", y: "760–810 MPa", e: "10–15%", h: "~300 HB", m: "110 GPa",
    c: [["Ti","Bal."],["Al","4.0–6.0"],["Sn","2.0–3.0"],["Fe","≤0.50"]],
    a: "Cryogenic tanks, jet engine casings",
    eq: [["USA (ASTM / UNS)","Gr. 6, R54520"],["EU (DIN / WNr)","3.7115"]]
  },
  ti64: {
    g: "Titanium Alloys",
    t: "Ti-6Al-4V Grade 5", u: "950–1000 MPa", y: "880–910 MPa", e: "10–14%", h: "33–36 HRC", m: "114 GPa",
    c: [["Ti","Bal."],["Al","5.5–6.75"],["V","3.5–4.5"],["Fe","≤0.40"]],
    a: "Aerospace airframes, turbine blades, motorsport",
    eq: [["USA (ASTM / UNS)","Gr. 5, R56400"],["EU (DIN / WNr)","3.7165"],["Japan (JIS)","TAB6400"]]
  },
  ti23: {
    g: "Titanium Alloys",
    t: "Ti-6Al-4V ELI Grade 23", u: "860–900 MPa", y: "795–830 MPa", e: "10–15%", h: "30–34 HRC", m: "114 GPa",
    c: [["Ti","Bal."],["Al","5.5–6.5"],["V","3.5–4.5"],["O","≤0.13"]],
    a: "Surgical implants, cryogenic aerospace vessels",
    eq: [["USA (ASTM / UNS)","Gr. 23, R56401, F136"],["ISO","ISO 5832-3 ELI"]]
  },

  // =========================================================================
  // NICKEL & COPPER ALLOYS
  // =========================================================================
  in625: {
    g: "Nickel Alloys",
    t: "Inconel 625", u: "827–965 MPa", y: "414–517 MPa", e: "30–50%", h: "175–240 HB", m: "208 GPa",
    c: [["Ni","≥58"],["Cr","20–23"],["Mo","8–10"],["Nb","3.15–4.15"],["Fe","≤5"]],
    a: "Offshore, exhaust systems, chemical reactors",
    eq: [["USA (UNS)","N06625"],["EU (EN / WNr)","2.4856"],["Japan (JIS)","NCF625"]]
  },
  in718: {
    g: "Nickel Alloys",
    t: "Inconel 718", u: "1240–1375 MPa", y: "1030–1100 MPa", e: "12–20%", h: "330–370 HB", m: "200 GPa",
    c: [["Ni","50–55"],["Cr","17–21"],["Fe","Bal."],["Nb","4.75–5.5"],["Mo","2.8–3.3"]],
    a: "Gas turbines, rocket engines, aerospace fasteners",
    eq: [["USA (UNS)","N07718"],["EU (EN / WNr)","2.4668"],["Japan (JIS)","NCF718"]]
  },
  c110: {
    g: "Copper Alloys",
    t: "Pure Copper C110 (ETP)", u: "220–345 MPa", y: "69–310 MPa", e: "10–45%", h: "40–85 HRB", m: "117 GPa",
    c: [["Cu","≥99.90"],["O","≤0.04"]],
    a: "Electrical busbars, wiring, heat sinks, gaskets",
    eq: [["USA (UNS)","C11000"],["EU (EN / WNr)","Cu-ETP (2.0065)"],["Japan (JIS)","C1100"]]
  },
  c360: {
    g: "Copper Alloys",
    t: "Brass C360 (Free-Cutting)", u: "338–469 MPa", y: "124–310 MPa", e: "15–53%", h: "60–78 HRB", m: "97 GPa",
    c: [["Cu","60–63"],["Zn","Bal."],["Pb","2.5–3.7"],["Fe","≤0.35"]],
    a: "Fittings, valves, gears, screw-machine parts",
    eq: [["USA (UNS)","C36000"],["EU (EN / WNr)","CuZn36Pb3 (CW603N)"],["Japan (JIS)","C3604"]]
  }
};

// =========================================================================
// AUTO-UPGRADE MATERIAL PROPERTIES UI (NO index.html EDIT NEEDED)
// Includes: Grouped Dropdowns, Alternate Designations Button, Comparison
// Mode with Graphs, and Material Acceptance %
// =========================================================================
(function () {
  let currentStressUnit = "MPa";
  let currentMatKey = "";
  let compareEnabled = false;

  function parseAvg(str) {
    if (!str || str === "—") return 0;
    const cleaned = String(str).replace(/[≤≥~<>\s]/g, "").replace(/,/g, "");
    const m = cleaned.match(/([\d.]+)(?:[–-]([\d.]+))?/);
    if (!m) return 0;
    const v1 = parseFloat(m[1]);
    const v2 = m[2] ? parseFloat(m[2]) : v1;
    return (v1 + v2) / 2;
  }

  function convertStress(str, toUnit) {
    if (!str || str === "—" || toUnit === "MPa") return str;
    if (str.includes("GPa")) {
      return str.replace(/[\d.]+/g, (n) => (parseFloat(n) * 145.038).toFixed(0)).replace("GPa", "ksi");
    }
    if (str.includes("MPa")) {
      return str.replace(/[\d.]+/g, (n) => (parseFloat(n) * 0.145038).toFixed(1)).replace("MPa", "ksi");
    }
    return str;
  }

  function convertHardness(str, target) {
    if (!str || str === "—") return "—";
    const match = str.match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(HB|HRB|HRC)/i);
    if (!match) return str;
    const v1 = parseFloat(match[1]);
    const v2 = match[2] ? parseFloat(match[2]) : null;
    const src = match[3].toUpperCase();
    if (src === target) return str;

    function toHB(val, from) {
      if (from === "HB") return val;
      if (from === "HRB") return 0.015 * val * val + 0.55 * val + 25;
      if (from === "HRC") return val < 20 ? 226 : Math.round(6.6 * val + 72);
      return val;
    }
    function fromHB(hb, to) {
      if (to === "HB") return Math.round(hb) + " HB";
      if (to === "HRB") return hb > 240 ? ">100 HRB (use HRC)" : Math.round(Math.min(100, Math.max(40, (hb - 45) / 1.9 + 18))) + " HRB";
      if (to === "HRC") return hb < 226 ? "<20 HRC (use HRB)" : Math.round((hb - 72) / 6.6) + " HRC";
      return Math.round(hb) + " HB";
    }
    const hb1 = toHB(v1, src);
    if (v2 !== null) {
      const out1 = fromHB(hb1, target).replace(" " + target, "");
      const out2 = fromHB(toHB(v2, src), target);
      return (out1.includes("use ") || out2.includes("use ")) ? out2 : out1 + "–" + out2;
    }
    return fromHB(hb1, target);
  }

  function populateGroupedSelect(sel, includeBlank) {
    if (!sel) return;
    const groups = {};
    Object.keys(M).forEach((k) => {
      const grp = M[k].g || "Other Materials";
      if (!groups[grp]) groups[grp] = [];
      groups[grp].push(k);
    });
    sel.innerHTML = includeBlank ? '<option value="">-- Choose a Material --</option>' : "";
    Object.keys(groups).forEach((grp) => {
      const og = document.createElement("optgroup");
      og.label = grp;
      groups[grp].forEach((k) => {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = M[k].t;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });
  }

  window.switchPropTab = function (tab) {
    ["chem", "mech", "other", "alt"].forEach((t) => {
      const panel = document.getElementById("panel_" + t);
      const btn = document.getElementById("tabBtn_" + t);
      if (panel) panel.style.display = t === tab ? "block" : "none";
      if (btn) btn.classList.toggle("active", t === tab);
    });
  };

  window.setStressUnit = function (unit) {
    currentStressUnit = unit;
    document.getElementById("btnMPa").classList.toggle("active", unit === "MPa");
    document.getElementById("btnKsi").classList.toggle("active", unit === "ksi");
    window.updateMechTable();
  };

  window.updateMechTable = function () {
    if (!currentMatKey || !M[currentMatKey]) return;
    const d = M[currentMatKey];
    const scale = document.getElementById("hardScale").value;
    document.getElementById("mBody").innerHTML = `
      <tr><th>Ultimate Tensile Strength</th><td>${convertStress(d.u, currentStressUnit)}</td></tr>
      <tr><th>Yield Strength</th><td>${convertStress(d.y, currentStressUnit)}</td></tr>
      <tr><th>Elongation</th><td>${d.e}</td></tr>
      <tr><th>Hardness (${scale})</th><td>${convertHardness(d.h, scale)}</td></tr>
      <tr><th>Elastic Modulus</th><td>${convertStress(d.m, currentStressUnit)}</td></tr>
    `;
  };

  window.toggleCompareMode = function () {
    compareEnabled = !compareEnabled;
    const box = document.getElementById("compareBox");
    const btn = document.getElementById("enableCompBtn");
    box.style.display = compareEnabled ? "block" : "none";
    btn.textContent = compareEnabled ? "Disable Comparison" : "Enable Comparison";
    btn.classList.toggle("active", compareEnabled);
    if (compareEnabled) window.renderComparison();
  };

  window.renderComparison = function () {
    const k1 = document.getElementById("propMatSel").value;
    const k2 = document.getElementById("compMatSel").value;
    const out = document.getElementById("compResults");
    if (!k1 || !k2 || !M[k1] || !M[k2]) {
      out.innerHTML = '<p style="color:#64748b;margin:0">Select a second material grade above to generate the comparison graphs and acceptance %.</p>';
      return;
    }

    const m1 = M[k1], m2 = M[k2];
    const u1 = parseAvg(m1.u), u2 = parseAvg(m2.u);
    const y1 = parseAvg(m1.y), y2 = parseAvg(m2.y);
    const e1 = parseAvg(m1.e), e2 = parseAvg(m2.e);

    const simU = Math.max(u1, u2) ? (Math.min(u1, u2) / Math.max(u1, u2)) * 100 : 100;
    const simY = Math.max(y1, y2) ? (Math.min(y1, y2) / Math.max(y1, y2)) * 100 : 100;
    const simE = Math.max(e1, e2) ? (Math.min(e1, e2) / Math.max(e1, e2)) * 100 : 100;

    // Chemical composition overlap & similarity
    const cMap1 = {}, cMap2 = {};
    m1.c.forEach((p) => { if (p[0] !== "Fe" && p[0] !== "Al" && p[0] !== "Ti" && p[0] !== "Cu" && p[0] !== "Ni") cMap1[p[0]] = parseAvg(p[1]); });
    m2.c.forEach((p) => { if (p[0] !== "Fe" && p[0] !== "Al" && p[0] !== "Ti" && p[0] !== "Cu" && p[0] !== "Ni") cMap2[p[0]] = parseAvg(p[1]); });
    const allEls = Array.from(new Set([...Object.keys(cMap1), ...Object.keys(cMap2)]));

    let chemSimSum = 0;
    const chemBars = allEls.map((el) => {
      const v1 = cMap1[el] || 0;
      const v2 = cMap2[el] || 0;
      const maxV = Math.max(v1, v2, 0.01);
      chemSimSum += (Math.min(v1, v2) / maxV) * 100;
      return `
        <div style="margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;font-size:.8rem;font-weight:600">
            <span>${el}</span><span>${v1.toFixed(2)}% vs ${v2.toFixed(2)}%</span>
          </div>
          <div style="display:flex;gap:4px;margin-top:2px">
            <div style="flex:1;background:#e2e8f0;height:8px;border-radius:4px;overflow:hidden"><div style="width:${(v1 / maxV) * 100}%;background:#1d4ed8;height:100%"></div></div>
            <div style="flex:1;background:#e2e8f0;height:8px;border-radius:4px;overflow:hidden"><div style="width:${(v2 / maxV) * 100}%;background:#f59e0b;height:100%"></div></div>
          </div>
        </div>
      `;
    }).join("");

    const chemScore = allEls.length ? chemSimSum / allEls.length : 100;
    const mechScore = (simU + simY + simE) / 3;
    const acceptance = Math.round(mechScore * 0.55 + chemScore * 0.45);
    const badgeColor = acceptance >= 80 ? "#15803d" : acceptance >= 60 ? "#b45309" : "#b91c1c";

    function barRow(label, v1, v2, unit) {
      const maxV = Math.max(v1, v2, 1);
      return `
        <div style="margin-bottom:10px">
          <div style="display:flex;justify-content:space-between;font-size:.82rem;font-weight:600">
            <span>${label}</span><span>${v1} ${unit} vs ${v2} ${unit}</span>
          </div>
          <div style="background:#e2e8f0;height:10px;border-radius:4px;overflow:hidden;margin-top:3px"><div style="width:${(v1 / maxV) * 100}%;background:#1d4ed8;height:100%"></div></div>
          <div style="background:#e2e8f0;height:10px;border-radius:4px;overflow:hidden;margin-top:3px"><div style="width:${(v2 / maxV) * 100}%;background:#f59e0b;height:100%"></div></div>
        </div>
      `;
    }

    out.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin-bottom:12px">
        <div>
          <span style="font-size:.8rem;color:#475569;display:block">Material Acceptance / Compatibility Score</span>
          <strong style="font-size:1.5rem;color:${badgeColor}">${acceptance}%</strong>
        </div>
        <div style="font-size:.82rem">
          <span style="display:inline-block;width:10px;height:10px;background:#1d4ed8;border-radius:2px;margin-right:4px"></span><strong>${m1.t}</strong><br>
          <span style="display:inline-block;width:10px;height:10px;background:#f59e0b;border-radius:2px;margin-right:4px"></span><strong>${m2.t}</strong>
        </div>
      </div>
      <div class="p-grid">
        <div class="p-box">
          <h3>Mechanical Properties Graph</h3>
          ${barRow("Tensile Strength", u1, u2, "MPa")}
          ${barRow("Yield Strength", y1, y2, "MPa")}
          ${barRow("Elongation", e1, e2, "%")}
        </div>
        <div class="p-box">
          <h3>Chemical Composition Graph (wt %)</h3>
          ${chemBars || "<p>No alloying elements to compare.</p>"}
        </div>
      </div>
    `;
  };

  window.renderStandaloneProps = function () {
    const key = document.getElementById("propMatSel").value;
    const card = document.getElementById("propCard");
    if (!key || !M[key]) {
      card.style.display = "none";
      return;
    }

    currentMatKey = key;
    const d = M[key];
    document.getElementById("pTitle").textContent = d.t;

    const eqBody = document.getElementById("eqBody");
    eqBody.innerHTML = (d.eq && d.eq.length)
      ? d.eq.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")
      : `<tr><td colspan="2" style="color:#64748b">No alternate designations listed.</td></tr>`;

    document.getElementById("cChips").innerHTML = d.c.map((p) => `<div class="chip"><span>${p[0]}</span><strong>${p[1]}</strong></div>`).join("");
    window.updateMechTable();

    document.getElementById("oBody").innerHTML = `
      <tr><th>Category / Group</th><td>${d.g || "—"}</td></tr>
      <tr><th>Typical Applications</th><td>${d.a}</td></tr>
      <tr><th>Reference Note</th><td>Values are typical annealed/standard minimum estimates. Verify against certified mill test reports (MTR).</td></tr>
    `;

    card.style.display = "block";
    window.switchPropTab("chem");
    if (compareEnabled) window.renderComparison();
  };

  function upgradePropsSection() {
    const propsSection = document.getElementById("props");
    if (!propsSection) return;

    propsSection.innerHTML = `
      <div class="card">
        <h1 style="margin:0 0 6px">Material Properties & Comparison</h1>
        <p>Select a material grade grouped by alloy family. View chemical, mechanical, alternate designations, or compare two materials with acceptance %.</p>

        <div style="display:flex;gap:10px;align-items:end;flex-wrap:wrap;margin-bottom:14px">
          <div class="fg" style="flex:1;min-width:260px;margin:0">
            <label for="propMatSel">Select Material Grade</label>
            <select id="propMatSel" onchange="renderStandaloneProps()"></select>
          </div>
          <button type="button" id="enableCompBtn" class="s-btn" onclick="toggleCompareMode()" style="height:36px;padding:0 16px;font-weight:700">Enable Comparison</button>
        </div>

        <div id="propCard" style="display:none">
          <div class="p-head" style="border-bottom:2px solid #cbd5e1;padding-bottom:8px;margin-bottom:12px">
            <div>
              <span style="font-size:.75rem;font-weight:700;text-transform:uppercase;color:#1d4ed8;display:block">Selected Material Grade</span>
              <h2 id="pTitle" style="margin:0;font-size:1.3rem;color:#0f172a"></h2>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <button type="button" class="s-btn active" id="tabBtn_chem" onclick="switchPropTab('chem')" style="padding:8px 14px">Chemical Properties</button>
            <button type="button" class="s-btn" id="tabBtn_mech" onclick="switchPropTab('mech')" style="padding:8px 14px">Mechanical Properties</button>
            <button type="button" class="s-btn" id="tabBtn_alt" onclick="switchPropTab('alt')" style="padding:8px 14px">Alternate Material Grades</button>
            <button type="button" class="s-btn" id="tabBtn_other" onclick="switchPropTab('other')" style="padding:8px 14px">Other Properties</button>
          </div>

          <div id="panel_chem" class="p-box">
            <h3>Chemical Composition (wt %)</h3>
            <div class="chips" id="cChips"></div>
          </div>

          <div id="panel_mech" class="p-box" style="display:none">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
              <h3 style="margin:0">Mechanical Properties</h3>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <div style="display:flex;border:1px solid #cbd5e1;border-radius:6px;overflow:hidden">
                  <button type="button" id="btnMPa" class="s-btn active" onclick="setStressUnit('MPa')" style="border:none;border-radius:0;padding:5px 12px;font-size:.82rem">MPa</button>
                  <button type="button" id="btnKsi" class="s-btn" onclick="setStressUnit('ksi')" style="border:none;border-radius:0;padding:5px 12px;font-size:.82rem">ksi</button>
                </div>
                <div style="display:flex;align-items:center;gap:6px">
                  <label for="hardScale" style="margin:0;font-size:.8rem">Hardness:</label>
                  <select id="hardScale" onchange="updateMechTable()" style="width:82px;height:32px;padding:2px 6px;font-size:.82rem">
                    <option value="HB" selected>HB</option>
                    <option value="HRB">HRB</option>
                    <option value="HRC">HRC</option>
                  </select>
                </div>
              </div>
            </div>
            <table><tbody id="mBody"></tbody></table>
          </div>

          <div id="panel_alt" class="p-box" style="display:none">
            <h3>Alternate Material Designations (Worldwide Equivalents)</h3>
            <div style="overflow-x:auto">
              <table>
                <thead><tr><th>Country / Standard</th><th>Equivalent Designation</th></tr></thead>
                <tbody id="eqBody"></tbody>
              </table>
            </div>
          </div>

          <div id="panel_other" class="p-box" style="display:none">
            <h3>Other Properties & Applications</h3>
            <table><tbody id="oBody"></tbody></table>
          </div>
        </div>

        <div id="compareBox" class="card" style="display:none;margin-top:16px;border:1.5px solid #93c5fd">
          <h2 style="margin-bottom:8px">Compare Material Grades</h2>
          <div class="fg" style="max-width:460px;margin-bottom:14px">
            <label for="compMatSel">Select Second Material to Compare</label>
            <select id="compMatSel" onchange="renderComparison()"></select>
          </div>
          <div id="compResults"></div>
        </div>
      </div>
    `;

    populateGroupedSelect(document.getElementById("propMatSel"), true);
    populateGroupedSelect(document.getElementById("compMatSel"), true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", upgradePropsSection);
  } else {
    upgradePropsSection();
  }
})();
