const M = {
  // === METALS: CARBON STEEL ===
  aisi1020: { t: "AISI 1020 Carbon Steel", u: "420 MPa", y: "350 MPa", e: "15–25%", h: "121 HB", m: "205 GPa", c: [["Fe","Bal."],["C","0.18–0.23"],["Mn","0.30–0.60"],["P","≤0.04"],["S","≤0.05"]], a: "Pins, bushings, shafts, light structural parts" },
  aisi1045: { t: "AISI 1045 Carbon Steel", u: "565–625 MPa", y: "310–450 MPa", e: "12–16%", h: "163–207 HB", m: "205 GPa", c: [["Fe","Bal."],["C","0.43–0.50"],["Mn","0.60–0.90"],["P","≤0.04"],["S","≤0.05"]], a: "Axles, gears, bolts, crankshafts, shafts" },
  a36: { t: "ASTM A36 Mild Steel", u: "400–550 MPa", y: "250 MPa", e: "20–23%", h: "119–162 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.26"],["Mn","0.60–0.90"],["Si","≤0.40"],["P","≤0.04"],["S","≤0.05"]], a: "Structural beams, plates, welded frames, bridges" },
  a516g70: { t: "ASTM A516 Grade 70", u: "485–620 MPa", y: "260 MPa", e: "17–21%", h: "137–187 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.28"],["Mn","0.85–1.20"],["Si","0.15–0.40"],["P","≤0.035"],["S","≤0.035"]], a: "Pressure vessels, boilers, storage tanks" },

  // === METALS: LOW-ALLOY STEEL ===
  a4130: { t: "AISI 4130 (Chromoly)", u: "560–750 MPa", y: "435–585 MPa", e: "18–21%", h: "156–217 HB", m: "205 GPa", c: [["Fe","Bal."],["C","0.28–0.33"],["Cr","0.80–1.10"],["Mo","0.15–0.25"],["Mn","0.40–0.60"],["Si","0.15–0.35"]], a: "Aerospace tubing, roll cages, hydraulic fittings" },
  "42crmo4": { t: "AISI 4140 / 42CrMo4", u: "655–1100 MPa", y: "415–900 MPa", e: "12–25%", h: "197–311 HB", m: "205 GPa", c: [["Fe","Bal."],["C","0.38–0.43"],["Cr","0.80–1.10"],["Mo","0.15–0.25"],["Mn","0.75–1.00"],["Si","0.15–0.35"]], a: "Heavy-duty shafts, gears, spindles, fasteners" },
  a242: { t: "ASTM A242 Weathering Steel", u: "480 MPa", y: "345 MPa", e: "18–21%", h: "~140 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.15"],["Mn","≤1.00"],["P","≤0.15"],["Cu","≥0.20"],["S","≤0.05"]], a: "Bridges, exposed structural steel, freight cars" },
  a302a: { t: "ASTM A302 Grade A", u: "515–655 MPa", y: "310 MPa", e: "15–19%", h: "149–197 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.20"],["Mn","0.95–1.30"],["Mo","0.45–0.60"],["Si","0.15–0.40"]], a: "Welded boilers and pressure vessels" },
  a302c: { t: "ASTM A302 Grade C", u: "550–690 MPa", y: "345 MPa", e: "17–20%", h: "163–207 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.20"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]], a: "Nuclear and high-pressure vessel plates" },
  a514: { t: "ASTM A514 (T-1 Steel)", u: "760–895 MPa", y: "690 MPa", e: "16–18%", h: "235–293 HB", m: "205 GPa", c: [["Fe","Bal."],["C","0.12–0.21"],["Mn","0.70–1.00"],["Cr","0.40–0.65"],["Mo","0.15–0.25"],["B","0.0005–0.005"]], a: "Crane booms, mining dump beds, heavy machinery" },
  a517f: { t: "ASTM A517 Grade F", u: "795–930 MPa", y: "690 MPa", e: "16%", h: "235–293 HB", m: "205 GPa", c: [["Fe","Bal."],["C","0.10–0.20"],["Ni","0.70–1.00"],["Cr","0.40–0.65"],["Mo","0.40–0.60"],["Cu","0.15–0.50"]], a: "High-strength welded pressure vessels" },
  a533c1: { t: "ASTM A533 Class 1", u: "550–690 MPa", y: "345 MPa", e: "18%", h: "~170 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.25"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]], a: "Quenched & tempered pressure vessel shells" },
  a533c2: { t: "ASTM A533 Class 2", u: "620–795 MPa", y: "485 MPa", e: "16%", h: "~200 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.25"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]], a: "High-strength pressure vessel plates" },
  a533c3: { t: "ASTM A533 Class 3", u: "690–860 MPa", y: "570 MPa", e: "16%", h: "~220 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.25"],["Mn","1.15–1.50"],["Ni","0.40–0.70"],["Mo","0.45–0.60"],["Si","0.15–0.40"]], a: "Reactor vessels, thick-wall pressure plates" },
  a572g50: { t: "ASTM A572 Grade 50", u: "450 MPa", y: "345 MPa", e: "18–21%", h: "~135 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.23"],["Mn","≤1.35"],["Si","≤0.40"],["P","≤0.04"],["S","≤0.05"]], a: "Bridges, buildings, transmission towers" },
  a588: { t: "ASTM A588 Weathering", u: "485 MPa", y: "345 MPa", e: "18–21%", h: "~145 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.19"],["Mn","0.80–1.25"],["Cr","0.40–0.65"],["Cu","0.25–0.40"],["Ni","≤0.40"]], a: "Unpainted outdoor bridges and architectural structures" },
  a633e: { t: "ASTM A633 Grade E", u: "550–690 MPa", y: "415 MPa", e: "18–23%", h: "~170 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.22"],["Mn","1.15–1.50"],["Si","0.15–0.50"],["V","0.04–0.11"],["N","0.01–0.03"]], a: "Low-temperature offshore and structural plates" },
  a656g50: { t: "ASTM A656 Grade 50", u: "415 MPa", y: "345 MPa", e: "20%", h: "~125 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["P","≤0.025"],["S","≤0.03"]], a: "Truck frames, cranes, railcars" },
  a656g60: { t: "ASTM A656 Grade 60", u: "485 MPa", y: "415 MPa", e: "17%", h: "~145 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["V","0.01–0.15"]], a: "Heavy vehicle chassis and booms" },
  a656g70: { t: "ASTM A656 Grade 70", u: "550 MPa", y: "485 MPa", e: "14%", h: "~165 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["V","0.01–0.15"]], a: "High-strength agricultural and mobile equipment" },
  a656g80: { t: "ASTM A656 Grade 80", u: "620 MPa", y: "550 MPa", e: "12%", h: "~185 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["Nb","≤0.10"]], a: "Lightweight structural booms and trailers" },
  a656g100: { t: "ASTM A656 Grade 100", u: "760 MPa", y: "690 MPa", e: "12%", h: "~225 HB", m: "200 GPa", c: [["Fe","Bal."],["C","≤0.18"],["Mn","≤1.65"],["Si","≤0.60"],["Nb","≤0.10"]], a: "Ultra-high-strength structural fabrications" },
  a710a: { t: "ASTM A710 Grade A", u: "550–620 MPa", y: "450–515 MPa", e: "20%", h: "~180 HB", m: "205 GPa", c: [["Fe","Bal."],["C","≤0.07"],["Ni","0.70–1.00"],["Cu","1.00–1.30"],["Cr","0.60–0.90"],["Mo","0.15–0.25"]], a: "Naval hulls, offshore platforms, cold-climate structures" },
  hy80: { t: "HY-80 Naval Steel", u: "620–725 MPa", y: "550–690 MPa", e: "18–20%", h: "200–240 HB", m: "207 GPa", c: [["Fe","Bal."],["C","≤0.18"],["Ni","2.00–3.25"],["Cr","1.00–1.80"],["Mo","0.20–0.60"],["Mn","0.10–0.40"]], a: "Submarine pressure hulls, naval shipbuilding" },
  hy100: { t: "HY-100 Naval Steel", u: "760–860 MPa", y: "690–825 MPa", e: "16–18%", h: "235–275 HB", m: "207 GPa", c: [["Fe","Bal."],["C","≤0.20"],["Ni","2.25–3.50"],["Cr","1.00–1.80"],["Mo","0.20–0.60"],["Mn","0.10–0.40"]], a: "Deep-diving vessels, high-toughness naval hulls" },

  // === METALS: TOOL STEEL ===
  d2: { t: "AISI D2 (1.2379) Tool Steel", u: "1730 MPa", y: "1520 MPa", e: "1–3%", h: "58–62 HRC", m: "210 GPa", c: [["Fe","Bal."],["C","1.40–1.60"],["Cr","11.0–13.0"],["Mo","0.70–1.20"],["V","≤1.10"]], a: "Blanking dies, punches, shear blades, slitting knives" },
  o1: { t: "AISI O1 Oil-Hardening", u: "1500–1900 MPa", y: "1200 MPa", e: "2–5%", h: "57–62 HRC", m: "214 GPa", c: [["Fe","Bal."],["C","0.85–1.00"],["Mn","1.00–1.40"],["Cr","0.40–0.60"],["W","0.40–0.60"]], a: "Gauges, taps, reamers, precision dies" },
  a2: { t: "AISI A2 Air-Hardening", u: "1650 MPa", y: "1380 MPa", e: "2–4%", h: "57–62 HRC", m: "203 GPa", c: [["Fe","Bal."],["C","0.95–1.05"],["Cr","4.75–5.50"],["Mo","0.90–1.40"],["V","0.15–0.50"]], a: "Forming dies, punches, trim dies, rolls" },
  h13: { t: "AISI H13 Hot-Work Steel", u: "1200–1590 MPa", y: "1000–1380 MPa", e: "9–13%", h: "45–52 HRC", m: "210 GPa", c: [["Fe","Bal."],["C","0.32–0.45"],["Cr","4.75–5.50"],["Mo","1.10–1.75"],["Si","0.80–1.20"],["V","0.80–1.20"]], a: "Die casting molds, extrusion dies, forging tools" },
  m2: { t: "AISI M2 High-Speed Steel", u: "2200 MPa", y: "1900 MPa", e: "1–2%", h: "62–66 HRC", m: "207 GPa", c: [["Fe","Bal."],["C","0.78–1.05"],["W","5.50–6.75"],["Mo","4.50–5.50"],["Cr","3.75–4.50"],["V","1.75–2.20"]], a: "Drill bits, end mills, broaches, cutting tools" },
  s7: { t: "AISI S7 Shock-Resisting", u: "1500–1900 MPa", y: "1380 MPa", e: "7–10%", h: "54–58 HRC", m: "205 GPa", c: [["Fe","Bal."],["C","0.45–0.55"],["Cr","3.00–3.50"],["Mo","1.30–1.80"],["Mn","0.20–0.90"]], a: "Chisels, impact punches, hammer dies" },

  // === METALS: STAINLESS STEEL ===
  ss201: { t: "AISI 201 Stainless Steel", u: "655–790 MPa", y: "310–380 MPa", e: "40–55%", h: "≤95 HRB", m: "197 GPa", c: [["Fe","Bal."],["Cr","16.0–18.0"],["Mn","5.5–7.5"],["Ni","3.5–5.5"],["C","≤0.15"],["N","≤0.25"]], a: "Cookware, sinks, trim, hose clamps" },
  ss202: { t: "AISI 202 Stainless Steel", u: "515–680 MPa", y: "275 MPa", e: "40%", h: "≤217 HB", m: "197 GPa", c: [["Fe","Bal."],["Cr","17.0–19.0"],["Mn","7.5–10.0"],["Ni","4.0–6.0"],["C","≤0.15"],["N","≤0.25"]], a: "Kitchen equipment, architectural trim, automotive" },
  ss302: { t: "AISI 302 Stainless Steel", u: "515–620 MPa", y: "205–275 MPa", e: "40–50%", h: "≤92 HRB", m: "193 GPa", c: [["Fe","Bal."],["Cr","17.0–19.0"],["Ni","8.0–10.0"],["Mn","≤2.0"],["C","≤0.15"]], a: "Springs, wire forms, fasteners, washers" },
  ss304: { t: "AISI 304 Stainless Steel", u: "515–620 MPa", y: "205–240 MPa", e: "40–50%", h: "≤92 HRB", m: "193 GPa", c: [["Fe","Bal."],["Cr","18.0–20.0"],["Ni","8.0–10.5"],["Mn","≤2.0"],["Si","≤0.75"],["C","≤0.08"]], a: "Food processing, tanks, piping, general fabrication" },
  x2crni189: { t: "AISI 304L Stainless Steel", u: "485–580 MPa", y: "170–210 MPa", e: "40–50%", h: "≤92 HRB", m: "193 GPa", c: [["Fe","Bal."],["Cr","18.0–20.0"],["Ni","8.0–12.0"],["Mn","≤2.0"],["C","≤0.03"]], a: "Welded chemical tanks, heat exchangers, brewing" },
  ss316: { t: "AISI 316 Stainless Steel", u: "515–620 MPa", y: "205–240 MPa", e: "40–50%", h: "≤95 HRB", m: "193 GPa", c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","10.0–14.0"],["Mo","2.0–3.0"],["Mn","≤2.0"],["C","≤0.08"]], a: "Marine hardware, chemical piping, pharmaceutical" },
  x2crnimo17122: { t: "AISI 316L Stainless Steel", u: "485–580 MPa", y: "170–220 MPa", e: "40–50%", h: "≤95 HRB", m: "193 GPa", c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","10.0–14.0"],["Mo","2.0–3.0"],["C","≤0.03"]], a: "Welded marine, offshore, medical implants, chemical" },
  ss405: { t: "AISI 405 Ferritic SS", u: "415–485 MPa", y: "170–275 MPa", e: "20–30%", h: "≤88 HRB", m: "200 GPa", c: [["Fe","Bal."],["Cr","11.5–14.5"],["Al","0.10–0.30"],["C","≤0.08"],["Mn","≤1.0"]], a: "Steam nozzles, annealing boxes, partitions" },
  ss410: { t: "AISI 410 Martensitic SS", u: "485–1000 MPa", y: "275–800 MPa", e: "12–25%", h: "155–300 HB", m: "200 GPa", c: [["Fe","Bal."],["Cr","11.5–13.5"],["Mn","≤1.0"],["Si","≤1.0"],["C","≤0.15"]], a: "Valves, pump shafts, turbine blades, cutlery" },
  ss430: { t: "AISI 430 Ferritic SS", u: "450–515 MPa", y: "205–310 MPa", e: "22–30%", h: "≤89 HRB", m: "200 GPa", c: [["Fe","Bal."],["Cr","16.0–18.0"],["Mn","≤1.0"],["Si","≤1.0"],["C","≤0.12"]], a: "Appliance panels, automotive trim, flue liners" },
  ss446: { t: "AISI 446 Ferritic SS", u: "515–585 MPa", y: "310–345 MPa", e: "20–25%", h: "≤95 HRB", m: "200 GPa", c: [["Fe","Bal."],["Cr","23.0–27.0"],["Mn","≤1.5"],["Si","≤1.0"],["C","≤0.20"],["N","≤0.25"]], a: "Furnace parts, kiln liners, thermocouple protection" },
  ss155ph: { t: "15-5PH Stainless Steel", u: "1000–1310 MPa", y: "860–1170 MPa", e: "10–14%", h: "33–44 HRC", m: "196 GPa", c: [["Fe","Bal."],["Cr","14.0–15.5"],["Ni","3.5–5.5"],["Cu","2.5–4.5"],["Nb","0.15–0.45"],["C","≤0.07"]], a: "Aerospace fittings, shafts, valves, gears" },
  ss174ph: { t: "17-4PH Stainless Steel", u: "930–1310 MPa", y: "725–1170 MPa", e: "10–16%", h: "30–44 HRC", m: "196 GPa", c: [["Fe","Bal."],["Cr","15.0–17.5"],["Ni","3.0–5.0"],["Cu","3.0–5.0"],["Nb","0.15–0.45"],["C","≤0.07"]], a: "Turbine parts, pump shafts, aerospace, oilfield" },
  ss177ph: { t: "17-7PH Stainless Steel", u: "1240–1550 MPa", y: "1030–1400 MPa", e: "6–10%", h: "38–46 HRC", m: "204 GPa", c: [["Fe","Bal."],["Cr","16.0–18.0"],["Ni","6.5–7.75"],["Al","0.75–1.50"],["C","≤0.09"]], a: "Aerospace springs, washers, diaphragms" },
  a286: { t: "Alloy A-286 (Superalloy)", u: "965–1050 MPa", y: "620–700 MPa", e: "15–20%", h: "277–321 HB", m: "201 GPa", c: [["Fe","Bal."],["Ni","24.0–27.0"],["Cr","13.5–16.0"],["Ti","1.9–2.35"],["Mo","1.0–1.5"]], a: "Jet engine fasteners, gas turbines, cryogenic" },
  ss2205: { t: "Alloy 2205 Duplex SS", u: "620–800 MPa", y: "450–550 MPa", e: "25–30%", h: "≤293 HB", m: "200 GPa", c: [["Fe","Bal."],["Cr","22.0–23.0"],["Ni","4.5–6.5"],["Mo","3.0–3.5"],["N","0.14–0.20"],["C","≤0.03"]], a: "Offshore oil & gas, desalination, chemical vessels" },
  f255: { t: "Ferralium 255 Super Duplex", u: "760–860 MPa", y: "550–620 MPa", e: "15–25%", h: "≤297 HB", m: "205 GPa", c: [["Fe","Bal."],["Cr","24.0–27.0"],["Ni","4.5–6.5"],["Mo","2.9–3.9"],["Cu","1.5–2.5"],["N","0.10–0.25"]], a: "Seawater pumps, marine shafts, chemical valves" },

  // === METALS: CAST IRON ===
  g1800: { t: "ASTM A159 G1800 Grey Iron", u: "125 MPa", y: "—", e: "<1%", h: "≤187 HB", m: "66–97 GPa", c: [["Fe","Bal."],["C","3.4–3.7"],["Si","2.3–2.8"],["Mn","0.5–0.8"]], a: "Low-stress housings, counterweights, covers" },
  g2500: { t: "ASTM A159 G2500 Grey Iron", u: "172 MPa", y: "—", e: "<1%", h: "170–229 HB", m: "83–103 GPa", c: [["Fe","Bal."],["C","3.2–3.5"],["Si","2.0–2.4"],["Mn","0.6–0.9"]], a: "Engine blocks, clutch plates, pump bodies" },
  g3000: { t: "ASTM A159 G3000 Grey Iron", u: "207 MPa", y: "—", e: "<1%", h: "187–241 HB", m: "90–113 GPa", c: [["Fe","Bal."],["C","3.1–3.4"],["Si","1.9–2.3"],["Mn","0.6–0.9"]], a: "Brake drums, cylinder liners, flywheels" },
  g3500: { t: "ASTM A159 G3500 Grey Iron", u: "241 MPa", y: "—", e: "<1%", h: "207–255 HB", m: "100–120 GPa", c: [["Fe","Bal."],["C","3.0–3.3"],["Si","1.8–2.2"],["Mn","0.6–0.9"]], a: "Heavy diesel engine blocks, gears, hydraulic valves" },
  g4000: { t: "ASTM A159 G4000 Grey Iron", u: "276 MPa", y: "—", e: "<1%", h: "217–269 HB", m: "110–138 GPa", c: [["Fe","Bal."],["C","3.0–3.3"],["Si","1.8–2.1"],["Mn","0.7–1.0"]], a: "High-load camshafts, diesel cylinders, dies" },
  a536_60: { t: "ASTM A536 60-40-18 Ductile", u: "414 MPa", y: "276 MPa", e: "18%", h: "143–187 HB", m: "165 GPa", c: [["Fe","Bal."],["C","3.5–3.8"],["Si","2.2–2.8"],["Mg","0.03–0.06"]], a: "Valves, fittings, shock-resistant housings" },
  a536_65: { t: "ASTM A536 65-45-12 Ductile", u: "448 MPa", y: "310 MPa", e: "12%", h: "156–217 HB", m: "165 GPa", c: [["Fe","Bal."],["C","3.5–3.8"],["Si","2.2–2.8"],["Mg","0.03–0.06"]], a: "Machine frames, automotive brackets, piping" },
  a536_80: { t: "ASTM A536 80-55-06 Ductile", u: "552 MPa", y: "379 MPa", e: "6%", h: "187–255 HB", m: "169 GPa", c: [["Fe","Bal."],["C","3.5–3.8"],["Si","2.0–2.6"],["Mn","0.3–0.7"],["Mg","0.03–0.06"]], a: "Crankshafts, heavy gears, hydraulic cylinders" },
  a536_100: { t: "ASTM A536 100-70-03 Ductile", u: "689 MPa", y: "483 MPa", e: "3%", h: "241–302 HB", m: "172 GPa", c: [["Fe","Bal."],["C","3.4–3.7"],["Si","2.0–2.6"],["Mn","0.4–0.8"],["Mg","0.03–0.06"]], a: "High-strength gears, pinions, wear parts" },
  a536_120: { t: "ASTM A536 120-90-02 Ductile", u: "827 MPa", y: "621 MPa", e: "2%", h: "269–331 HB", m: "172 GPa", c: [["Fe","Bal."],["C","3.4–3.7"],["Si","2.0–2.6"],["Mn","0.5–0.9"],["Mg","0.03–0.06"]], a: "Extreme wear gears, rollers, tooling dies" },

  // === METALS: ALUMINUM ALLOYS ===
  al2014: { t: "Aluminum 2014", u: "483 MPa", y: "414 MPa", e: "13%", h: "135 HB", m: "73 GPa", c: [["Al","Bal."],["Cu","3.9–5.0"],["Si","0.5–1.2"],["Mn","0.4–1.2"],["Mg","0.2–0.8"]], a: "Aerospace structural components, forgings" },
  al2024: { t: "Aluminum 2024", u: "469 MPa", y: "324 MPa", e: "19%", h: "120 HB", m: "73 GPa", c: [["Al","Bal."],["Cu","3.8–4.9"],["Mg","1.2–1.8"],["Mn","0.3–0.9"]], a: "Aircraft wings, fuselages, fasteners" },
  al5052: { t: "Aluminum 5052", u: "228 MPa", y: "193 MPa", e: "12%", h: "60 HB", m: "70 GPa", c: [["Al","Bal."],["Mg","2.2–2.8"],["Cr","0.15–0.35"]], a: "Marine sheet, fuel tanks, enclosures" },
  al5083: { t: "Aluminum 5083", u: "317 MPa", y: "228 MPa", e: "16%", h: "87 HB", m: "71 GPa", c: [["Al","Bal."],["Mg","4.0–4.9"],["Mn","0.4–1.0"],["Cr","0.05–0.25"]], a: "Ship hulls, cryogenic vessels, railcars" },
  al6061: { t: "Aluminum 6061", u: "310 MPa", y: "276 MPa", e: "12–17%", h: "95 HB", m: "69 GPa", c: [["Al","Bal."],["Mg","0.8–1.2"],["Si","0.4–0.8"],["Cu","0.15–0.4"],["Cr","0.04–0.35"]], a: "Structural frames, bicycle frames, CNC parts" },
  al7075: { t: "Aluminum 7075", u: "572 MPa", y: "503 MPa", e: "11%", h: "150 HB", m: "72 GPa", c: [["Al","Bal."],["Zn","5.1–6.1"],["Mg","2.1–2.9"],["Cu","1.2–2.0"],["Cr","0.18–0.28"]], a: "Aerospace fittings, high-stress shafts, molds" },

  // === METALS: NICKEL ALLOYS ===
  hc276: { t: "Hastelloy C-276", u: "790 MPa", y: "355 MPa", e: "40%", h: "≤100 HRB", m: "205 GPa", c: [["Ni","Bal."],["Mo","15–17"],["Cr","14.5–16.5"],["Fe","4–7"],["W","3–4.5"]], a: "Severe acid/chemical processing, scrubbers" },
  in625: { t: "Inconel 625", u: "827–965 MPa", y: "414–517 MPa", e: "30–50%", h: "175–240 HB", m: "208 GPa", c: [["Ni","≥58"],["Cr","20–23"],["Mo","8–10"],["Nb","3.15–4.15"],["Fe","≤5"]], a: "Offshore, exhaust systems, chemical reactors" },
  in686: { t: "Inconel 686", u: "750 MPa", y: "365 MPa", e: "45%", h: "≤100 HRB", m: "205 GPa", c: [["Ni","Bal."],["Cr","19–23"],["Mo","15–17"],["W","3–4.4"]], a: "FGD scrubbers, highly corrosive chemical plants" },
  in718: { t: "Inconel 718", u: "1240–1375 MPa", y: "1030–1100 MPa", e: "12–20%", h: "330–370 HB", m: "200 GPa", c: [["Ni","50–55"],["Cr","17–21"],["Fe","Bal."],["Nb","4.75–5.5"],["Mo","2.8–3.3"]], a: "Gas turbines, rocket engines, aerospace fasteners" },
  in725: { t: "Inconel 725", u: "1140–1240 MPa", y: "827–900 MPa", e: "20–30%", h: "36–40 HRC", m: "204 GPa", c: [["Ni","55–59"],["Cr","19–22.5"],["Mo","7–9.5"],["Nb","2.75–4.0"]], a: "Sour gas wellhead components, marine fasteners" },
  m400: { t: "Monel 400", u: "550–620 MPa", y: "240–345 MPa", e: "35–45%", h: "110–150 HB", m: "179 GPa", c: [["Ni","≥63"],["Cu","28–34"],["Fe","≤2.5"],["Mn","≤2.0"]], a: "Seawater valves, marine shafts, acid piping" },
  mk500: { t: "Monel K-500", u: "965–1100 MPa", y: "690–790 MPa", e: "20%", h: "270–320 HB", m: "179 GPa", c: [["Ni","≥63"],["Cu","27–33"],["Al","2.3–3.15"],["Ti","0.35–0.85"]], a: "Pump shafts, oil well drill collars, marine springs" },

  // === METALS: COPPER ALLOYS ===
  cuni7030: { t: "70/30 Copper-Nickel", u: "379–480 MPa", y: "125–200 MPa", e: "30–45%", h: "75–120 HB", m: "152 GPa", c: [["Cu","Bal."],["Ni","29–33"],["Fe","0.4–1.0"],["Mn","≤1.0"]], a: "Marine condensers, heat exchangers, saltwater piping" },
  cuni9010: { t: "90/10 Copper-Nickel", u: "303–380 MPa", y: "105–150 MPa", e: "30–45%", h: "60–100 HB", m: "135 GPa", c: [["Cu","Bal."],["Ni","9–11"],["Fe","1.0–1.8"],["Mn","≤1.0"]], a: "Shipbuilding seawater lines, offshore cooling" },
  albrz: { t: "Aluminum Bronze", u: "585–690 MPa", y: "275–345 MPa", e: "15–25%", h: "150–190 HB", m: "115 GPa", c: [["Cu","Bal."],["Al","8.5–11"],["Fe","2–4"],["Ni","≤1.0"]], a: "Bearings, bushings, propellers, wear plates" },
  becu: { t: "Beryllium Copper", u: "690–1310 MPa", y: "515–1140 MPa", e: "3–15%", h: "20–42 HRC", m: "131 GPa", c: [["Cu","Bal."],["Be","1.8–2.0"],["Co/Ni","0.2–0.6"]], a: "Non-sparking tools, electrical springs, connectors" },
  nab632: { t: "Nickel Aluminum Bronze C63200", u: "620–725 MPa", y: "275–380 MPa", e: "15–20%", h: "180–210 HB", m: "117 GPa", c: [["Cu","Bal."],["Al","8.5–9.5"],["Ni","4–4.8"],["Fe","3.5–4.3"],["Mn","1.2–2.0"]], a: "Submarine valves, marine propellers, landing gear" },
  c110: { t: "Pure Copper C110 (ETP)", u: "220–345 MPa", y: "69–310 MPa", e: "10–45%", h: "40–85 HRB", m: "117 GPa", c: [["Cu","≥99.90"],["O","≤0.04"]], a: "Electrical busbars, wiring, heat sinks, gaskets" },
  c360: { t: "Brass C360 (Free-Cutting)", u: "338–469 MPa", y: "124–310 MPa", e: "15–53%", h: "60–78 HRB", m: "97 GPa", c: [["Cu","60–63"],["Zn","Bal."],["Pb","2.5–3.7"],["Fe","≤0.35"]], a: "Fittings, valves, gears, screw-machine parts" },

  // === METALS: TITANIUM ALLOYS ===
  ti2: { t: "Titanium CP Grade 2", u: "345 MPa", y: "275 MPa", e: "20%", h: "145–200 HB", m: "105 GPa", c: [["Ti","Bal."],["O","≤0.25"],["Fe","≤0.30"],["C","≤0.08"]], a: "Chemical exchangers, marine, medical tubing" },
  ti5al: { t: "Ti-5Al-2.5Sn (Grade 6)", u: "790–860 MPa", y: "760–810 MPa", e: "10–15%", h: "~300 HB", m: "110 GPa", c: [["Ti","Bal."],["Al","4.0–6.0"],["Sn","2.0–3.0"],["Fe","≤0.50"]], a: "Cryogenic tanks, jet engine casings" },
  ti64: { t: "Ti-6Al-4V Grade 5", u: "950–1000 MPa", y: "880–910 MPa", e: "10–14%", h: "33–36 HRC", m: "114 GPa", c: [["Ti","Bal."],["Al","5.5–6.75"],["V","3.5–4.5"],["Fe","≤0.40"]], a: "Aerospace airframes, turbine blades, motorsport" },
  ti23: { t: "Ti-6Al-4V ELI Grade 23", u: "860–900 MPa", y: "795–830 MPa", e: "10–15%", h: "30–34 HRC", m: "114 GPa", c: [["Ti","Bal."],["Al","5.5–6.5"],["V","3.5–4.5"],["O","≤0.13"]], a: "Surgical implants, cryogenic aerospace vessels" },
  ti32: { t: "Ti-5-1-1-1 Grade 32", u: "850–930 MPa", y: "760–830 MPa", e: "10–15%", h: "~310 HB", m: "107 GPa", c: [["Ti","Bal."],["Al","4.5–5.5"],["Sn","0.6–1.4"],["Zr","0.6–1.4"],["V","0.6–1.4"],["Mo","0.6–1.2"]], a: "Marine structural plates, deep-sea applications" },

  // === OTHER COMMON METALS ===
  mg_az31: { t: "Magnesium AZ31B", u: "260 MPa", y: "200 MPa", e: "15%", h: "49 HB", m: "45 GPa", c: [["Mg","Bal."],["Al","2.5–3.5"],["Zn","0.6–1.4"],["Mn","0.2–1.0"]], a: "Lightweight housings, aerospace, portable electronics" },
  zinc: { t: "Zinc (Pure / Sheet)", u: "100–200 MPa", y: "70–140 MPa", e: "15–50%", h: "30–40 HB", m: "108 GPa", c: [["Zn","≥99.9"]], a: "Galvanizing, roofing, die-cast hardware" },
  lead: { t: "Lead (Pure)", u: "12–18 MPa", y: "6–10 MPa", e: "30–50%", h: "~4 HB", m: "16 GPa", c: [["Pb","≥99.9"]], a: "Radiation shielding, ballasts, acoustic dampening" },
  tin: { t: "Tin (Pure)", u: "15–20 MPa", y: "10 MPa", e: "40–50%", h: "~5 HB", m: "50 GPa", c: [["Sn","≥99.9"]], a: "Solders, protective coatings, food-grade plating" },
  tungsten: { t: "Tungsten", u: "550–1500 MPa", y: "550–750 MPa", e: "1–3%", h: "350–400 HB", m: "411 GPa", c: [["W","≥99.9"]], a: "Counterweights, radiation shields, TIG electrodes" },
  silver: { t: "Silver (Pure)", u: "125–170 MPa", y: "55 MPa", e: "40–50%", h: "25–30 HB", m: "83 GPa", c: [["Ag","≥99.9"]], a: "Electrical contacts, thermal pads, brazing" },
  gold: { t: "Gold (Pure)", u: "120–130 MPa", y: "40 MPa", e: "45%", h: "20–25 HB", m: "79 GPa", c: [["Au","≥99.9"]], a: "Electronics connectors, aerospace reflective coatings" },

  // === POLYMERS: THERMOPLASTICS ===
  pom: { t: "Acetal / Delrin (POM)", u: "65–70 MPa", y: "62–68 MPa", e: "25–40%", h: "80–85 Shore D", m: "2.8–3.1 GPa", c: [["Base","Polyoxymethylene"]], a: "Precision gears, bushings, rollers, valve parts" },
  abs: { t: "ABS Plastic", u: "40–46 MPa", y: "35–42 MPa", e: "10–30%", h: "100–110 HRR", m: "2.0–2.4 GPa", c: [["Base","Acrylonitrile Butadiene Styrene"]], a: "Enclosures, housings, automotive trim, 3D printing" },
  pmma: { t: "Acrylic (PMMA)", u: "65–75 MPa", y: "60 MPa", e: "2–5%", h: "90–100 HRM", m: "2.9–3.3 GPa", c: [["Base","Polymethyl Methacrylate"]], a: "Glazing, guards, light pipes, signage" },
  hdpe: { t: "HDPE", u: "22–32 MPa", y: "20–28 MPa", e: "500–800%", h: "60–68 Shore D", m: "0.8–1.1 GPa", c: [["Base","High-Density Polyethylene"]], a: "Chemical tanks, pipes, cutting boards, liners" },
  nylon6: { t: "Nylon 6 (PA6)", u: "70–85 MPa", y: "50–75 MPa", e: "30–100%", h: "80–85 Shore D", m: "2.5–3.0 GPa", c: [["Base","Polyamide 6"]], a: "Gears, wear pads, pulleys, structural bushings" },
  peek: { t: "PEEK", u: "95–105 MPa", y: "90–100 MPa", e: "30–50%", h: "85–90 Shore D", m: "3.6–4.0 GPa", c: [["Base","Polyether Ether Ketone"]], a: "Aerospace, medical, high-temp seals and bearings" },
  pc: { t: "Polycarbonate (PC)", u: "60–70 MPa", y: "58–65 MPa", e: "80–120%", h: "70–80 HRM", m: "2.2–2.4 GPa", c: [["Base","Bisphenol-A Polycarbonate"]], a: "Machine guards, safety glazing, lenses" },
  pp: { t: "Polypropylene (PP)", u: "30–38 MPa", y: "28–35 MPa", e: "100–400%", h: "70–75 Shore D", m: "1.3–1.6 GPa", c: [["Base","Polypropylene"]], a: "Chemical piping, tanks, hinges, packaging" },
  ptfe: { t: "PTFE / Teflon", u: "20–30 MPa", y: "10–15 MPa", e: "200–400%", h: "50–65 Shore D", m: "0.4–0.6 GPa", c: [["Base","Polytetrafluoroethylene"]], a: "Low-friction seals, gaskets, valve seats" },
  pvc: { t: "PVC (Rigid)", u: "45–55 MPa", y: "40–50 MPa", e: "20–80%", h: "75–85 Shore D", m: "2.4–3.0 GPa", c: [["Base","Polyvinyl Chloride"]], a: "Conduits, water pipes, chemical ducting" },
  uhmw: { t: "UHMW-PE", u: "35–45 MPa", y: "20–25 MPa", e: "300–500%", h: "60–66 Shore D", m: "0.6–0.9 GPa", c: [["Base","Ultra-High-MW Polyethylene"]], a: "Chute liners, conveyor wear strips, bearings" },

  // === POLYMERS: THERMOSETTING ===
  epoxy: { t: "Epoxy Resin (Unfilled)", u: "50–80 MPa", y: "—", e: "2–5%", h: "80–90 Shore D", m: "2.5–3.5 GPa", c: [["Base","Cross-linked Epoxide"]], a: "Adhesives, electrical potting, composite matrix" },
  phenolic: { t: "Phenolic / Bakelite", u: "40–60 MPa", y: "—", e: "<2%", h: "90–100 HRM", m: "5.5–7.5 GPa", c: [["Base","Phenol Formaldehyde"]], a: "Electrical insulators, handles, thermal blocks" },
  pu_rigid: { t: "Polyurethane (Rigid)", u: "40–65 MPa", y: "35–55 MPa", e: "10–50%", h: "70–85 Shore D", m: "1.5–2.5 GPa", c: [["Base","Cross-linked Urethane"]], a: "Jigs, tooling boards, impact blocks" },

  // === POLYMERS: ELASTOMERS ===
  neoprene: { t: "Neoprene Rubber", u: "14–21 MPa", y: "—", e: "300–500%", h: "50–70 Shore A", m: "0.002–0.01 GPa", c: [["Base","Polychloroprene"]], a: "Gaskets, hoses, weather seals, mounts" },
  nitrile: { t: "Nitrile Rubber (NBR)", u: "10–20 MPa", y: "—", e: "250–450%", h: "60–80 Shore A", m: "0.003–0.01 GPa", c: [["Base","Acrylonitrile Butadiene"]], a: "Oil-resistant O-rings, fuel hoses, seals" },
  silicone: { t: "Silicone Rubber", u: "5–10 MPa", y: "—", e: "200–600%", h: "40–70 Shore A", m: "0.001–0.005 GPa", c: [["Base","Polysiloxane"]], a: "High-temp seals, medical tubing, gaskets" },
  natural_rubber: { t: "Natural Rubber", u: "17–28 MPa", y: "—", e: "400–700%", h: "40–70 Shore A", m: "0.001–0.005 GPa", c: [["Base","Polyisoprene"]], a: "Vibration mounts, tires, elastic bumpers" },

  // === CERAMICS ===
  glass: { t: "Soda-Lime Glass", u: "35–70 MPa", y: "—", e: "<0.1%", h: "5.5–6.5 Mohs", m: "70–74 GPa", c: [["SiO₂","~70–74"],["Na₂O","~12–15"],["CaO","~8–12"]], a: "Windows, containers, flat panels" },
  borosilicate: { t: "Borosilicate Glass", u: "40–80 MPa", y: "—", e: "<0.1%", h: "6.5–7 Mohs", m: "63–64 GPa", c: [["SiO₂","~80"],["B₂O₃","~13"],["Na₂O","~4"]], a: "Labware, sight glasses, high-temp optics" },
  concrete: { t: "Concrete / Cement", u: "2–5 MPa (Tens.)", y: "—", e: "<0.1%", h: "~5 Mohs", m: "25–35 GPa", c: [["Base","Cement + Aggregate + Water"]], a: "Foundations, slabs, structural beams" },
  clay_brick: { t: "Clay Brick / Masonry", u: "1–3 MPa (Tens.)", y: "—", e: "<0.1%", h: "5–6 Mohs", m: "10–20 GPa", c: [["SiO₂","50–60"],["Al₂O₃","20–30"]], a: "Walls, masonry structures, facades" },
  refractory: { t: "Fireclay Refractory Brick", u: "2–4 MPa (Tens.)", y: "—", e: "<0.1%", h: "—", m: "15–30 GPa", c: [["SiO₂","50–70"],["Al₂O₃","25–45"]], a: "Furnace linings, kilns, incinerators" },
  alumina: { t: "Alumina (Al₂O₃)", u: "200–300 MPa", y: "—", e: "<0.1%", h: "9 Mohs", m: "300–380 GPa", c: [["Al₂O₃","96–99.8"]], a: "Wear liners, insulators, abrasive media" },
  sic: { t: "Silicon Carbide (SiC)", u: "250–400 MPa", y: "—", e: "<0.1%", h: "9.5 Mohs", m: "400–450 GPa", c: [["SiC","≥98"]], a: "Mechanical seals, abrasives, kiln furniture" },

  // === COMPOSITES ===
  cfrp: { t: "Carbon Fiber Composite (CFRP)", u: "600–1500 MPa", y: "—", e: "1–2%", h: "—", m: "70–150 GPa", c: [["Matrix","Epoxy/Polymer"],["Fiber","Carbon"]], a: "Aerospace, motorsport, lightweight booms" },
  gfrp: { t: "Fiberglass (GFRP)", u: "200–600 MPa", y: "—", e: "1.5–3%", h: "—", m: "15–40 GPa", c: [["Matrix","Polyester/Epoxy"],["Fiber","E-Glass"]], a: "Boat hulls, tanks, enclosures, grating" },
  fr4: { t: "FR-4 / G10 Laminated Epoxy", u: "280–340 MPa", y: "—", e: "1–2%", h: "110 HRM", m: "20–24 GPa", c: [["Matrix","Epoxy"],["Fiber","Woven Glass"]], a: "PCBs, electrical insulation sheets, jigs" },
  kevlar: { t: "Kevlar / Aramid Composite", u: "600–1000 MPa", y: "—", e: "2–4%", h: "—", m: "50–75 GPa", c: [["Matrix","Epoxy"],["Fiber","Aramid"]], a: "Ballistic panels, impact shields, aerospace" },
  concrete_comp: { t: "Polymer Concrete", u: "10–25 MPa", y: "—", e: "<0.5%", h: "—", m: "25–40 GPa", c: [["Matrix","Resin"],["Filler","Silica/Granite"]], a: "Machine bases, trench drains, vibration damping" }
};
