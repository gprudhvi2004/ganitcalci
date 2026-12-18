// tolerance.js — Engineering Fits & Tolerances
(function () {
  // 1. Add sidebar button under Mechanical Calculators (only once)
  const side = document.getElementById("side");
  if (side && !side.querySelector('[data-v="tol"]')) {
    const navBtn = document.createElement("button");
    navBtn.type = "button";
    navBtn.className = "nav-btn";
    navBtn.dataset.v = "tol";
    navBtn.textContent = "Tolerance Calculator";
    navBtn.onclick = () => showView("tol");
    const firstSiteTitle = side.querySelectorAll(".g-title")[1];
    side.insertBefore(navBtn, firstSiteTitle);
  }

  // 2. ISO 286-1 Standard Tolerance Grades (microns) — IT01, IT0, IT1..IT10 (+ computed IT11..IT18)
  const IT_TABLE = [
    { max: 3,    v: { "01": 0.3, "0": 0.5, 1: 0.8, 2: 1.2, 3: 2, 4: 3, 5: 4, 6: 6, 7: 10, 8: 14, 9: 25, 10: 40 } },
    { max: 6,    v: { "01": 0.4, "0": 0.6, 1: 1.0, 2: 1.5, 3: 2.5, 4: 4, 5: 5, 6: 8, 7: 12, 8: 18, 9: 30, 10: 48 } },
    { max: 10,   v: { "01": 0.4, "0": 0.6, 1: 1.0, 2: 1.5, 3: 2.5, 4: 4, 5: 6, 6: 9, 7: 15, 8: 22, 9: 36, 10: 58 } },
    { max: 18,   v: { "01": 0.5, "0": 0.8, 1: 1.2, 2: 2.0, 3: 3, 4: 5, 5: 8, 6: 11, 7: 18, 8: 27, 9: 43, 10: 70 } },
    { max: 30,   v: { "01": 0.6, "0": 1.0, 1: 1.5, 2: 2.5, 3: 4, 4: 6, 5: 9, 6: 13, 7: 21, 8: 33, 9: 52, 10: 84 } },
    { max: 50,   v: { "01": 0.6, "0": 1.0, 1: 1.5, 2: 2.5, 3: 4, 4: 7, 5: 11, 6: 16, 7: 25, 8: 39, 9: 62, 10: 100 } },
    { max: 80,   v: { "01": 0.8, "0": 1.2, 1: 2.0, 2: 3.0, 3: 5, 4: 8, 5: 13, 6: 19, 7: 30, 8: 46, 9: 74, 10: 120 } },
    { max: 120,  v: { "01": 1.0, "0": 1.5, 1: 2.5, 2: 4.0, 3: 6, 4: 10, 5: 15, 6: 22, 7: 35, 8: 54, 9: 87, 10: 140 } },
    { max: 180,  v: { "01": 1.2, "0": 2.0, 1: 3.5, 2: 5.0, 3: 8, 4: 12, 5: 18, 6: 25, 7: 40, 8: 63, 9: 100, 10: 160 } },
    { max: 250,  v: { "01": 2.0, "0": 3.0, 1: 4.5, 2: 7.0, 3: 10, 4: 14, 5: 20, 6: 29, 7: 46, 8: 72, 9: 115, 10: 185 } },
    { max: 315,  v: { "01": 2.5, "0": 4.0, 1: 6.0, 2: 8.0, 3: 12, 4: 16, 5: 23, 6: 32, 7: 52, 8: 81, 9: 130, 10: 210 } },
    { max: 400,  v: { "01": 3.0, "0": 5.0, 1: 7.0, 2: 9.0, 3: 13, 4: 18, 5: 25, 6: 36, 7: 57, 8: 89, 9: 140, 10: 230 } },
    { max: 500,  v: { "01": 4.0, "0": 6.0, 1: 8.0, 2: 10, 3: 15, 4: 20, 5: 27, 6: 40, 7: 63, 8: 97, 9: 155, 10: 250 } },
    { max: 630,  v: { "01": 4.5, "0": 6.0, 1: 9.0, 2: 11, 3: 16, 4: 22, 5: 32, 6: 44, 7: 70, 8: 110, 9: 175, 10: 280 } },
    { max: 800,  v: { "01": 5.0, "0": 7.0, 1: 10, 2: 13, 3: 18, 4: 25, 5: 36, 6: 50, 7: 80, 8: 125, 9: 200, 10: 320 } },
    { max: 1000, v: { "01": 5.5, "0": 8.0, 1: 11, 2: 15, 3: 21, 4: 28, 5: 40, 6: 56, 7: 90, 8: 140, 9: 230, 10: 360 } },
    { max: 1250, v: { "01": 6.5, "0": 9.0, 1: 13, 2: 18, 3: 24, 4: 33, 5: 47, 6: 66, 7: 105, 8: 165, 9: 260, 10: 420 } },
    { max: 1600, v: { "01": 8.0, "0": 11, 1: 15, 2: 21, 3: 29, 4: 39, 5: 55, 6: 78, 7: 125, 8: 195, 9: 310, 10: 500 } },
    { max: 2000, v: { "01": 9.0, "0": 13, 1: 18, 2: 25, 3: 35, 4: 46, 5: 65, 6: 92, 7: 150, 8: 230, 9: 370, 10: 600 } },
    { max: 2500, v: { "01": 11, "0": 15, 1: 22, 2: 30, 3: 41, 4: 55, 5: 78, 6: 110, 7: 175, 8: 280, 9: 440, 10: 700 } },
    { max: 3150, v: { "01": 13, "0": 18, 1: 26, 2: 36, 3: 50, 4: 68, 5: 96, 6: 135, 7: 210, 8: 330, 9: 540, 10: 860 } }
  ];

  // ISO 286-1 geometric mean diameter helper
  const ISO_RANGES = [0, 3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150];
  function getGeoD(d) {
    for (let i = 0; i < ISO_RANGES.length - 1; i++) {
      if (d <= ISO_RANGES[i + 1]) {
        const lo = ISO_RANGES[i] === 0 ? 1 : ISO_RANGES[i];
        return Math.sqrt(lo * ISO_RANGES[i + 1]);
      }
    }
    return Math.sqrt(2500 * 3150);
  }

  function getIT(d, grade) {
    const row = IT_TABLE.find(r => d <= r.max) || IT_TABLE[IT_TABLE.length - 1];
    if (row.v[grade] !== undefined) return row.v[grade];
    const g = parseInt(grade, 10);
    if (g >= 11 && g <= 18) {
      return Math.round(getIT(d, g - 5) * 10);
    }
    return row.v[9];
  }

  // Approximate ISO 286-1 fundamental deviation formula (microns) for standard letters
  function getShaftDev(letter, d, it) {
    const D = getGeoD(d);
    const l = letter.toLowerCase();
    if (l === "h") return { es: 0, ei: -it };
    if (l === "js") return { es: +(it / 2), ei: -(it / 2) };
    let es = 0, ei = 0;
    switch (l) {
      case "d": es = -16 * Math.pow(D, 0.44); break;
      case "e": es = -11 * Math.pow(D, 0.41); break;
      case "f": es = -5.5 * Math.pow(D, 0.41); break;
      case "g": es = -2.5 * Math.pow(D, 0.34); break;
      case "c": es = -52 * Math.pow(D, 0.2); break;
      case "k": ei = 0.6 * Math.pow(D, 1 / 3); return { ei: Math.round(ei), es: Math.round(ei + it) };
      case "m": ei = 2.8 * Math.pow(D, 0.4); return { ei: Math.round(ei), es: Math.round(ei + it) };
      case "n": ei = 5 * Math.pow(D, 0.34); return { ei: Math.round(ei), es: Math.round(ei + it) };
      case "p": ei = 5.6 * Math.pow(D, 0.41); return { ei: Math.round(ei), es: Math.round(ei + it) };
      case "r": ei = 9 * Math.pow(D, 0.45); return { ei: Math.round(ei), es: Math.round(ei + it) };
      case "s": ei = 14 * Math.pow(D, 0.48); return { ei: Math.round(ei), es: Math.round(ei + it) };
      case "u": ei = 25 * Math.pow(D, 0.5); return { ei: Math.round(ei), es: Math.round(ei + it) };
      default: return { es: 0, ei: -it };
    }
    es = Math.round(es);
    return { es, ei: es - it };
  }

  function getHoleDev(letter, d, it) {
    const L = letter.toUpperCase();
    if (L === "H") return { EI: 0, ES: it };
    if (L === "JS") return { EI: -(it / 2), ES: +(it / 2) };
    const s = getShaftDev(L.toLowerCase(), d, it);
    if ("CDEFG".includes(L)) {
      const EI = -s.es;
      return { EI, ES: EI + it };
    }
    const ES = -s.ei;
    return { EI: ES - it, ES };
  }

  const STD_HOLE_CLASSES = ["H", "G", "F", "E", "D", "C", "JS", "K", "M", "N", "P", "R", "S", "U"];
  const STD_SHAFT_CLASSES = ["h", "g", "f", "e", "d", "c", "js", "k", "m", "n", "p", "r", "s", "u"];

  const HOLE_BASIS_FITS = [
    ["H11/c11", "Clearance — Loose Running"],
    ["H9/d9",   "Clearance — Free Running"],
    ["H8/f7",   "Clearance — Close Running"],
    ["H7/g6",   "Clearance — Sliding Fit"],
    ["H7/h6",   "Clearance — Locational Clearance"],
    ["H7/js6",  "Transition — Locational"],
    ["H7/k6",   "Transition — Accurate Location"],
    ["H7/n6",   "Transition — Tighter Location"],
    ["H7/p6",   "Interference — Locational Press"],
    ["H7/r6",   "Interference — Medium Drive"],
    ["H7/s6",   "Interference — Press Fit"],
    ["H7/u6",   "Interference — Heavy Force Fit"]
  ];

  const SHAFT_BASIS_FITS = [
    ["C11/h11", "Clearance — Loose Running"],
    ["D10/h9",  "Clearance — Free Running"],
    ["D9/h9",   "Clearance — Free Running"],
    ["E9/h8",   "Clearance — Easy Running"],
    ["F8/h7",   "Clearance — Close Running"],
    ["G7/h6",   "Clearance — Sliding Fit"],
    ["H7/h6",   "Clearance — Locational Clearance"],
    ["JS7/h6",  "Transition — Locational"],
    ["K7/h6",   "Transition — Accurate Location"],
    ["N7/h6",   "Transition — Tighter Location"],
    ["P7/h6",   "Interference — Locational Press"],
    ["R7/h6",   "Interference — Medium Drive"],
    ["S7/h6",   "Interference — Press Fit"],
    ["U7/h6",   "Interference — Heavy Force Fit"]
  ];

  const ANSI_FIT_MAP = {
    "H5/g4": "ANSI B4.1 RC 1", "H6/g5": "ANSI B4.1 RC 2", "H7/f6": "ANSI B4.1 RC 3",
    "H8/f7": "ANSI B4.1 RC 4", "H8/e7": "ANSI B4.1 RC 5", "H9/e8": "ANSI B4.1 RC 6",
    "H9/d8": "ANSI B4.1 RC 7", "H10/c9": "ANSI B4.1 RC 8",
    "H6/h5": "ANSI B4.1 LC 1", "H7/h6": "ANSI B4.1 LC 2", "H8/h7": "ANSI B4.1 LC 3",
    "H10/h9": "ANSI B4.1 LC 4", "H7/g6": "ANSI B4.1 LC 5", "H9/f8": "ANSI B4.1 LC 6",
    "H10/e9": "ANSI B4.1 LC 7", "H10/d9": "ANSI B4.1 LC 8",
    "H7/js6": "ANSI B4.1 LT 1", "H8/js7": "ANSI B4.1 LT 2", "H7/k6": "ANSI B4.1 LT 3",
    "H8/k7": "ANSI B4.1 LT 4", "H7/n6": "ANSI B4.1 LT 5",
    "H6/n5": "ANSI B4.1 LN 1", "H7/p6": "ANSI B4.1 LN 2", "H7/r6": "ANSI B4.1 LN 3",
    "H7/s6": "ANSI B4.1 FN 2", "H7/t6": "ANSI B4.1 FN 3", "H7/u6": "ANSI B4.1 FN 4",
    "H8/x7": "ANSI B4.1 FN 5"
  };

  // 3. Inject view right after #calc
  const calcSec = document.getElementById("calc");
  if (!calcSec) return;
  const tolSec = document.createElement("section");
  tolSec.id = "tol";
  tolSec.className = "view";
  tolSec.innerHTML = `
    <div class="card">
      <h1>Engineering Fits & Tolerances – Calculator & Charts</h1>
      <p>ISO 286-1 & 286-2 tolerance limits, fundamental deviations, hole/shaft fits, and interactive reference charts.</p>

      <div class="two" style="margin-bottom:14px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:12px">
        <div>
          <strong style="font-size:.82rem;color:#1e3a8a">Calculator Options</strong>
          <ul style="margin:6px 0 0 18px;font-size:.82rem;color:#334155">
            <li>Tolerances for holes (bores)</li>
            <li>Tolerances for shafts</li>
            <li>Hole Basis & Shaft Basis Fits</li>
            <li>Metric / Inch results</li>
            <li>Standard / Custom tolerances</li>
          </ul>
        </div>
        <div>
          <strong style="font-size:.82rem;color:#1e3a8a">The results include</strong>
          <ul style="margin:6px 0 0 18px;font-size:.82rem;color:#334155">
            <li>Size limits (Min – Max)</li>
            <li>Allowance & Fit classification</li>
            <li>Tolerance fields (IT)</li>
            <li>Deviations (EI / ES & ei / es)</li>
            <li>Governing Standard & Bar Chart</li>
          </ul>
        </div>
      </div>

      <!-- Mode / Input / Units Strip -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;background:#e2e8f0;border:1px solid #94a3b8;border-radius:8px;padding:12px;margin-bottom:16px">
        <div>
          <label>Calculator Mode</label>
          <label style="font-weight:500;cursor:pointer"><input type="radio" name="tolCalcMode" value="fit" style="width:auto" onchange="updateTolUI()"> Fits (Shaft/Bore)</label>
          <label style="font-weight:500;cursor:pointer"><input type="radio" name="tolCalcMode" value="shaft" style="width:auto" onchange="updateTolUI()"> Shaft Tolerances</label>
          <label style="font-weight:500;cursor:pointer"><input type="radio" name="tolCalcMode" value="hole" checked style="width:auto" onchange="updateTolUI()"> Hole Tolerances</label>
        </div>
        <div>
          <label>Input Mode</label>
          <label style="font-weight:500;cursor:pointer"><input type="radio" name="tolInMode" value="std" style="width:auto" onchange="updateTolUI()"> Standard</label>
          <label style="font-weight:500;cursor:pointer"><input type="radio" name="tolInMode" value="custom" checked style="width:auto" onchange="updateTolUI()"> Custom</label>
        </div>
        <div>
          <label>Units</label>
          <label style="font-weight:500;cursor:pointer"><input type="radio" name="tolUnit" value="metric" checked style="width:auto" onchange="calcISO()"> Metric (mm / µm)</label>
          <label style="font-weight:500;cursor:pointer"><input type="radio" name="tolUnit" value="imperial" style="width:auto" onchange="calcISO()"> Imperial (in / thou)</label>
        </div>
      </div>

      <div id="tolCustomWarn" style="display:block;border:1.5px solid #dc2626;background:#fef2f2;color:#991b1b;font-size:.82rem;font-weight:600;padding:8px 10px;border-radius:6px;margin-bottom:14px">
        ⚠ Custom Mode: Define any deviation & IT combination. Always verify final limits against official ISO 286-2 tables.
      </div>

      <!-- Inputs & Output -->
      <div class="grid" style="grid-template-columns:1.1fr 1fr">
        <div>
          <div class="fg">
            <label for="tolBasicSize" id="tolSizeLbl">Basic Size [mm]</label>
            <input type="number" id="tolBasicSize" value="25" min="0.1" max="3150" step="any" oninput="calcISO()">
          </div>

          <div id="tolPresetRow" class="fg" style="display:none">
            <label for="tolFitPreset">Standard ISO 286 Fit Combination</label>
            <select id="tolFitPreset" onchange="applyFitPreset()">
              <optgroup label="Hole Basis Fits (H)">
                ${HOLE_BASIS_FITS.map(p => `<option value="${p[0]}">${p[0]} — ${p[1]}</option>`).join("")}
              </optgroup>
              <optgroup label="Shaft Basis Fits (h)">
                ${SHAFT_BASIS_FITS.map(p => `<option value="${p[0]}">${p[0]} — ${p[1]}</option>`).join("")}
              </optgroup>
            </select>
          </div>

          <div id="tolHoleRow" class="two">
            <div class="fg">
              <label for="tolHoleDev">Hole Fundamental Deviation</label>
              <select id="tolHoleDev" onchange="calcISO()">
                ${STD_HOLE_CLASSES.map(c => `<option value="${c}" ${c === "H" ? "selected" : ""}>${c}</option>`).join("")}
              </select>
            </div>
            <div class="fg">
              <label for="tolHoleIT">Hole Tolerance Grade (IT): <strong id="tolHoleITVal">9</strong></label>
              <input type="range" id="tolHoleIT" min="1" max="16" value="9" oninput="document.getElementById('tolHoleITVal').textContent=this.value;calcISO()">
            </div>
          </div>

          <div id="tolShaftRow" class="two" style="display:none">
            <div class="fg">
              <label for="tolShaftDev">Shaft Fundamental Deviation</label>
              <select id="tolShaftDev" onchange="calcISO()">
                ${STD_SHAFT_CLASSES.map(c => `<option value="${c}" ${c === "g" ? "selected" : ""}>${c}</option>`).join("")}
              </select>
            </div>
            <div class="fg">
              <label for="tolShaftIT">Shaft Tolerance Grade (IT): <strong id="tolShaftITVal">6</strong></label>
              <input type="range" id="tolShaftIT" min="1" max="16" value="6" oninput="document.getElementById('tolShaftITVal').textContent=this.value;calcISO()">
            </div>
          </div>

          <div class="acts">
            <button type="button" class="btn-p" onclick="calcISO()">Calculate</button>
            <button type="button" class="btn-c" id="tolCopyBtn" onclick="copyISOTol()">Copy Result</button>
          </div>
        </div>

        <!-- Output Card -->
        <div class="res">
          <h3 id="tolResTitle" style="margin-bottom:8px;color:#0f172a">Bore 25 mm H9</h3>
          <div class="hi-res">
            <span id="tolLimLbl">Limits of Size</span>
            <strong id="tolLimits">25.00000 – 25.05200 mm</strong>
            <small id="tolFitBadge" style="font-weight:700;color:#1e40af"></small>
          </div>
          <ul class="m-list" id="tolOutList"></ul>
          <div id="tolChartBox" style="margin-top:10px;background:#fff;border:1px solid #cbd5e1;border-radius:6px;padding:8px;text-align:center"></div>
        </div>
      </div>
    </div>

    <!-- Technical Definitions: ES, EI, es, ei -->
    <div class="card">
      <h2>Technical Definitions: Upper & Lower Deviations (ES, EI, es, ei)</h2>
      <p>ISO 286 uses <strong>UPPERCASE</strong> letters for <strong>Holes (internal features)</strong> and <strong>lowercase</strong> letters for <strong>Shafts (external features)</strong>. The symbols come from the French terms <em>Écart Supérieur</em> (upper deviation) and <em>Écart Inférieur</em> (lower deviation).</p>
      <div class="p-grid">
        <div class="p-box">
          <h3>Shaft Deviations (Lowercase — External)</h3>
          <table>
            <thead><tr><th>Symbol</th><th>Full Name</th><th>Formula / Meaning</th></tr></thead>
            <tbody>
              <tr><td><strong>es</strong></td><td>Upper Deviation (Shaft)</td><td><code>Max Shaft Size − Basic Size</code><br><small style="color:#475569">Largest allowed shaft size relative to the zero line.</small></td></tr>
              <tr><td><strong>ei</strong></td><td>Lower Deviation (Shaft)</td><td><code>Min Shaft Size − Basic Size</code><br><small style="color:#475569">Smallest allowed shaft size relative to the zero line.</small></td></tr>
              <tr><td><strong>IT (Shaft)</strong></td><td>Tolerance Band</td><td><code>es − ei</code> (always positive)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="p-box">
          <h3>Hole Deviations (Uppercase — Internal)</h3>
          <table>
            <thead><tr><th>Symbol</th><th>Full Name</th><th>Formula / Meaning</th></tr></thead>
            <tbody>
              <tr><td><strong>ES</strong></td><td>Upper Deviation (Hole)</td><td><code>Max Hole Size − Basic Size</code><br><small style="color:#475569">Largest allowed hole size relative to the zero line.</small></td></tr>
              <tr><td><strong>EI</strong></td><td>Lower Deviation (Hole)</td><td><code>Min Hole Size − Basic Size</code><br><small style="color:#475569">Smallest allowed hole size relative to the zero line.</small></td></tr>
              <tr><td><strong>IT (Hole)</strong></td><td>Tolerance Band</td><td><code>ES − EI</code> (always positive)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div style="margin-top:10px;padding:8px 10px;background:#eff6ff;border-left:3px solid #1d4ed8;font-size:.82rem;color:#1e3a8a">
        <strong>Quick Memory Tip:</strong> <strong>S</strong> = <strong>S</strong>upérieur (Upper / Maximum)  |  <strong>I</strong> = <strong>I</strong>nférieur (Lower / Minimum).
        For base <strong>H</strong> holes, <code>EI = 0</code> and <code>ES = +IT</code>. For base <strong>h</strong> shafts, <code>es = 0</code> and <code>ei = −IT</code>.
      </div>
    </div>

    <!-- Engineering Fits Summary (Hole Basis & Shaft Basis) -->
    <div class="card">
      <h2>Engineering Fits (ISO 286-1): Hole Basis & Shaft Basis</h2>
      <p><strong>Hole Basis:</strong> Hole lower deviation is zero (<code>H</code>) and shaft deviation varies—preferred for general use since standard reamers/drills can be reused.  <strong>Shaft Basis:</strong> Shaft upper deviation is zero (<code>h</code>) and hole deviation varies—useful when multiple parts mount onto one common ground shaft.</p>
      <div class="p-grid">
        <div class="p-box">
          <h3>Hole Basis Fits (H)</h3>
          <table>
            <thead><tr><th>Fit</th><th>Type</th></tr></thead>
            <tbody>
              ${HOLE_BASIS_FITS.map(p => `<tr><td><strong>${p[0]}</strong></td><td>${p[1]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-box">
          <h3>Shaft Basis Fits (h)</h3>
          <table>
            <thead><tr><th>Fit</th><th>Type</th></tr></thead>
            <tbody>
              ${SHAFT_BASIS_FITS.map(p => `<tr><td><strong>${p[0]}</strong></td><td>${p[1]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="p-box" style="margin-top:12px">
        <h3>Main Fit Types</h3>
        <p style="margin-bottom:4px"><strong>Clearance Fit:</strong> Shaft is smaller than the hole, allowing free movement, sliding, or running.</p>
        <p style="margin-bottom:4px"><strong>Transition Fit:</strong> Shaft may be slightly smaller or larger than the hole before assembly, giving accurate location.</p>
        <p style="margin-bottom:0"><strong>Interference (Press) Fit:</strong> Shaft is larger than the hole, creating a tight frictional hold.</p>
      </div>
    </div>

    <!-- IT Grade Selection by Manufacturing Process -->
    <div class="card">
      <h2>IT Grade Selection Guide: Machining & Casting Processes</h2>
      <p>Typical achievable ISO 286 tolerance grades (IT) for common manufacturing processes. Use this as a practical starting point before specifying tighter tolerances that increase cost.</p>
      <div class="p-grid">
        <div class="p-box">
          <h3>Machining & Finishing Processes</h3>
          <table>
            <thead><tr><th>Process</th><th>Typical IT Grade</th></tr></thead>
            <tbody>
              <tr><td><strong>Lapping / Honing (Superfinishing)</strong></td><td>IT4 – IT5</td></tr>
              <tr><td><strong>Internal / Cylindrical Grinding</strong></td><td>IT5 – IT6</td></tr>
              <tr><td><strong>Surface Grinding</strong></td><td>IT5 – IT7</td></tr>
              <tr><td><strong>Precision Reaming / Jig Boring</strong></td><td>IT6 – IT7</td></tr>
              <tr><td><strong>Wire EDM</strong></td><td>IT5 – IT7</td></tr>
              <tr><td><strong>Fine Turning / Finish Boring</strong></td><td>IT6 – IT8</td></tr>
              <tr><td><strong>CNC Finish Milling</strong></td><td>IT7 – IT8</td></tr>
              <tr><td><strong>Standard Turning / Milling</strong></td><td>IT8 – IT10</td></tr>
              <tr><td><strong>Drilling</strong></td><td>IT10 – IT12</td></tr>
              <tr><td><strong>Sawing / Rough Flame / Plasma</strong></td><td>IT13 – IT16</td></tr>
            </tbody>
          </table>
        </div>
        <div class="p-box">
          <h3>Casting & Forming Processes</h3>
          <table>
            <thead><tr><th>Process</th><th>Typical IT Grade</th></tr></thead>
            <tbody>
              <tr><td><strong>Investment Casting (Lost Wax)</strong></td><td>IT11 – IT13</td></tr>
              <tr><td><strong>High-Pressure Die Casting</strong></td><td>IT11 – IT13</td></tr>
              <tr><td><strong>Gravity / Permanent Mold Casting</strong></td><td>IT12 – IT14</td></tr>
              <tr><td><strong>Shell Mold Casting</strong></td><td>IT12 – IT14</td></tr>
              <tr><td><strong>Precision Forging / Cold Heading</strong></td><td>IT10 – IT12</td></tr>
              <tr><td><strong>Sand Casting (Green / Resin)</strong></td><td>IT14 – IT16</td></tr>
              <tr><td><strong>Hot Rolling / Extrusion (As-Rolled)</strong></td><td>IT12 – IT15</td></tr>
              <tr><td><strong>Sheet Metal Stamping / Bending</strong></td><td>IT11 – IT14</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Aerospace Standards Reference for IT Grades -->
    <div class="card">
      <h2>Aerospace Standards Reference (IT Grade Selection)</h2>
      <p>Aerospace components generally follow strict GD&T and general tolerance standards alongside ISO 286. Always verify final limits against the controlling drawing and customer specification (e.g., Boeing, Airbus, Rolls-Royce, SAE/AS).</p>
      <div style="overflow-x:auto">
        <table>
          <thead>
            <tr><th>Aerospace Application / Feature</th><th>Recommended IT Grade</th><th>Commonly Referenced Standards</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Bearing Seats, Hydraulic Spools & Precision Bores</strong></td><td>IT5 – IT6</td><td>ISO 286-1/2, ASME B4.1/B4.2, AS9100</td></tr>
            <tr><td><strong>Locating Pins, Bushings & Mating Structural Holes</strong></td><td>IT6 – IT7</td><td>ISO 286 (H7/g6, H7/p6), ASME Y14.5</td></tr>
            <tr><td><strong>Fastener Clearance Holes & Machined Brackets</strong></td><td>IT8 – IT10</td><td>NASM / MS / NAS Standards, ISO 2768-m</td></tr>
            <tr><td><strong>General Non-Critical CNC Machined Surfaces</strong></td><td>IT11 – IT12</td><td>ISO 2768-mK (Medium), ASME Y14.5</td></tr>
            <tr><td><strong>Aerospace Castings & Forgings (As-Cast Surfaces)</strong></td><td>IT12 – IT15</td><td>ISO 8062 (DCTG), AMS 2175, NADCAP</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Standard Tolerance Grades (IT) Reference Chart -->
    <div class="card">
      <h2>Standard Tolerance Grades (IT) Chart (Microns)</h2>
      <p>To convert to millimeters, divide by 1000. To convert to thous (0.001 in), divide by 25.4.</p>
      <div style="overflow-x:auto">
        <table>
          <thead>
            <tr><th>Diameter (mm)</th><th>IT01</th><th>IT0</th><th>IT1</th><th>IT2</th><th>IT3</th><th>IT4</th><th>IT5</th><th>IT6</th><th>IT7</th><th>IT8</th><th>IT9</th><th>IT10</th></tr>
          </thead>
          <tbody>
            ${IT_TABLE.map((r, i) => {
              const prev = i === 0 ? 0 : IT_TABLE[i - 1].max;
              return `<tr><td><strong>${prev}–${r.max}</strong></td><td>${r.v["01"]}</td><td>${r.v["0"]}</td><td>${r.v[1]}</td><td>${r.v[2]}</td><td>${r.v[3]}</td><td>${r.v[4]}</td><td>${r.v[5]}</td><td>${r.v[6]}</td><td>${r.v[7]}</td><td>${r.v[8]}</td><td>${r.v[9]}</td><td>${r.v[10]}</td></tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Frequently Asked Questions — Fits & Tolerances -->
    <div class="card">
      <h2>Frequently Asked Questions — Fits & Tolerances</h2>
      <div style="margin-top:10px;font-size:.9rem;color:#334155">
        <p style="margin-bottom:8px"><strong>What is the difference between ES/EI and es/ei?</strong><br>
        Uppercase <strong>ES</strong> and <strong>EI</strong> denote the Upper and Lower deviations for <strong>holes (internal features)</strong>, while lowercase <strong>es</strong> and <strong>ei</strong> denote the Upper and Lower deviations for <strong>shafts (external features)</strong>.</p>
        <p style="margin-bottom:8px"><strong>What is the difference between Hole Basis and Shaft Basis fits?</strong><br>
        In a <strong>Hole Basis</strong> system, the hole lower deviation is zero (<code>H</code>) and the shaft varies. In a <strong>Shaft Basis</strong> system, the shaft upper deviation is zero (<code>h</code>) and the hole varies.</p>
        <p style="margin-bottom:8px"><strong>What are Clearance, Transition, and Interference fits?</strong><br>
        A <strong>Clearance fit</strong> keeps the shaft smaller than the hole for free movement. A <strong>Transition fit</strong> allows slight clearance or interference for accurate location. An <strong>Interference fit</strong> keeps the shaft larger than the hole for a tight press hold.</p>
        <p style="margin-bottom:0"><strong>What does the IT grade number mean?</strong><br>
        <strong>IT</strong> stands for <em>International Tolerance</em> grade (IT01 to IT18 under ISO 286). Lower numbers mean tighter, higher-precision tolerances; higher numbers mean wider, lower-cost tolerances.</p>
      </div>
    </div>
  `;
  calcSec.insertAdjacentElement("afterend", tolSec);

  function getRadio(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : "";
  }

  let lastStdText = "ISO 286-1:2010 / ISO 286-2";

  window.updateTolUI = function () {
    const mode = getRadio("tolCalcMode");
    const inMode = getRadio("tolInMode");
    document.getElementById("tolHoleRow").style.display = (mode === "hole" || mode === "fit") ? "grid" : "none";
    document.getElementById("tolShaftRow").style.display = (mode === "shaft" || mode === "fit") ? "grid" : "none";
    document.getElementById("tolPresetRow").style.display = (mode === "fit" && inMode === "std") ? "block" : "none";
    document.getElementById("tolCustomWarn").style.display = inMode === "custom" ? "block" : "none";
    calcISO();
  };

  window.applyFitPreset = function () {
    const val = document.getElementById("tolFitPreset").value;
    const [hPart, sPart] = val.split("/");
    const hMatch = hPart.match(/^([A-Za-z]+)(\d+)$/);
    const sMatch = sPart.match(/^([A-Za-z]+)(\d+)$/);
    if (hMatch) {
      document.getElementById("tolHoleDev").value = hMatch[1];
      document.getElementById("tolHoleIT").value = hMatch[2];
      document.getElementById("tolHoleITVal").textContent = hMatch[2];
    }
    if (sMatch) {
      document.getElementById("tolShaftDev").value = sMatch[1];
      document.getElementById("tolShaftIT").value = sMatch[2];
      document.getElementById("tolShaftITVal").textContent = sMatch[2];
    }
    calcISO();
  };

  function drawBarChart(vals, labels, unitTxt) {
    const minV = Math.min(0, ...vals);
    const maxV = Math.max(0, ...vals);
    const span = (maxV - minV) || 1;
    const h = 110, padT = 16, padB = 22, chartH = h - padT - padB;
    const zeroY = padT + (maxV / span) * chartH;
    const colors = ["#2563eb", "#64748b", "#16a34a"];
    const bars = vals.map((v, i) => {
      const x = 42 + i * 52;
      const barH = Math.abs(v / span) * chartH;
      const y = v >= 0 ? zeroY - barH : zeroY;
      return `<rect x="${x}" y="${y.toFixed(1)}" width="30" height="${Math.max(2, barH).toFixed(1)}" fill="${colors[i]}" rx="2"/>` +
        `<text x="${x + 15}" y="${h - 6}" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">${labels[i]}</text>`;
    }).join("");
    return `<svg width="210" height="${h}" viewBox="0 0 210 ${h}">` +
      `<text x="10" y="${h / 2}" font-size="9" fill="#475569" transform="rotate(-90 10 ${h / 2})" text-anchor="middle">${unitTxt}</text>` +
      `<line x1="28" y1="${zeroY.toFixed(1)}" x2="200" y2="${zeroY.toFixed(1)}" stroke="#0f172a" stroke-width="1"/>` +
      bars + `</svg>`;
  }

  window.calcISO = function () {
    const mode = getRadio("tolCalcMode");
    const unit = getRadio("tolUnit");
    const parsedSize = parseFloat(document.getElementById("tolBasicSize").value);
    const rawSize = isNaN(parsedSize) ? 25 : parsedSize;
    const sizeMm = Math.min(3150, Math.max(0.1, unit === "metric" ? rawSize : rawSize * 25.4));
    const displaySize = unit === "metric" ? sizeMm : (sizeMm / 25.4);
    const dimUnit = unit === "metric" ? "mm" : "in";
    const devUnit = unit === "metric" ? "Microns" : "Thous";
    const fmtDim = (mm) => unit === "metric" ? mm.toFixed(5) : (mm / 25.4).toFixed(5);
    const fmtDev = (um) => unit === "metric" ? `${um.toFixed(1)} Microns` : `${(um / 25.4).toFixed(3)} Thous`;

    document.getElementById("tolSizeLbl").textContent = `Basic Size [${dimUnit}]`;

    const hDevL = document.getElementById("tolHoleDev").value;
    const hITG = document.getElementById("tolHoleIT").value;
    const hIT = getIT(sizeMm, hITG);
    const hD = getHoleDev(hDevL, sizeMm, hIT);

    const sDevL = document.getElementById("tolShaftDev").value;
    const sITG = document.getElementById("tolShaftIT").value;
    const sIT = getIT(sizeMm, sITG);
    const sD = getShaftDev(sDevL, sizeMm, sIT);

    const titleEl = document.getElementById("tolResTitle");
    const limEl = document.getElementById("tolLimits");
    const badgeEl = document.getElementById("tolFitBadge");
    const listEl = document.getElementById("tolOutList");
    const chartEl = document.getElementById("tolChartBox");

    if (mode === "hole") {
      const lo = sizeMm + hD.EI / 1000;
      const hi = sizeMm + hD.ES / 1000;
      lastStdText = "ISO 286-1:2010 / ISO 286-2";
      titleEl.textContent = `Bore ${displaySize} ${dimUnit} ${hDevL}${hITG}`;
      limEl.textContent = `${fmtDim(lo)} – ${fmtDim(hi)} ${dimUnit}`;
      badgeEl.textContent = `Tolerance Field (IT${hITG}): ${fmtDev(hIT)}`;
      badgeEl.style.color = "#1e40af";
      listEl.innerHTML =
        `<li><span>Tolerance Field (IT):</span><strong>${fmtDev(hIT)}</strong></li>` +
        `<li><span>Lower Deviation (EI):</span><strong>${fmtDev(hD.EI)}</strong></li>` +
        `<li><span>Upper Deviation (ES):</span><strong>${fmtDev(hD.ES)}</strong></li>` +
        `<li><span>Standard:</span><strong>${lastStdText}</strong></li>`;
      chartEl.innerHTML = drawBarChart([hD.EI, hIT, hD.ES], ["EI", "IT", "ES"], devUnit);
    } else if (mode === "shaft") {
      const lo = sizeMm + sD.ei / 1000;
      const hi = sizeMm + sD.es / 1000;
      lastStdText = "ISO 286-1:2010 / ISO 286-2";
      titleEl.textContent = `Shaft ${displaySize} ${dimUnit} ${sDevL}${sITG}`;
      limEl.textContent = `${fmtDim(lo)} – ${fmtDim(hi)} ${dimUnit}`;
      badgeEl.textContent = `Tolerance Field (IT${sITG}): ${fmtDev(sIT)}`;
      badgeEl.style.color = "#1e40af";
      listEl.innerHTML =
        `<li><span>Tolerance Field (IT):</span><strong>${fmtDev(sIT)}</strong></li>` +
        `<li><span>Lower Deviation (ei):</span><strong>${fmtDev(sD.ei)}</strong></li>` +
        `<li><span>Upper Deviation (es):</span><strong>${fmtDev(sD.es)}</strong></li>` +
        `<li><span>Standard:</span><strong>${lastStdText}</strong></li>`;
      chartEl.innerHTML = drawBarChart([sD.ei, sIT, sD.es], ["ei", "IT", "es"], devUnit);
    } else {
      const hLo = sizeMm + hD.EI / 1000, hHi = sizeMm + hD.ES / 1000;
      const sLo = sizeMm + sD.ei / 1000, sHi = sizeMm + sD.es / 1000;
      const maxCl = (hHi - sLo) * 1000;
      const minCl = (hLo - sHi) * 1000;
      const fitKey = `${hDevL}${hITG}/${sDevL}${sITG}`;
      lastStdText = ANSI_FIT_MAP[fitKey]
        ? `ISO 286-1:2010 (eq. ${ANSI_FIT_MAP[fitKey]})`
        : "ISO 286-1:2010 / ISO 286-2";
      let fitType = "Transition Fit", color = "#b45309";
      if (minCl >= 0) { fitType = "Clearance Fit"; color = "#15803d"; }
      else if (maxCl <= 0) { fitType = "Interference (Press) Fit"; color = "#dc2626"; }
      titleEl.textContent = `Fit ${displaySize} ${dimUnit} ${fitKey}`;
      limEl.textContent = fitType;
      badgeEl.textContent = `Min Cl: ${fmtDev(minCl)} | Max Cl: ${fmtDev(maxCl)}`;
      badgeEl.style.color = color;
      listEl.innerHTML =
        `<li><span>Hole (${hDevL}${hITG}):</span><strong>${fmtDim(hLo)} – ${fmtDim(hHi)} ${dimUnit}</strong></li>` +
        `<li><span>Shaft (${sDevL}${sITG}):</span><strong>${fmtDim(sLo)} – ${fmtDim(sHi)} ${dimUnit}</strong></li>` +
        `<li><span>Allowance (Min Clearance):</span><strong>${fmtDev(minCl)}</strong></li>` +
        `<li><span>Max Clearance:</span><strong>${fmtDev(maxCl)}</strong></li>` +
        `<li><span>Standard:</span><strong>${lastStdText}</strong></li>`;
      chartEl.innerHTML = drawBarChart([minCl, maxCl - minCl, maxCl], ["Min", "Range", "Max"], devUnit);
    }
  };

  window.copyISOTol = function () {
    calcISO();
    const txt = `${document.getElementById("tolResTitle").textContent}\n${document.getElementById("tolLimits").textContent}\n${document.getElementById("tolFitBadge").textContent}\nStandard: ${lastStdText}`;
    const btn = document.getElementById("tolCopyBtn");
    const done = () => { btn.textContent = "Copied!"; btn.classList.add("copied"); setTimeout(() => { btn.textContent = "Copy Result"; btn.classList.remove("copied"); }, 1800); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done);
    else { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); done(); }
  };

  calcISO();
})();
