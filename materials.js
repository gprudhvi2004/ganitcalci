const M = {
  // === METALS: CARBON STEEL ===
  aisi1020: {
    t: "AISI 1020 Carbon Steel", u: "420 MPa", y: "350 MPa", e: "15–25%", h: "121 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.18–0.23"],["Mn","0.30–0.60"],["P","≤0.04"],["S","≤0.05"]],
    a: "Pins, bushings, shafts, light structural parts",
    eq: [["USA (AISI / SAE)","1020, G10200"],["EU (EN / WNr)","C22 (1.0402), C22E (1.1151)"],["Germany (DIN)","C22, CK22"],["Japan (JIS)","S20C"],["UK (BS)","070M20, EN3B"],["India (IS)","C20, 20C8"]]
  },
  aisi1045: {
    t: "AISI 1045 Carbon Steel", u: "565–625 MPa", y: "310–450 MPa", e: "12–16%", h: "163–207 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.43–0.50"],["Mn","0.60–0.90"],["P","≤0.04"],["S","≤0.05"]],
    a: "Axles, gears, bolts, crankshafts, shafts",
    eq: [["USA (AISI / SAE)","1045, G10450"],["EU (EN / WNr)","C45 (1.0503), C45E (1.1191)"],["Germany (DIN)","C45, CK45"],["Japan (JIS)","S45C"],["UK (BS)","080M46, EN8"],["India (IS)","C45, 45C8"]]
  },
  a36: {
    t: "ASTM A36 Mild Steel", u: "400–550 MPa", y: "250 MPa", e: "20–23%", h: "119–162 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.26"],["Mn","0.60–0.90"],["Si","≤0.40"],["P","≤0.04"],["S","≤0.05"]],
    a: "Structural beams, plates, welded frames, bridges",
    eq: [["USA (ASTM / UNS)","A36, K02600"],["EU (EN / WNr)","S235JR (1.0038), S275JR (1.0044)"],["Germany (DIN)","St37-2"],["Japan (JIS)","SS400"],["UK (BS)","40A, 43A"],["India (IS)","E250 (IS 2062)"]]
  },
  a516g70: {
    t: "ASTM A516 Grade 70", u: "485–620 MPa", y: "260 MPa", e: "17–21%", h: "137–187 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.28"],["Mn","0.85–1.20"],["Si","0.15–0.40"],["P","≤0.035"],["S","≤0.035"]],
    a: "Pressure vessels, boilers, storage tanks",
    eq: [["USA (ASTM / ASME)","A516 Gr. 70, SA516-70, K02700"],["EU (EN / WNr)","P295GH (1.0481), P355GH (1.0473)"],["Germany (DIN)","17Mn4, 19Mn6"],["Japan (JIS)","SB480, SGV480"],["UK (BS)","1501-224-490"],["India (IS)","IS 2041 R260 / R280"]]
  },

  // === METALS: LOW-ALLOY STEEL ===
  a4130: {
    t: "AISI 4130 (Chromoly)", u: "560–750 MPa", y: "435–585 MPa", e: "18–21%", h: "156–217 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.28–0.33"],["Cr","0.80–1.10"],["Mo","0.15–0.25"],["Mn","0.40–0.60"],["Si","0.15–0.35"]],
    a: "Aerospace tubing, roll cages, hydraulic fittings",
    eq: [["USA (AISI / SAE / UNS)","4130, G41300"],["EU (EN / WNr)","25CrMo4 (1.7218)"],["Germany (DIN)","25CrMo4"],["Japan (JIS)","SCM430, SCM420"],["UK (BS)","708A25, CDS110"],["India (IS)","25Cr4Mo2"]]
  },
  "42crmo4": {
    t: "AISI 4140 / 42CrMo4", u: "655–1100 MPa", y: "415–900 MPa", e: "12–25%", h: "197–311 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.38–0.43"],["Cr","0.80–1.10"],["Mo","0.15–0.25"],["Mn","0.75–1.00"],["Si","0.15–0.35"]],
    a: "Heavy-duty shafts, gears, spindles, fasteners",
    eq: [["USA (AISI / SAE / UNS)","4140, 4142, G41400"],["EU (EN / WNr)","42CrMo4 (1.7225), 42CrMoS4 (1.7227)"],["Germany (DIN)","42CrMo4, 1.7225"],["Japan (JIS)","SCM440, SCM440H"],["UK (BS)","708M40, EN19"],["France (AFNOR)","42CD4"],["India (IS)","40Cr4Mo3, 42CrMo4"]]
  },
  a242: {
    t: "ASTM A242 Weathering Steel", u: "480 MPa", y: "345 MPa", e: "18–21%", h: "~140 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.15"],["Mn","≤1.00"],["P","≤0.15"],["Cu","≥0.20"],["S","≤0.05"]],
    a: "Bridges, exposed structural steel, freight cars",
    eq: [["USA (ASTM / UNS)","A242 Type 1, K11510"],["EU (EN / WNr)","S355J2W (1.8965)"],["Germany (DIN)","WTSt 52-3"],["Japan (JIS)","SMA490"],["UK (BS)","WR50B"],["India (IS)","IS 2062 Weathering"]]
  },
  a302a: {
    t: "ASTM A302 Grade A", u: "515–655 MPa", y: "310 MPa", e: "15–19%", h: "149–197 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Mn","0.95–1.30"],["Mo","0.45–0.60"],["Si","0.15–0.40"]],
    a: "Welded boilers and pressure vessels",
    eq: [["USA (ASTM / ASME)","A302 Gr. A, SA302-A, K12021"],["EU (EN / WNr)","16Mo3 (1.5415) (closest)"],["Japan (JIS)","SBV1A"],["India (IS)","IS 2041 Mn-Mo"]]
  },
  a302c: {
    t: "ASTM A302 Grade C", u: "550–690 MPa", y: "345 MPa", e: "17–20%", h: "163–207 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]],
    a: "Nuclear and high-pressure vessel plates",
    eq: [["USA (ASTM / ASME)","A302 Gr. C, SA302-C, K12039"],["EU (EN / WNr)","20MnMoNi5-5 (1.6310) (closest)"],["Japan (JIS)","SBV2, SQV1A"]]
  },
  a514: {
    t: "ASTM A514 (T-1 Steel)", u: "760–895 MPa", y: "690 MPa", e: "16–18%", h: "235–293 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.12–0.21"],["Mn","0.70–1.00"],["Cr","0.40–0.65"],["Mo","0.15–0.25"],["B","0.0005–0.005"]],
    a: "Crane booms, mining dump beds, heavy machinery",
    eq: [["USA (ASTM)","A514 (T-1)"],["EU (EN / WNr)","S690QL (1.8928)"],["Germany (DIN)","StE 690"],["Japan (JIS)","HT780, SHY685"],["UK (BS)","Weldox 700 / S690QL"]]
  },
  a517f: {
    t: "ASTM A517 Grade F", u: "795–930 MPa", y: "690 MPa", e: "16%", h: "235–293 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.10–0.20"],["Ni","0.70–1.00"],["Cr","0.40–0.65"],["Mo","0.40–0.60"],["Cu","0.15–0.50"]],
    a: "High-strength welded pressure vessels",
    eq: [["USA (ASTM / ASME)","A517 Gr. F, SA517-F, K11576"],["EU (EN)","S690QL1 (closest)"],["Japan (JIS)","SPV685"]]
  },
  a533c1: {
    t: "ASTM A533 Class 1", u: "550–690 MPa", y: "345 MPa", e: "18%", h: "~170 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.25"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]],
    a: "Quenched & tempered pressure vessel shells",
    eq: [["USA (ASTM / ASME)","A533 Type B Cl. 1, SA533-B-1"],["EU (EN / WNr)","20MnMoNi5-5 (1.6310)"],["Japan (JIS)","SQV2A"]]
  },
  a533c2: {
    t: "ASTM A533 Class 2", u: "620–795 MPa", y: "485 MPa", e: "16%", h: "~200 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.25"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]],
    a: "High-strength pressure vessel plates",
    eq: [["USA (ASTM / ASME)","A533 Type B Cl. 2, SA533-B-2"],["EU (EN / WNr)","20MnMoNi5-5 (1.6310)"],["Japan (JIS)","SQV2B"]]
  },
  a533c3: {
    t: "ASTM A533 Class 3", u: "690–860 MPa", y: "570 MPa", e: "16%", h: "~220 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.25"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]],
    a: "Reactor vessels, thick-wall pressure plates",
    eq: [["USA (ASTM / ASME)","A533 Type B Cl. 3, SA533-B-3"],["EU (EN)","20MnMoNi5-5 (higher strength class)"]]
  },
  a572g50: {
    t: "ASTM A572 Grade 50", u: "450 MPa", y: "345 MPa", e: "18–21%", h: "~135 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.23"],["Mn","≤1.35"],["Si","≤0.40"],["P","≤0.04"],["S","≤0.05"]],
    a: "Bridges, buildings, transmission towers",
    eq: [["USA (ASTM)","A572 Gr. 50"],["EU (EN / WNr)","S355JR (1.0045), S355J2 (1.0577)"],["Germany (DIN)","St52-3"],["Japan (JIS)","SM490"],["UK (BS)","50B, 50C"],["India (IS)","E350 (IS 2062)"]]
  },
  a588: {
    t: "ASTM A588 Weathering", u: "485 MPa", y: "345 MPa", e: "18–21%", h: "~145 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.19"],["Mn","0.80–1.25"],["Cr","0.40–0.65"],["Cu","0.25–0.40"],["Ni","≤0.40"]],
    a: "Unpainted outdoor bridges and architectural structures",
    eq: [["USA (ASTM / UNS)","A588 Gr. A/B, Corten B"],["EU (EN / WNr)","S355J2W (1.8965)"],["Germany (DIN)","WTSt 52-3"],["Japan (JIS)","SMA490"],["UK (BS)","WR50C"]]
  },
  a633e: {
    t: "ASTM A633 Grade E", u: "550–690 MPa", y: "415 MPa", e: "18–23%", h: "~170 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.22"],["Mn","1.15–1.50"],["Si","0.15–0.50"],["V","0.04–0.11"],["N","0.01–0.03"]],
    a: "Low-temperature offshore and structural plates",
    eq: [["USA (ASTM)","A633 Gr. E"],["EU (EN / WNr)","S420NL (1.8912)"],["Germany (DIN)","TStE 420"],["Japan (JIS)","SM520"]]
  },
  a656g50: {
    t: "ASTM A656 Grade 50", u: "415 MPa", y: "345 MPa", e: "20%", h: "~125 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["P","≤0.025"],["S","≤0.03"]],
    a: "Truck frames, cranes, railcars",
    eq: [["USA (ASTM)","A656 Gr. 50"],["EU (EN / WNr)","S355MC (1.0976)"],["India (IS)","E350 (IS 2062)"]]
  },
  a656g60: {
    t: "ASTM A656 Grade 60", u: "485 MPa", y: "415 MPa", e: "17%", h: "~145 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["V","0.01–0.15"]],
    a: "Heavy vehicle chassis and booms",
    eq: [["USA (ASTM)","A656 Gr. 60"],["EU (EN / WNr)","S420MC (1.0980)"],["India (IS)","E410 (IS 2062)"]]
  },
  a656g70: {
    t: "ASTM A656 Grade 70", u: "550 MPa", y: "485 MPa", e: "14%", h: "~165 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["V","0.01–0.15"]],
    a: "High-strength agricultural and mobile equipment",
    eq: [["USA (ASTM)","A656 Gr. 70"],["EU (EN / WNr)","S500MC (1.0984)"],["India (IS)","E450 (IS 2062)"]]
  },
  a656g80: {
    t: "ASTM A656 Grade 80", u: "620 MPa", y: "550 MPa", e: "12%", h: "~185 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["Nb","≤0.10"]],
    a: "Lightweight structural booms and trailers",
    eq: [["USA (ASTM)","A656 Gr. 80"],["EU (EN / WNr)","S550MC (1.0986)"]]
  },
  a656g100: {
    t: "ASTM A656 Grade 100", u: "760 MPa", y: "690 MPa", e: "12%", h: "~225 HB", m: "200 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["Nb","≤0.10"]],
    a: "Ultra-high-strength structural fabrications",
    eq: [["USA (ASTM)","A656 Gr. 100"],["EU (EN / WNr)","S700MC (1.8974)"]]
  },
  a710a: {
    t: "ASTM A710 Grade A", u: "550–620 MPa", y: "450–515 MPa", e: "20%", h: "~180 HB", m: "205 GPa",
    c: [["Fe","Bal."],["C","≤0.07"],["Ni","0.70–1.00"],["Cu","1.00–1.30"],["Cr","0.60–0.90"],["Mo","0.15–0.25"]],
    a: "Naval hulls, offshore platforms, cold-climate structures",
    eq: [["USA (ASTM / MIL)","A710 Gr. A, HSLA-80"],["EU (EN)","S460ML / S500Q (functional equivalent)"]]
  },
  hy80: {
    t: "HY-80 Naval Steel", u: "620–725 MPa", y: "550–690 MPa", e: "18–20%", h: "200–240 HB", m: "207 GPa",
    c: [["Fe","Bal."],["C","≤0.18"],["Ni","2.00–3.25"],["Cr","1.00–1.80"],["Mo","0.20–0.60"],["Mn","0.10–0.40"]],
    a: "Submarine pressure hulls, naval shipbuilding",
    eq: [["USA (MIL)","MIL-S-16216 HY-80"],["Japan (JIS)","NS63"],["UK (BS)","Q1N"]]
  },
  hy100: {
    t: "HY-100 Naval Steel", u: "760–860 MPa", y: "690–825 MPa", e: "16–18%", h: "235–275 HB", m: "207 GPa",
    c: [["Fe","Bal."],["C","≤0.20"],["Ni","2.25–3.50"],["Cr","1.00–1.80"],["Mo","0.20–0.60"],["Mn","0.10–0.40"]],
    a: "Deep-diving vessels, high-toughness naval hulls",
    eq: [["USA (MIL)","MIL-S-16216 HY-100"],["Japan (JIS)","NS80"],["UK (BS)","Q2N"]]
  },

  // === METALS: TOOL STEEL ===
  d2: {
    t: "AISI D2 (1.2379) Tool Steel", u: "1730 MPa", y: "1520 MPa", e: "1–3%", h: "58–62 HRC", m: "210 GPa",
    c: [["Fe","Bal."],["C","1.40–1.60"],["Cr","11.0–13.0"],["Mo","0.70–1.20"],["V","≤1.10"]],
    a: "Blanking dies, punches, shear blades, slitting knives",
    eq: [["USA (AISI / UNS)","D2, T30402"],["EU (EN / WNr)","X153CrMoV12 (1.2379)"],["Germany (DIN)","X155CrVMo12-1"],["Japan (JIS)","SKD11"],["UK (BS)","BD2"],["India (IS)","T160Cr12"]]
  },
  o1: {
    t: "AISI O1 Oil-Hardening", u: "1500–1900 MPa", y: "1200 MPa", e: "2–5%", h: "57–62 HRC", m: "214 GPa",
    c: [["Fe","Bal."],["C","0.85–1.00"],["Mn","1.00–1.40"],["Cr","0.40–0.60"],["W","0.40–0.60"]],
    a: "Gauges, taps, reamers, precision dies",
    eq: [["USA (AISI / UNS)","O1, T31501"],["EU (EN / WNr)","100MnCrW4 (1.2510)"],["Japan (JIS)","SKS3"],["UK (BS)","BO1"],["India (IS)","T90MnCrW4"]]
  },
  a2: {
    t: "AISI A2 Air-Hardening", u: "1650 MPa", y: "1380 MPa", e: "2–4%", h: "57–62 HRC", m: "203 GPa",
    c: [["Fe","Bal."],["C","0.95–1.05"],["Cr","4.75–5.50"],["Mo","0.90–1.40"],["V","0.15–0.50"]],
    a: "Forming dies, punches, trim dies, rolls",
    eq: [["USA (AISI / UNS)","A2, T30102"],["EU (EN / WNr)","X100CrMoV5 (1.2363)"],["Japan (JIS)","SKD12"],["UK (BS)","BA2"]]
  },
  h13: {
    t: "AISI H13 Hot-Work Steel", u: "1200–1590 MPa", y: "1000–1380 MPa", e: "9–13%", h: "45–52 HRC", m: "210 GPa",
    c: [["Fe","Bal."],["C","0.32–0.45"],["Cr","4.75–5.50"],["Mo","1.10–1.75"],["Si","0.80–1.20"],["V","0.80–1.20"]],
    a: "Die casting molds, extrusion dies, forging tools",
    eq: [["USA (AISI / UNS)","H13, T20813"],["EU (EN / WNr)","X40CrMoV5-1 (1.2344)"],["Japan (JIS)","SKD61"],["UK (BS)","BH13"],["India (IS)","XT35Cr5MoV1"]]
  },
  m2: {
    t: "AISI M2 High-Speed Steel", u: "2200 MPa", y: "1900 MPa", e: "1–2%", h: "62–66 HRC", m: "207 GPa",
    c: [["Fe","Bal."],["C","0.78–1.05"],["W","5.50–6.75"],["Mo","4.50–5.50"],["Cr","3.75–4.50"],["V","1.75–2.20"]],
    a: "Drill bits, end mills, broaches, cutting tools",
    eq: [["USA (AISI / UNS)","M2, T11302"],["EU (EN / WNr)","HS6-5-2 (1.3343)"],["Japan (JIS)","SKH51"],["UK (BS)","BM2"],["India (IS)","T85W6Mo5Cr4V2"]]
  },
  s7: {
    t: "AISI S7 Shock-Resisting", u: "1500–1900 MPa", y: "1380 MPa", e: "7–10%", h: "54–58 HRC", m: "205 GPa",
    c: [["Fe","Bal."],["C","0.45–0.55"],["Cr","3.00–3.50"],["Mo","1.30–1.80"],["Mn","0.20–0.90"]],
    a: "Chisels, impact punches, hammer dies",
    eq: [["USA (AISI / UNS)","S7, T41907"],["EU (EN / WNr)","50CrMoV13-15 (1.2355) (closest)"]]
  },

  // === METALS: STAINLESS STEEL ===
  ss201: {
    t: "AISI 201 Stainless Steel", u: "655–790 MPa", y: "310–380 MPa", e: "40–55%", h: "≤95 HRB", m: "197 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Mn","5.5–7.5"],["Ni","3.5–5.5"],["C","≤0.15"],["N","≤0.25"]],
    a: "Cookware, sinks, trim, hose clamps",
    eq: [["USA (AISI / UNS)","201, S20100"],["EU (EN / WNr)","X12CrMnNiN17-7-5 (1.4372)"],["Japan (JIS)","SUS201"],["India (IS)","IS 6911 / 201"]]
  },
  ss202: {
    t: "AISI 202 Stainless Steel", u: "515–680 MPa", y: "275 MPa", e: "40%", h: "≤217 HB", m: "197 GPa",
    c: [["Fe","Bal."],["Cr","17.0–19.0"],["Mn","7.5–10.0"],["Ni","4.0–6.0"],["C","≤0.15"],["N","≤0.25"]],
    a: "Kitchen equipment, architectural trim, automotive",
    eq: [["USA (AISI / UNS)","202, S20200"],["EU (EN / WNr)","X12CrMnNiN18-9-5 (1.4373)"],["Japan (JIS)","SUS202"]]
  },
  ss302: {
    t: "AISI 302 Stainless Steel", u: "515–620 MPa", y: "205–275 MPa", e: "40–50%", h: "≤92 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","17.0–19.0"],["Ni","8.0–10.0"],["Mn","≤2.0"],["C","≤0.15"]],
    a: "Springs, wire forms, fasteners, washers",
    eq: [["USA (AISI / UNS)","302, S30200"],["EU (EN / WNr)","X10CrNi18-8 (1.4310)"],["Japan (JIS)","SUS302"],["UK (BS)","302S25"]]
  },
  ss304: {
    t: "AISI 304 Stainless Steel", u: "515–620 MPa", y: "205–240 MPa", e: "40–50%", h: "≤92 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","18.0–20.0"],["Ni","8.0–10.5"],["Mn","≤2.0"],["Si","≤0.75"],["C","≤0.08"]],
    a: "Food processing, tanks, piping, general fabrication",
    eq: [["USA (AISI / UNS)","304, S30400"],["EU (EN / WNr)","X5CrNi18-10 (1.4301)"],["Japan (JIS)","SUS304"],["UK (BS)","304S15, 304S31"],["India (IS)","04Cr18Ni10"]]
  },
  x2crni189: {
    t: "AISI 304L Stainless Steel", u: "485–580 MPa", y: "170–210 MPa", e: "40–50%", h: "≤92 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","18.0–20.0"],["Ni","8.0–12.0"],["Mn","≤2.0"],["C","≤0.03"]],
    a: "Welded chemical tanks, heat exchangers, brewing",
    eq: [["USA (AISI / UNS)","304L, S30403"],["EU (EN / WNr)","X2CrNi18-9 (1.4307)"],["Japan (JIS)","SUS304L"],["UK (BS)","304S11"],["India (IS)","02Cr18Ni11"]]
  },
  ss316: {
    t: "AISI 316 Stainless Steel", u: "515–620 MPa", y: "205–240 MPa", e: "40–50%", h: "≤95 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","10.0–14.0"],["Mo","2.0–3.0"],["Mn","≤2.0"],["C","≤0.08"]],
    a: "Marine hardware, chemical piping, pharmaceutical",
    eq: [["USA (AISI / UNS)","316, S31600"],["EU (EN / WNr)","X5CrNiMo17-12-2 (1.4401)"],["Japan (JIS)","SUS316"],["UK (BS)","316S31"],["India (IS)","04Cr17Ni12Mo2"]]
  },
  x2crnimo17122: {
    t: "AISI 316L Stainless Steel", u: "485–580 MPa", y: "170–220 MPa", e: "40–50%", h: "≤95 HRB", m: "193 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","10.0–14.0"],["Mo","2.0–3.0"],["C","≤0.03"]],
    a: "Welded marine, offshore, medical implants, chemical",
    eq: [["USA (AISI / UNS)","316L, S31603"],["EU (EN / WNr)","X2CrNiMo17-12-2 (1.4404)"],["Japan (JIS)","SUS316L"],["UK (BS)","316S11"],["India (IS)","02Cr17Ni12Mo2"]]
  },
  ss405: {
    t: "AISI 405 Ferritic SS", u: "415–485 MPa", y: "170–275 MPa", e: "20–30%", h: "≤88 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["Cr","11.5–14.5"],["Al","0.10–0.30"],["C","≤0.08"],["Mn","≤1.0"]],
    a: "Steam nozzles, annealing boxes, partitions",
    eq: [["USA (AISI / UNS)","405, S40500"],["EU (EN / WNr)","X6CrAl13 (1.4002)"],["Japan (JIS)","SUS405"],["UK (BS)","405S17"]]
  },
  ss410: {
    t: "AISI 410 Martensitic SS", u: "485–1000 MPa", y: "275–800 MPa", e: "12–25%", h: "155–300 HB", m: "200 GPa",
    c: [["Fe","Bal."],["Cr","11.5–13.5"],["Mn","≤1.0"],["Si","≤1.0"],["C","≤0.15"]],
    a: "Valves, pump shafts, turbine blades, cutlery",
    eq: [["USA (AISI / UNS)","410, S41000"],["EU (EN / WNr)","X12Cr13 (1.4006)"],["Japan (JIS)","SUS410"],["UK (BS)","410S21"],["India (IS)","12Cr13"]]
  },
  ss430: {
    t: "AISI 430 Ferritic SS", u: "450–515 MPa", y: "205–310 MPa", e: "22–30%", h: "≤89 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Mn","≤1.0"],["Si","≤1.0"],["C","≤0.12"]],
    a: "Appliance panels, automotive trim, flue liners",
    eq: [["USA (AISI / UNS)","430, S43000"],["EU (EN / WNr)","X6Cr17 (1.4016)"],["Japan (JIS)","SUS430"],["UK (BS)","430S17"],["India (IS)","04Cr17"]]
  },
  ss446: {
    t: "AISI 446 Ferritic SS", u: "515–585 MPa", y: "310–345 MPa", e: "20–25%", h: "≤95 HRB", m: "200 GPa",
    c: [["Fe","Bal."],["Cr","23.0–27.0"],["Mn","≤1.5"],["Si","≤1.0"],["C","≤0.20"],["N","≤0.25"]],
    a: "Furnace parts, kiln liners, thermocouple protection",
    eq: [["USA (AISI / UNS)","446, S44600"],["EU (EN / WNr)","X10CrAlSi25 (1.4762) (closest)"],["Japan (JIS)","SUH446"]]
  },
  ss155ph: {
    t: "15-5PH Stainless Steel", u: "1000–1310 MPa", y: "860–1170 MPa", e: "10–14%", h: "33–44 HRC", m: "196 GPa",
    c: [["Fe","Bal."],["Cr","14.0–15.5"],["Ni","3.5–5.5"],["Cu","2.5–4.5"],["Nb","0.15–0.45"],["C","≤0.07"]],
    a: "Aerospace fittings, shafts, valves, gears",
    eq: [["USA (AMS / UNS)","15-5PH, XM-12, S15500"],["EU (EN / WNr)","X5CrNiCuNb15-5 (1.4545)"]]
  },
  ss174ph: {
    t: "17-4PH Stainless Steel", u: "930–1310 MPa", y: "725–1170 MPa", e: "10–16%", h: "30–44 HRC", m: "196 GPa",
    c: [["Fe","Bal."],["Cr","15.0–17.5"],["Ni","3.0–5.0"],["Cu","3.0–5.0"],["Nb","0.15–0.45"],["C","≤0.07"]],
    a: "Turbine parts, pump shafts, aerospace, oilfield",
    eq: [["USA (AISI / UNS)","17-4PH, 630, S17400"],["EU (EN / WNr)","X5CrNiCuNb16-4 (1.4542)"],["Japan (JIS)","SUS630"]]
  },
  ss177ph: {
    t: "17-7PH Stainless Steel", u: "1240–1550 MPa", y: "1030–1400 MPa", e: "6–10%", h: "38–46 HRC", m: "204 GPa",
    c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","6.5–7.75"],["Al","0.75–1.50"],["C","≤0.09"]],
    a: "Aerospace springs, washers, diaphragms",
    eq: [["USA (AISI / UNS)","17-7PH, 631, S17700"],["EU (EN / WNr)","X7CrNiAl17-7 (1.4568)"],["Japan (JIS)","SUS631"]]
  },
  a286: {
    t: "Alloy A-286 (Superalloy)", u: "965–1050 MPa", y: "620–700 MPa", e: "15–20%", h: "277–321 HB", m: "201 GPa",
    c: [["Fe","Bal."],["Ni","24.0–27.0"],["Cr","13.5–16.0"],["Ti","1.9–2.35"],["Mo","1.0–1.5"]],
    a: "Jet engine fasteners, gas turbines, cryogenic",
    eq: [["USA (AISI / UNS)","A-286, 660, S66286"],["EU (EN / WNr)","X6NiCrTiMoVB25-15-2 (1.4980)"],["Japan (JIS)","SUH660"]]
  },
  ss2205: {
    t: "Alloy 2205 Duplex SS", u: "620–800 MPa", y: "450–550 MPa", e: "25–30%", h: "≤293 HB", m: "200 GPa",
    c: [["Fe","Bal."],["Cr","22.0–23.0"],["Ni","4.5–6.5"],["Mo","3.0–3.5"],["N","0.14–0.20"],["C","≤0.03"]],
    a: "Offshore oil & gas, desalination, chemical vessels",
    eq: [["USA (ASTM / UNS)","2205, S32205 / S31803"],["EU (EN / WNr)","X2CrNiMoN22-5-3 (1.4462)"],["Japan (JIS)","SUS329J3L"]]
  },
  f255: {
    t: "Ferralium 255 Super Duplex", u: "760–860 MPa", y: "550–620 MPa", e: "15–25%", h: "≤297 HB", m: "205 GPa",
    c: [["Fe","Bal."],["Cr","24.0–27.0"],["Ni","4.5–6.5"],["Mo","2.9–3.9"],["Cu","1.5–2.5"],["N","0.10–0.25"]],
    a: "Seawater pumps, marine shafts, chemical valves",
    eq: [["USA (UNS)","S32550"],["EU (EN / WNr)","X2CrNiMoCuN25-6-3 (1.4507)"]]
  },

  // === METALS: CAST IRON ===
  g1800: {
    t: "ASTM A159 G1800 Grey Iron", u: "125 MPa", y: "—", e: "<1%", h: "≤187 HB", m: "66–97 GPa",
    c: [["Fe","Bal."],["C","3.4–3.7"],["Si","2.3–2.8"],["Mn","0.5–0.8"]],
    a: "Low-stress housings, counterweights, covers",
    eq: [["USA (ASTM / SAE)","A159 G1800, A48 Cl. 20"],["EU (EN)","EN-GJL-150 (0.6015)"],["India (IS)","FG 150"]]
  },
  g2500: {
    t: "ASTM A159 G2500 Grey Iron", u: "172 MPa", y: "—", e: "<1%", h: "170–229 HB", m: "83–103 GPa",
    c: [["Fe","Bal."],["C","3.2–3.5"],["Si","2.0–2.4"],["Mn","0.6–0.9"]],
    a: "Engine blocks, clutch plates, pump bodies",
    eq: [["USA (ASTM / SAE)","A159 G2500, A48 Cl. 25"],["EU (EN)","EN-GJL-200 (0.6020)"],["Japan (JIS)","FC200"],["India (IS)","FG 200"]]
  },
  g3000: {
    t: "ASTM A159 G3000 Grey Iron", u: "207 MPa", y: "—", e: "<1%", h: "187–241 HB", m: "90–113 GPa",
    c: [["Fe","Bal."],["C","3.1–3.4"],["Si","1.9–2.3"],["Mn","0.6–0.9"]],
    a: "Brake drums, cylinder liners, flywheels",
    eq: [["USA (ASTM / SAE)","A159 G3000, A48 Cl. 30"],["EU (EN)","EN-GJL-250 (0.6025)"],["Japan (JIS)","FC250"],["India (IS)","FG 260"]]
  },
  g3500: {
    t: "ASTM A159 G3500 Grey Iron", u: "241 MPa", y: "—", e: "<1%", h: "207–255 HB", m: "100–120 GPa",
    c: [["Fe","Bal."],["C","3.0–3.3"],["Si","1.8–2.2"],["Mn","0.6–0.9"]],
    a: "Heavy diesel engine blocks, gears, hydraulic valves",
    eq: [["USA (ASTM / SAE)","A159 G3500, A48 Cl. 35"],["EU (EN)","EN-GJL-300 (0.6030)"],["Japan (JIS)","FC300"],["India (IS)","FG 300"]]
  },
  g4000: {
    t: "ASTM A159 G4000 Grey Iron", u: "276 MPa", y: "—", e: "<1%", h: "217–269 HB", m: "110–138 GPa",
    c: [["Fe","Bal."],["C","3.0–3.3"],["Si","1.8–2.1"],["Mn","0.7–1.0"]],
    a: "High-load camshafts, diesel cylinders, dies",
    eq: [["USA (ASTM / SAE)","A159 G4000, A48 Cl. 40"],["EU (EN)","EN-GJL-350 (0.6035)"],["Japan (JIS)","FC350"],["India (IS)","FG 350"]]
  },
  a536_60: {
    t: "ASTM A536 60-40-18 Ductile", u: "414 MPa", y: "276 MPa", e: "18%", h: "143–187 HB", m: "165 GPa",
    c: [["Fe","Bal."],["C","3.5–3.8"],["Si","2.2–2.8"],["Mg","0.03–0.06"]],
    a: "Valves, fittings, shock-resistant housings",
    eq: [["USA (ASTM)","A536 60-40-18"],["EU (EN)","EN-GJS-400-18 (0.7040)"],["Japan (JIS)","FCD400"],["India (IS)","SG 400/15"]]
  },
  a536_65: {
    t: "ASTM A536 65-45-12 Ductile", u: "448 MPa", y: "310 MPa", e: "12%", h: "156–217 HB", m: "165 GPa",
    c: [["Fe","Bal."],["C","3.5–3.8"],["Si","2.2–2.8"],["Mg","0.03–0.06"]],
    a: "Machine frames, automotive brackets, piping",
    eq: [["USA (ASTM)","A536 65-45-12"],["EU (EN)","EN-GJS-450-10"],["Japan (JIS)","FCD450"],["India (IS)","SG 450/10"]]
  },
  a536_80: {
    t: "ASTM A536 80-55-06 Ductile", u: "552 MPa", y: "379 MPa", e: "6%", h: "187–255 HB", m: "169 GPa",
    c: [["Fe","Bal."],["C","3.5–3.8"],["Si","2.0–2.6"],["Mn","0.3–0.7"],["Mg","0.03–0.06"]],
    a: "Crankshafts, heavy gears, hydraulic cylinders",
    eq: [["USA (ASTM)","A536 80-55-06"],["EU (EN)","EN-GJS-500-7 / 600-3"],["Japan (JIS)","FCD500 / FCD600"],["India (IS)","SG 500/7"]]
  },
  a536_100: {
    t: "ASTM A536 100-70-03 Ductile", u: "689 MPa", y: "483 MPa", e: "3%", h: "241–302 HB", m: "172 GPa",
    c: [["Fe","Bal."],["C","3.4–3.7"],["Si","2.0–2.6"],["Mn","0.4–0.8"],["Mg","0.03–0.06"]],
    a: "High-strength gears, pinions, wear parts",
    eq: [["USA (ASTM)","A536 100-70-03"],["EU (EN)","EN-GJS-700-2 (0.7070)"],["Japan (JIS)","FCD700"],["India (IS)","SG 700/2"]]
  },
  a536_120: {
    t: "ASTM A536 120-90-02 Ductile", u: "827 MPa", y: "621 MPa", e: "2%", h: "269–331 HB", m: "172 GPa",
    c: [["Fe","Bal."],["C","3.4–3.7"],["Si","2.0–2.6"],["Mn","0.5–0.9"],["Mg","0.03–0.06"]],
    a: "Extreme wear gears, rollers, tooling dies",
    eq: [["USA (ASTM)","A536 120-90-02"],["EU (EN)","EN-GJS-800-2 (0.7080)"],["Japan (JIS)","FCD800"],["India (IS)","SG 800/2"]]
  },

  // === METALS: ALUMINUM ALLOYS ===
  al2014: {
    t: "Aluminum 2014", u: "483 MPa", y: "414 MPa", e: "13%", h: "135 HB", m: "73 GPa",
    c: [["Al","Bal."],["Cu","3.9–5.0"],["Si","0.5–1.2"],["Mn","0.4–1.2"],["Mg","0.2–0.8"]],
    a: "Aerospace structural components, forgings",
    eq: [["USA (AA / UNS)","2014, A92014"],["EU (EN AW)","EN AW-2014 (AlCu4SiMg)"],["Japan (JIS)","A2014"],["India (IS)","HE15 / 24345"]]
  },
  al2024: {
    t: "Aluminum 2024", u: "469 MPa", y: "324 MPa", e: "19%", h: "120 HB", m: "73 GPa",
    c: [["Al","Bal."],["Cu","3.8–4.9"],["Mg","1.2–1.8"],["Mn","0.3–0.9"]],
    a: "Aircraft wings, fuselages, fasteners",
    eq: [["USA (AA / UNS)","2024, A92024"],["EU (EN AW)","EN AW-2024 (AlCu4Mg1)"],["Japan (JIS)","A2024"],["Germany (DIN)","3.1355"]]
  },
  al5052: {
    t: "Aluminum 5052", u: "228 MPa", y: "193 MPa", e: "12%", h: "60 HB", m: "70 GPa",
    c: [["Al","Bal."],["Mg","2.2–2.8"],["Cr","0.15–0.35"]],
    a: "Marine sheet, fuel tanks, enclosures",
    eq: [["USA (AA / UNS)","5052, A95052"],["EU (EN AW)","EN AW-5052 (AlMg2.5)"],["Japan (JIS)","A5052"],["India (IS)","NS4 / 52000"]]
  },
  al5083: {
    t: "Aluminum 5083", u: "317 MPa", y: "228 MPa", e: "16%", h: "87 HB", m: "71 GPa",
    c: [["Al","Bal."],["Mg","4.0–4.9"],["Mn","0.4–1.0"],["Cr","0.05–0.25"]],
    a: "Ship hulls, cryogenic vessels, railcars",
    eq: [["USA (AA / UNS)","5083, A95083"],["EU (EN AW)","EN AW-5083 (AlMg4.5Mn0.7)"],["Japan (JIS)","A5083"],["Germany (DIN)","3.3547"]]
  },
  al6061: {
    t: "Aluminum 6061", u: "310 MPa", y: "276 MPa", e: "12–17%", h: "95 HB", m: "69 GPa",
    c: [["Al","Bal."],["Mg","0.8–1.2"],["Si","0.4–0.8"],["Cu","0.15–0.4"],["Cr","0.04–0.35"]],
    a: "Structural frames, bicycle frames, CNC parts",
    eq: [["USA (AA / UNS)","6061, A96061"],["EU (EN AW)","EN AW-6061 (AlMg1SiCu)"],["Japan (JIS)","A6061"],["India (IS)","H20 / 65032"]]
  },
  al7075: {
    t: "Aluminum 7075", u: "572 MPa", y: "503 MPa", e: "11%", h: "150 HB", m: "72 GPa",
    c: [["Al","Bal."],["Zn","5.1–6.1"],["Mg","2.1–2.9"],["Cu","1.2–2.0"],["Cr","0.18–0.28"]],
    a: "Aerospace fittings, high-stress shafts, molds",
    eq: [["USA (AA / UNS)","7075, A97075"],["EU (EN AW)","EN AW-7075 (AlZn5.5MgCu)"],["Japan (JIS)","A7075"],["Germany (DIN)","3.4365"]]
  },

  // === METALS: NICKEL ALLOYS ===
  hc276: {
    t: "Hastelloy C-276", u: "790 MPa", y: "355 MPa", e: "40%", h: "≤100 HRB", m: "205 GPa",
    c: [["Ni","Bal."],["Mo","15–17"],["Cr","14.5–16.5"],["Fe","4–7"],["W","3–4.5"]],
    a: "Severe acid/chemical processing, scrubbers",
    eq: [["USA (UNS)","N10276"],["EU (EN / WNr)","NiMo16Cr15W (2.4819)"],["Japan (JIS)","NW0276"]]
  },
  in625: {
    t: "Inconel 625", u: "827–965 MPa", y: "414–517 MPa", e: "30–50%", h: "175–240 HB", m: "208 GPa",
    c: [["Ni","≥58"],["Cr","20–23"],["Mo","8–10"],["Nb","3.15–4.15"],["Fe","≤5"]],
    a: "Offshore, exhaust systems, chemical reactors",
    eq: [["USA (UNS)","N06625"],["EU (EN / WNr)","NiCr22Mo9Nb (2.4856)"],["Japan (JIS)","NCF625"]]
  },
  in686: {
    t: "Inconel 686", u: "750 MPa", y: "365 MPa", e: "45%", h: "≤100 HRB", m: "205 GPa",
    c: [["Ni","Bal."],["Cr","19–23"],["Mo","15–17"],["W","3–4.4"]],
    a: "FGD scrubbers, highly corrosive chemical plants",
    eq: [["USA (UNS)","N06686"],["EU (EN / WNr)","NiCr21Mo16W (2.4606)"]]
  },
  in718: {
    t: "Inconel 718", u: "1240–1375 MPa", y: "1030–1100 MPa", e: "12–20%", h: "330–370 HB", m: "200 GPa",
    c: [["Ni","50–55"],["Cr","17–21"],["Fe","Bal."],["Nb","4.75–5.5"],["Mo","2.8–3.3"]],
    a: "Gas turbines, rocket engines, aerospace fasteners",
    eq: [["USA (UNS)","N07718"],["EU (EN / WNr)","NiCr19NbMo (2.4668)"],["Japan (JIS)","NCF718"]]
  },
  in725: {
    t: "Inconel 725", u: "1140–1240 MPa", y: "827–900 MPa", e: "20–30%", h: "36–40 HRC", m: "204 GPa",
    c: [["Ni","55–59"],["Cr","19–22.5"],["Mo","7–9.5"],["Nb","2.75–4.0"]],
    a: "Sour gas wellhead components, marine fasteners",
    eq: [["USA (UNS)","N07725"],["EU (EN / WNr)","2.4875 (NiCr21Mo9Nb)"]]
  },
  m400: {
    t: "Monel 400", u: "550–620 MPa", y: "240–345 MPa", e: "35–45%", h: "110–150 HB", m: "179 GPa",
    c: [["Ni","≥63"],["Cu","28–34"],["Fe","≤2.5"],["Mn","≤2.0"]],
    a: "Seawater valves, marine shafts, acid piping",
    eq: [["USA (UNS)","N04400"],["EU (EN / WNr)","NiCu30Fe (2.4360)"],["Japan (JIS)","NW4400"]]
  },
  mk500: {
    t: "Monel K-500", u: "965–1100 MPa", y: "690–790 MPa", e: "20%", h: "270–320 HB", m: "179 GPa",
    c: [["Ni","≥63"],["Cu","27–33"],["Al","2.3–3.15"],["Ti","0.35–0.85"]],
    a: "Pump shafts, oil well drill collars, marine springs",
    eq: [["USA (UNS)","N05500"],["EU (EN / WNr)","NiCu30Al (2.4375)"]]
  },

  // === METALS: COPPER ALLOYS ===
  cuni7030: {
    t: "70/30 Copper-Nickel", u: "379–480 MPa", y: "125–200 MPa", e: "30–45%", h: "75–120 HB", m: "152 GPa",
    c: [["Cu","Bal."],["Ni","29–33"],["Fe","0.4–1.0"],["Mn","≤1.0"]],
    a: "Marine condensers, heat exchangers, saltwater piping",
    eq: [["USA (UNS)","C71500"],["EU (EN / WNr)","CuNi30Mn1Fe (2.0882)"],["UK (BS)","CN107"]]
  },
  cuni9010: {
    t: "90/10 Copper-Nickel", u: "303–380 MPa", y: "105–150 MPa", e: "30–45%", h: "60–100 HB", m: "135 GPa",
    c: [["Cu","Bal."],["Ni","9–11"],["Fe","1.0–1.8"],["Mn","≤1.0"]],
    a: "Shipbuilding seawater lines, offshore cooling",
    eq: [["USA (UNS)","C70600"],["EU (EN / WNr)","CuNi10Fe1Mn (2.0872)"],["UK (BS)","CN102"]]
  },
  albrz: {
    t: "Aluminum Bronze", u: "585–690 MPa", y: "275–345 MPa", e: "15–25%", h: "150–190 HB", m: "115 GPa",
    c: [["Cu","Bal."],["Al","8.5–11"],["Fe","2–4"],["Ni","≤1.0"]],
    a: "Bearings, bushings, propellers, wear plates",
    eq: [["USA (UNS)","C95400 / C62300"],["EU (EN)","CuAl10Fe3"],["UK (BS)","CA103"]]
  },
  becu: {
    t: "Beryllium Copper", u: "690–1310 MPa", y: "515–1140 MPa", e: "3–15%", h: "20–42 HRC", m: "131 GPa",
    c: [["Cu","Bal."],["Be","1.8–2.0"],["Co/Ni","0.2–0.6"]],
    a: "Non-sparking tools, electrical springs, connectors",
    eq: [["USA (UNS)","C17200 (Alloy 25)"],["EU (EN / WNr)","CuBe2 (2.1247)"],["Japan (JIS)","C1720"]]
  },
  nab632: {
    t: "Nickel Aluminum Bronze C63200", u: "620–725 MPa", y: "275–380 MPa", e: "15–20%", h: "180–210 HB", m: "117 GPa",
    c: [["Cu","Bal."],["Al","8.5–9.5"],["Ni","4–4.8"],["Fe","3.5–4.3"],["Mn","1.2–2.0"]],
    a: "Submarine valves, marine propellers, landing gear",
    eq: [["USA (UNS)","C63200"],["EU (EN / WNr)","CuAl9Ni5Fe4 (2.0966)"],["UK (BS)","CA104 / AB2"]]
  },
  c110: {
    t: "Pure Copper C110 (ETP)", u: "220–345 MPa", y: "69–310 MPa", e: "10–45%", h: "40–85 HRB", m: "117 GPa",
    c: [["Cu","≥99.90"],["O","≤0.04"]],
    a: "Electrical busbars, wiring, heat sinks, gaskets",
    eq: [["USA (UNS)","C11000"],["EU (EN / WNr)","Cu-ETP (2.0065)"],["Japan (JIS)","C1100"],["UK (BS)","C101"]]
  },
  c360: {
    t: "Brass C360 (Free-Cutting)", u: "338–469 MPa", y: "124–310 MPa", e: "15–53%", h: "60–78 HRB", m: "97 GPa",
    c: [["Cu","60–63"],["Zn","Bal."],["Pb","2.5–3.7"],["Fe","≤0.35"]],
    a: "Fittings, valves, gears, screw-machine parts",
    eq: [["USA (UNS)","C36000"],["EU (EN / WNr)","CuZn36Pb3 (CW603N)"],["Japan (JIS)","C3604"],["UK (BS)","CZ124"]]
  },

  // === METALS: TITANIUM ALLOYS ===
  ti2: {
    t: "Titanium CP Grade 2", u: "345 MPa", y: "275 MPa", e: "20%", h: "145–200 HB", m: "105 GPa",
    c: [["Ti","Bal."],["O","≤0.25"],["Fe","≤0.30"],["C","≤0.08"]],
    a: "Chemical exchangers, marine, medical tubing",
    eq: [["USA (ASTM / UNS)","Gr. 2, R50400"],["EU (DIN / WNr)","3.7035"],["Japan (JIS)","TP340 / Class 2"]]
  },
  ti5al: {
    t: "Ti-5Al-2.5Sn (Grade 6)", u: "790–860 MPa", y: "760–810 MPa", e: "10–15%", h: "~300 HB", m: "110 GPa",
    c: [["Ti","Bal."],["Al","4.0–6.0"],["Sn","2.0–3.0"],["Fe","≤0.50"]],
    a: "Cryogenic tanks, jet engine casings",
    eq: [["USA (ASTM / UNS)","Gr. 6, R54520"],["EU (DIN / WNr)","3.7115"]]
  },
  ti64: {
    t: "Ti-6Al-4V Grade 5", u: "950–1000 MPa", y: "880–910 MPa", e: "10–14%", h: "33–36 HRC", m: "114 GPa",
    c: [["Ti","Bal."],["Al","5.5–6.75"],["V","3.5–4.5"],["Fe","≤0.40"]],
    a: "Aerospace airframes, turbine blades, motorsport",
    eq: [["USA (ASTM / UNS)","Gr. 5, R56400"],["EU (DIN / WNr)","3.7165"],["Japan (JIS)","TAB6400"]]
  },
  ti23: {
    t: "Ti-6Al-4V ELI Grade 23", u: "860–900 MPa", y: "795–830 MPa", e: "10–15%", h: "30–34 HRC", m: "114 GPa",
    c: [["Ti","Bal."],["Al","5.5–6.5"],["V","3.5–4.5"],["O","≤0.13"]],
    a: "Surgical implants, cryogenic aerospace vessels",
    eq: [["USA (ASTM / UNS)","Gr. 23, R56401, F136"],["EU (ISO)","ISO 5832-3 ELI"]]
  },
  ti32: {
    t: "Ti-5-1-1-1 Grade 32", u: "850–930 MPa", y: "760–830 MPa", e: "10–15%", h: "~310 HB", m: "107 GPa",
    c: [["Ti","Bal."],["Al","4.5–5.5"],["Sn","0.6–1.4"],["Zr","0.6–1.4"],["V","0.6–1.4"],["Mo","0.6–1.2"]],
    a: "Marine structural plates, deep-sea applications",
    eq: [["USA (ASTM / UNS)","Gr. 32, R55111"]]
  },

  // === OTHER COMMON METALS ===
  mg_az31: {
    t: "Magnesium AZ31B", u: "260 MPa", y: "200 MPa", e: "15%", h: "49 HB", m: "45 GPa",
    c: [["Mg","Bal."],["Al","2.5–3.5"],["Zn","0.6–1.4"],["Mn","0.2–1.0"]],
    a: "Lightweight housings, aerospace, portable electronics",
    eq: [["USA (ASTM / UNS)","AZ31B, M11311"],["EU (EN)","MgAl3Zn1"]]
  },
  zinc: {
    t: "Zinc (Pure / Sheet)", u: "100–200 MPa", y: "70–140 MPa", e: "15–50%", h: "30–40 HB", m: "108 GPa",
    c: [["Zn","≥99.9"]],
    a: "Galvanizing, roofing, die-cast hardware",
    eq: [["USA (ASTM)","B6 SHG / HG"],["EU (EN)","EN 1179 Z1"]]
  },
  lead: {
    t: "Lead (Pure)", u: "12–18 MPa", y: "6–10 MPa", e: "30–50%", h: "~4 HB", m: "16 GPa",
    c: [["Pb","≥99.9"]],
    a: "Radiation shielding, ballasts, acoustic dampening",
    eq: [["USA (ASTM / UNS)","B29, L50045"],["EU (EN)","PB990R"]]
  },
  tin: {
    t: "Tin (Pure)", u: "15–20 MPa", y: "10 MPa", e: "40–50%", h: "~5 HB", m: "50 GPa",
    c: [["Sn","≥99.9"]],
    a: "Solders, protective coatings, food-grade plating",
    eq: [["USA (ASTM / UNS)","B339, L13990"],["EU (EN)","EN 610 Sn99.9"]]
  },
  tungsten: {
    t: "Tungsten", u: "550–1500 MPa", y: "550–750 MPa", e: "1–3%", h: "350–400 HB", m: "411 GPa",
    c: [["W","≥99.9"]],
    a: "Counterweights, radiation shields, TIG electrodes",
    eq: [["USA (ASTM)","B760"],["ISO","W99.9"]]
  },
  silver: {
    t: "Silver (Pure)", u: "125–170 MPa", y: "55 MPa", e: "40–50%", h: "25–30 HB", m: "83 GPa",
    c: [["Ag","≥99.9"]],
    a: "Electrical contacts, thermal pads, brazing",
    eq: [["USA (ASTM)","B413"],["ISO","Ag999"]]
  },
  gold: {
    t: "Gold (Pure)", u: "120–130 MPa", y: "40 MPa", e: "45%", h: "20–25 HB", m: "79 GPa",
    c: [["Au","≥99.9"]],
    a: "Electronics connectors, aerospace reflective coatings",
    eq: [["ISO","Au999.9 (24K)"]]
  },

  // === POLYMERS: THERMOPLASTICS ===
  pom: {
    t: "Acetal / Delrin (POM)", u: "65–70 MPa", y: "62–68 MPa", e: "25–40%", h: "80–85 Shore D", m: "2.8–3.1 GPa",
    c: [["Base","Polyoxymethylene"]],
    a: "Precision gears, bushings, rollers, valve parts",
    eq: [["Trade Names","Delrin, Hostaform, Celcon"],["ISO","POM-H / POM-C"]]
  },
  abs: {
    t: "ABS Plastic", u: "40–46 MPa", y: "35–42 MPa", e: "10–30%", h: "100–110 HRR", m: "2.0–2.4 GPa",
    c: [["Base","Acrylonitrile Butadiene Styrene"]],
    a: "Enclosures, housings, automotive trim, 3D printing",
    eq: [["ISO / ASTM","ABS, ASTM D4673"]]
  },
  pmma: {
    t: "Acrylic (PMMA)", u: "65–75 MPa", y: "60 MPa", e: "2–5%", h: "90–100 HRM", m: "2.9–3.3 GPa",
    c: [["Base","Polymethyl Methacrylate"]],
    a: "Glazing, guards, light pipes, signage",
    eq: [["Trade Names","Plexiglas, Perspex, Lucite"],["ISO","PMMA"]]
  },
  hdpe: {
    t: "HDPE", u: "22–32 MPa", y: "20–28 MPa", e: "500–800%", h: "60–68 Shore D", m: "0.8–1.1 GPa",
    c: [["Base","High-Density Polyethylene"]],
    a: "Chemical tanks, pipes, cutting boards, liners",
    eq: [["ISO / ASTM","PE-HD, ASTM D4976"]]
  },
  nylon6: {
    t: "Nylon 6 (PA6)", u: "70–85 MPa", y: "50–75 MPa", e: "30–100%", h: "80–85 Shore D", m: "2.5–3.0 GPa",
    c: [["Base","Polyamide 6"]],
    a: "Gears, wear pads, pulleys, structural bushings",
    eq: [["ISO / Trade","PA6, Ertalon 6, Akulon"]]
  },
  peek: {
    t: "PEEK", u: "95–105 MPa", y: "90–100 MPa", e: "30–50%", h: "85–90 Shore D", m: "3.6–4.0 GPa",
    c: [["Base","Polyether Ether Ketone"]],
    a: "Aerospace, medical, high-temp seals and bearings",
    eq: [["Trade Names","Victrex PEEK, Ketron PEEK"],["ISO","PEEK"]]
  },
  pc: {
    t: "Polycarbonate (PC)", u: "60–70 MPa", y: "58–65 MPa", e: "80–120%", h: "70–80 HRM", m: "2.2–2.4 GPa",
    c: [["Base","Bisphenol-A Polycarbonate"]],
    a: "Machine guards, safety glazing, lenses",
    eq: [["Trade Names","Lexan, Makrolon"],["ISO","PC"]]
  },
  pp: {
    t: "Polypropylene (PP)", u: "30–38 MPa", y: "28–35 MPa", e: "100–400%", h: "70–75 Shore D", m: "1.3–1.6 GPa",
    c: [["Base","Polypropylene"]],
    a: "Chemical piping, tanks, hinges, packaging",
    eq: [["ISO / ASTM","PP-H / PP-C, ASTM D4101"]]
  },
  ptfe: {
    t: "PTFE / Teflon", u: "20–30 MPa", y: "10–15 MPa", e: "200–400%", h: "50–65 Shore D", m: "0.4–0.6 GPa",
    c: [["Base","Polytetrafluoroethylene"]],
    a: "Low-friction seals, gaskets, valve seats",
    eq: [["Trade Names","Teflon, Fluon, Hostaflon"],["ISO","PTFE"]]
  },
  pvc: {
    t: "PVC (Rigid)", u: "45–55 MPa", y: "40–50 MPa", e: "20–80%", h: "75–85 Shore D", m: "2.4–3.0 GPa",
    c: [["Base","Polyvinyl Chloride"]],
    a: "Conduits, water pipes, chemical ducting",
    eq: [["ISO / ASTM","PVC-U, uPVC, ASTM D1784"]]
  },
  uhmw: {
    t: "UHMW-PE", u: "35–45 MPa", y: "20–25 MPa", e: "300–500%", h: "60–66 Shore D", m: "0.6–0.9 GPa",
    c: [["Base","Ultra-High-MW Polyethylene"]],
    a: "Chute liners, conveyor wear strips, bearings",
    eq: [["Trade Names","Tivar, Polystone M, PE-1000"],["ISO","PE-UHMW"]]
  },

  // === POLYMERS: THERMOSETTING ===
  epoxy: {
    t: "Epoxy Resin (Unfilled)", u: "50–80 MPa", y: "—", e: "2–5%", h: "80–90 Shore D", m: "2.5–3.5 GPa",
    c: [["Base","Cross-linked Epoxide"]],
    a: "Adhesives, electrical potting, composite matrix",
    eq: [["ISO","EP (Thermoset Epoxy)"]]
  },
  phenolic: {
    t: "Phenolic / Bakelite", u: "40–60 MPa", y: "—", e: "<2%", h: "90–100 HRM", m: "5.5–7.5 GPa",
    c: [["Base","Phenol Formaldehyde"]],
    a: "Electrical insulators, handles, thermal blocks",
    eq: [["Trade / Standard","Bakelite, PF, NEMA XXX"]]
  },
  pu_rigid: {
    t: "Polyurethane (Rigid)", u: "40–65 MPa", y: "35–55 MPa", e: "10–50%", h: "70–85 Shore D", m: "1.5–2.5 GPa",
    c: [["Base","Cross-linked Urethane"]],
    a: "Jigs, tooling boards, impact blocks",
    eq: [["ISO","PUR (Rigid Polyurethane)"]]
  },

  // === POLYMERS: ELASTOMERS ===
  neoprene: {
    t: "Neoprene Rubber", u: "14–21 MPa", y: "—", e: "300–500%", h: "50–70 Shore A", m: "0.002–0.01 GPa",
    c: [["Base","Polychloroprene"]],
    a: "Gaskets, hoses, weather seals, mounts",
    eq: [["ISO / ASTM","CR (Chloroprene Rubber)"]]
  },
  nitrile: {
    t: "Nitrile Rubber (NBR)", u: "10–20 MPa", y: "—", e: "250–450%", h: "60–80 Shore A", m: "0.003–0.01 GPa",
    c: [["Base","Acrylonitrile Butadiene"]],
    a: "Oil-resistant O-rings, fuel hoses, seals",
    eq: [["ISO / ASTM","NBR, Buna-N"]]
  },
  silicone: {
    t: "Silicone Rubber", u: "5–10 MPa", y: "—", e: "200–600%", h: "40–70 Shore A", m: "0.001–0.005 GPa",
    c: [["Base","Polysiloxane"]],
    a: "High-temp seals, medical tubing, gaskets",
    eq: [["ISO / ASTM","VMQ, Silicone Elastomer"]]
  },
  natural_rubber: {
    t: "Natural Rubber", u: "17–28 MPa", y: "—", e: "400–700%", h: "40–70 Shore A", m: "0.001–0.005 GPa",
    c: [["Base","Polyisoprene"]],
    a: "Vibration mounts, tires, elastic bumpers",
    eq: [["ISO / ASTM","NR, cis-1,4-Polyisoprene"]]
  },

  // === CERAMICS ===
  glass: {
    t: "Soda-Lime Glass", u: "35–70 MPa", y: "—", e: "<0.1%", h: "5.5–6.5 Mohs", m: "70–74 GPa",
    c: [["SiO₂","~70–74"],["Na₂O","~12–15"],["CaO","~8–12"]],
    a: "Windows, containers, flat panels",
    eq: [["Standard","ASTM C1036, EN 572"]]
  },
  borosilicate: {
    t: "Borosilicate Glass", u: "40–80 MPa", y: "—", e: "<0.1%", h: "6.5–7 Mohs", m: "63–64 GPa",
    c: [["SiO₂","~80"],["B₂O₃","~13"],["Na₂O","~4"]],
    a: "Labware, sight glasses, high-temp optics",
    eq: [["Trade / Standard","Pyrex, Duran, ISO 3585"]]
  },
  concrete: {
    t: "Concrete / Cement", u: "2–5 MPa (Tens.)", y: "—", e: "<0.1%", h: "~5 Mohs", m: "25–35 GPa",
    c: [["Base","Cement + Aggregate + Water"]],
    a: "Foundations, slabs, structural beams",
    eq: [["Standard","IS 456 (M20–M30), EN 206 C25/30"]]
  },
  clay_brick: {
    t: "Clay Brick / Masonry", u: "1–3 MPa (Tens.)", y: "—", e: "<0.1%", h: "5–6 Mohs", m: "10–20 GPa",
    c: [["SiO₂","50–60"],["Al₂O₃","20–30"]],
    a: "Walls, masonry structures, facades",
    eq: [["Standard","IS 1077, ASTM C62"]]
  },
  refractory: {
    t: "Fireclay Refractory Brick", u: "2–4 MPa (Tens.)", y: "—", e: "<0.1%", h: "—", m: "15–30 GPa",
    c: [["SiO₂","50–70"],["Al₂O₃","25–45"]],
    a: "Furnace linings, kilns, incinerators",
    eq: [["Standard","IS 6, ASTM C27"]]
  },
  alumina: {
    t: "Alumina (Al₂O₃)", u: "200–300 MPa", y: "—", e: "<0.1%", h: "9 Mohs", m: "300–380 GPa",
    c: [["Al₂O₃","96–99.8"]],
    a: "Wear liners, insulators, abrasive media",
    eq: [["Standard","ASTM F1083 / DIN VDE 0335 C799"]]
  },
  sic: {
    t: "Silicon Carbide (SiC)", u: "250–400 MPa", y: "—", e: "<0.1%", h: "9.5 Mohs", m: "400–450 GPa",
    c: [["SiC","≥98"]],
    a: "Mechanical seals, abrasives, kiln furniture",
    eq: [["Standard","SSiC / RBSiC Technical Ceramic"]]
  },

  // === COMPOSITES ===
  cfrp: {
    t: "Carbon Fiber Composite (CFRP)", u: "600–1500 MPa", y: "—", e: "1–2%", h: "—", m: "70–150 GPa",
    c: [["Matrix","Epoxy/Polymer"],["Fiber","Carbon"]],
    a: "Aerospace, motorsport, lightweight booms",
    eq: [["Designation","CFRP, Carbon/Epoxy Laminate"]]
  },
  gfrp: {
    t: "Fiberglass (GFRP)", u: "200–600 MPa", y: "—", e: "1.5–3%", h: "—", m: "15–40 GPa",
    c: [["Matrix","Polyester/Epoxy"],["Fiber","E-Glass"]],
    a: "Boat hulls, tanks, enclosures, grating",
    eq: [["Designation","GFRP, FRP, E-Glass Laminate"]]
  },
  fr4: {
    t: "FR-4 / G10 Laminated Epoxy", u: "280–340 MPa", y: "—", e: "1–2%", h: "110 HRM", m: "20–24 GPa",
    c: [["Matrix","Epoxy"],["Fiber","Woven Glass"]],
    a: "PCBs, electrical insulation sheets, jigs",
    eq: [["Standard","NEMA FR-4 / G10, IEC EPGC202"]]
  },
  kevlar: {
    t: "Kevlar / Aramid Composite", u: "600–1000 MPa", y: "—", e: "2–4%", h: "—", m: "50–75 GPa",
    c: [["Matrix","Epoxy"],["Fiber","Aramid"]],
    a: "Ballistic panels, impact shields, aerospace",
    eq: [["Designation","AFRP, Aramid/Epoxy (Kevlar 49)"]]
  },
  concrete_comp: {
    t: "Polymer Concrete", u: "10–25 MPa", y: "—", e: "<0.5%", h: "—", m: "25–40 GPa",
    c: [["Matrix","Resin"],["Filler","Silica/Granite"]],
    a: "Machine bases, trench drains, vibration damping",
    eq: [["Designation","Mineral Casting, Epoxy Concrete"]]
  }
};

// === AUTO-UPGRADE MATERIAL PROPERTIES UI (NO index.html EDIT NEEDED) ===
(function () {
  let currentStressUnit = "MPa";
  let currentMatKey = "";

  function convertStress(str, toUnit) {
    if (!str || str === "—" || toUnit === "MPa") return str;
    if (str.includes("GPa")) {
      return str.replace(/[\d.]+/g, function (n) {
        return (parseFloat(n) * 145.038).toFixed(0);
      }).replace("GPa", "ksi");
    }
    if (str.includes("MPa")) {
      return str.replace(/[\d.]+/g, function (n) {
        return (parseFloat(n) * 0.145038).toFixed(1);
      }).replace("MPa", "ksi");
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
      if (to === "HRB") {
        if (hb > 240) return ">100 HRB (use HRC)";
        return Math.round(Math.min(100, Math.max(40, (hb - 45) / 1.9 + 18))) + " HRB";
      }
      if (to === "HRC") {
        if (hb < 226) return "<20 HRC (use HRB)";
        return Math.round((hb - 72) / 6.6) + " HRC";
      }
      return Math.round(hb) + " HB";
    }

    const hb1 = toHB(v1, src);
    if (v2 !== null) {
      const hb2 = toHB(v2, src);
      const out1 = fromHB(hb1, target).replace(" " + target, "");
      const out2 = fromHB(hb2, target);
      if (out1.includes("use ") || out2.includes("use ")) return out2;
      return out1 + "–" + out2;
    }
    return fromHB(hb1, target);
  }

  window.switchPropTab = function (tab) {
    document.getElementById("panelChem").style.display = tab === "chem" ? "block" : "none";
    document.getElementById("panelMech").style.display = tab === "mech" ? "block" : "none";
    document.getElementById("panelOther").style.display = tab === "other" ? "block" : "none";

    document.getElementById("tabBtnChem").classList.toggle("active", tab === "chem");
    document.getElementById("tabBtnMech").classList.toggle("active", tab === "mech");
    document.getElementById("tabBtnOther").classList.toggle("active", tab === "other");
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
    if (d.eq && d.eq.length) {
      eqBody.innerHTML = d.eq
        .map(function (r) {
          return `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`;
        })
        .join("");
    } else {
      eqBody.innerHTML = `<tr><td colspan="2" style="color:#64748b">No alternate designations listed for <strong>${d.t}</strong>.</td></tr>`;
    }

    document.getElementById("cChips").innerHTML = d.c
      .map(function (pair) {
        return `<div class="chip"><span>${pair[0]}</span><strong>${pair[1]}</strong></div>`;
      })
      .join("");

    window.updateMechTable();

    const densityOpt = document.querySelector(`#matSel option[data-k="${key}"]`);
    const densityVal = densityOpt && densityOpt.value !== "custom" ? `${densityOpt.value} kg/m³` : "See calculator";
    document.getElementById("oBody").innerHTML = `
      <tr><th>Density</th><td>${densityVal}</td></tr>
      <tr><th>Typical Applications</th><td>${d.a}</td></tr>
      <tr><th>Reference Note</th><td>Values are typical annealed/standard condition estimates. Verify against certified mill test reports (MTR).</td></tr>
    `;

    card.style.display = "block";
    window.switchPropTab("chem");
  };

  function upgradePropsSection() {
    const propsSection = document.getElementById("props");
    if (!propsSection) return;

    propsSection.innerHTML = `
      <div class="card">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
          <h1 style="margin:0">Material Properties & Equivalents</h1>
        </div>
        <p>Select a material grade to view its worldwide alternate designations, chemical composition, mechanical properties, and physical data.</p>

        <div class="fg" style="max-width:460px;margin-bottom:16px">
          <label for="propMatSel">Select Material Grade</label>
          <select id="propMatSel" onchange="renderStandaloneProps()"></select>
        </div>

        <div id="propCard" style="display:none">
          <div class="p-head" style="border-bottom:2px solid #cbd5e1;padding-bottom:10px;margin-bottom:14px">
            <div>
              <span style="font-size:.75rem;font-weight:700;text-transform:uppercase;color:#1d4ed8;display:block">Selected Material Grade</span>
              <h2 id="pTitle" style="margin:0;font-size:1.35rem;color:#0f172a"></h2>
            </div>
          </div>

          <div class="p-box" style="margin-bottom:16px">
            <h3 style="margin-bottom:8px">Alternate Material Designations (Worldwide Equivalents)</h3>
            <div style="overflow-x:auto">
              <table>
                <thead>
                  <tr><th>Country / Standard</th><th>Equivalent Designation</th></tr>
                </thead>
                <tbody id="eqBody"></tbody>
              </table>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
            <button type="button" class="s-btn active" id="tabBtnChem" onclick="switchPropTab('chem')" style="min-width:155px;padding:9px 14px">Chemical Properties</button>
            <button type="button" class="s-btn" id="tabBtnMech" onclick="switchPropTab('mech')" style="min-width:165px;padding:9px 14px">Mechanical Properties</button>
            <button type="button" class="s-btn" id="tabBtnOther" onclick="switchPropTab('other')" style="min-width:140px;padding:9px 14px">Other Properties</button>
          </div>

          <div id="panelChem" class="p-box">
            <h3>Chemical Composition (wt %)</h3>
            <div class="chips" id="cChips"></div>
          </div>

          <div id="panelMech" class="p-box" style="display:none">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
              <h3 style="margin:0">Mechanical Properties</h3>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <div style="display:flex;border:1px solid #cbd5e1;border-radius:6px;overflow:hidden">
                  <button type="button" id="btnMPa" class="s-btn active" onclick="setStressUnit('MPa')" style="border:none;border-radius:0;padding:5px 12px;font-size:.82rem">MPa</button>
                  <button type="button" id="btnKsi" class="s-btn" onclick="setStressUnit('ksi')" style="border:none;border-radius:0;padding:5px 12px;font-size:.82rem">ksi</button>
                </div>
                <div style="display:flex;align-items:center;gap:6px">
                  <label for="hardScale" style="margin:0;font-size:.8rem;white-space:nowrap">Hardness:</label>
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

          <div id="panelOther" class="p-box" style="display:none">
            <h3>Other Properties & Applications</h3>
            <table><tbody id="oBody"></tbody></table>
          </div>
        </div>
      </div>
    `;

    const sel = document.getElementById("propMatSel");
    if (sel && typeof M !== "undefined") {
      sel.innerHTML = '<option value="">-- Choose a Material --</option>';
      Object.keys(M).forEach(function (key) {
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = M[key].t;
        sel.appendChild(opt);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", upgradePropsSection);
  } else {
    upgradePropsSection();
  }
})();
