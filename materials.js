// =========================================================================
// MECHINNOVA — CORE MATERIALS ENGINE (materials.js)
// Dynamically loads & merges:
//   1. data-steel.js       (Carbon, Mild, EN 10025-2/3, EN 10083-3, Tool)
//   2. data-stainless.js   (ASTM A240 Austenitic, Duplex, Ferritic, PH)
//   3. data-aluminum.js    (1xxx–7xxx Series & Tempers)
//   4. data-nonferrous.js  (Titanium, Nickel, Copper, Brass, Bronze, Mg)
// =========================================================================

const M = {}; // Populated automatically by the 4 linked data-*.js files

(function () {
  const DATA_FILES = [
    "./data-steel.js?v=1",
    "./data-stainless.js?v=1",
    "./data-aluminum.js?v=1",
    "./data-nonferrous.js?v=1"
  ];

  let currentStressUnit = "MPa";
  let currentMatKey = "";
  let compareEnabled = false;
  let primaryCatFilter = "all";
  let compCatFilter = "all";

  // Dynamic script loader so index.html never needs to be edited
  function loadExternalDataFiles() {
    let loadedCount = 0;
    DATA_FILES.forEach((src) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = () => {
        loadedCount++;
        if (loadedCount === DATA_FILES.length) refreshAllDropdowns();
      };
      s.onerror = () => {
        loadedCount++;
        console.warn("Could not load:", src);
        if (loadedCount === DATA_FILES.length) refreshAllDropdowns();
      };
      document.head.appendChild(s);
    });
  }

  function refreshAllDropdowns() {
    window.searchMaterialGrades();
    window.searchCompareGrades();
  }

  function matchesCategory(groupStr, cat) {
    if (!cat || cat === "all") return true;
    const g = (groupStr || "").toLowerCase();
    if (cat === "ss") {
      return g.includes("stainless") || g.includes("a240");
    }
    if (cat === "steel") {
      const isSS = g.includes("stainless") || g.includes("a240");
      return !isSS && (g.includes("steel") || g.includes("en 10025") || g.includes("en 10083"));
    }
    if (cat === "aluminum") {
      return g.includes("aluminum") || g.includes("aluminium");
    }
    if (cat === "nonferrous") {
      return (
        g.includes("titanium") ||
        g.includes("nickel") ||
        g.includes("copper") ||
        g.includes("brass") ||
        g.includes("bronze") ||
        g.includes("magnesium") ||
        g.includes("specialty") ||
        g.includes("refractory")
      );
    }
    return true;
  }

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
    if (str.includes("GPa")) return str.replace(/[\d.]+/g, (n) => (parseFloat(n) * 145.038).toFixed(0)).replace("GPa", "ksi");
    if (str.includes("MPa")) return str.replace(/[\d.]+/g, (n) => (parseFloat(n) * 0.145038).toFixed(1)).replace("MPa", "ksi");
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

  function populateGroupedSelect(sel, filterText, catFilter) {
    if (!sel) return;
    const prevVal = sel.value;
    const q = (filterText || "").trim().toLowerCase();
    const groups = {};
    let totalMatches = 0;
    let shownCount = 0;
    const MAX_VISIBLE = 250;

    Object.keys(M).forEach((k) => {
      const d = M[k];
      if (!matchesCategory(d.g, catFilter)) return;
      const hay = (d.t + " " + (d.g || "") + " " + (d.eq ? d.eq.map((r) => r.join(" ")).join(" ") : "")).toLowerCase();
      if (q && !hay.includes(q)) return;
      totalMatches++;
      if (shownCount >= MAX_VISIBLE) return;

      const grp = d.g || "Other Materials";
      if (!groups[grp]) groups[grp] = [];
      groups[grp].push(k);
      shownCount++;
    });

    const headerText = totalMatches > MAX_VISIBLE
      ? `-- Showing ${MAX_VISIBLE} of ${totalMatches} grades (use Search) --`
      : totalMatches
        ? `-- Choose a Material (${totalMatches} available) --`
        : "No matching material found";

    sel.innerHTML = `<option value="">${headerText}</option>`;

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

    if (prevVal && Array.from(sel.options).some((o) => o.value === prevVal)) {
      sel.value = prevVal;
    }
  }

  // Primary Material Search & Filter
  window.setPrimaryCatFilter = function (cat) {
    primaryCatFilter = cat;
    ["all", "steel", "ss", "aluminum", "nonferrous"].forEach((c) => {
      const b = document.getElementById("pCat_" + c);
      if (b) b.classList.toggle("active", c === cat);
    });
    window.searchMaterialGrades();
  };

  window.searchMaterialGrades = function () {
    const q = document.getElementById("matSearchInput")?.value || "";
    const sel = document.getElementById("propMatSel");
    populateGroupedSelect(sel, q, primaryCatFilter);
    if (sel && sel.options.length === 2 && sel.options[1].value) {
      sel.selectedIndex = 1;
      window.renderStandaloneProps();
    }
  };

  window.clearMaterialSearch = function () {
    const inp = document.getElementById("matSearchInput");
    if (inp) inp.value = "";
    window.setPrimaryCatFilter("all");
  };

  // Comparison Material Search & Filter
  window.setCompCatFilter = function (cat) {
    compCatFilter = cat;
    ["all", "steel", "ss", "aluminum", "nonferrous"].forEach((c) => {
      const b = document.getElementById("cCat_" + c);
      if (b) b.classList.toggle("active", c === cat);
    });
    window.searchCompareGrades();
  };

  window.searchCompareGrades = function () {
    const q = document.getElementById("compSearchInput")?.value || "";
    const sel = document.getElementById("compMatSel");
    populateGroupedSelect(sel, q, compCatFilter);
    if (sel && sel.options.length === 2 && sel.options[1].value) {
      sel.selectedIndex = 1;
      window.renderComparison();
    }
  };

  window.clearCompareSearch = function () {
    const inp = document.getElementById("compSearchInput");
    if (inp) inp.value = "";
    window.setCompCatFilter("all");
  };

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
    document.getElementById("compareBox").style.display = compareEnabled ? "block" : "none";
    const btn = document.getElementById("enableCompBtn");
    btn.textContent = compareEnabled ? "Disable Comparison" : "Enable Comparison";
    btn.classList.toggle("active", compareEnabled);
    if (compareEnabled) window.renderComparison();
  };

  window.renderComparison = function () {
    const k1 = document.getElementById("propMatSel").value;
    const k2 = document.getElementById("compMatSel").value;
    const out = document.getElementById("compResults");
    if (!k1 || !k2 || !M[k1] || !M[k2]) {
      out.innerHTML = '<p style="color:#64748b;margin:0">Select both the primary material grade and a second material grade above to generate the comparison graphs and acceptance %.</p>';
      return;
    }

    const m1 = M[k1], m2 = M[k2];
    const u1 = parseAvg(m1.u), u2 = parseAvg(m2.u);
    const y1 = parseAvg(m1.y), y2 = parseAvg(m2.y);
    const e1 = parseAvg(m1.e), e2 = parseAvg(m2.e);

    const simU = Math.max(u1, u2) ? (Math.min(u1, u2) / Math.max(u1, u2)) * 100 : 100;
    const simY = Math.max(y1, y2) ? (Math.min(y1, y2) / Math.max(y1, y2)) * 100 : 100;
    const simE = Math.max(e1, e2) ? (Math.min(e1, e2) / Math.max(e1, e2)) * 100 : 100;

    const cMap1 = {}, cMap2 = {};
    m1.c.forEach((p) => { if (!["Fe", "Al", "Ti", "Cu", "Ni", "Mg", "Zn", "Pb", "Sn", "Mo", "W", "Ag", "Au"].includes(p[0])) cMap1[p[0]] = parseAvg(p[1]); });
    m2.c.forEach((p) => { if (!["Fe", "Al", "Ti", "Cu", "Ni", "Mg", "Zn", "Pb", "Sn", "Mo", "W", "Ag", "Au"].includes(p[0])) cMap2[p[0]] = parseAvg(p[1]); });
    const allEls = Array.from(new Set([...Object.keys(cMap1), ...Object.keys(cMap2)]));

    let chemSimSum = 0;
    const chemBars = allEls.map((el) => {
      const v1 = cMap1[el] || 0, v2 = cMap2[el] || 0;
      const maxV = Math.max(v1, v2, 0.01);
      chemSimSum += (Math.min(v1, v2) / maxV) * 100;
      return `
        <div style="margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;font-size:.8rem;font-weight:600"><span>${el}</span><span>${v1.toFixed(2)}% vs ${v2.toFixed(2)}%</span></div>
          <div style="display:flex;gap:4px;margin-top:2px">
            <div style="flex:1;background:#e2e8f0;height:8px;border-radius:4px;overflow:hidden"><div style="width:${(v1 / maxV) * 100}%;background:#1d4ed8;height:100%"></div></div>
            <div style="flex:1;background:#e2e8f0;height:8px;border-radius:4px;overflow:hidden"><div style="width:${(v2 / maxV) * 100}%;background:#f59e0b;height:100%"></div></div>
          </div>
        </div>`;
    }).join("");

    const chemScore = allEls.length ? chemSimSum / allEls.length : 100;
    const mechScore = (simU + simY + simE) / 3;
    const acceptance = Math.round(mechScore * 0.55 + chemScore * 0.45);
    const badgeColor = acceptance >= 80 ? "#15803d" : acceptance >= 60 ? "#b45309" : "#b91c1c";

    function barRow(label, v1, v2, unit) {
      const maxV = Math.max(v1, v2, 1);
      return `
        <div style="margin-bottom:10px">
          <div style="display:flex;justify-content:space-between;font-size:.82rem;font-weight:600"><span>${label}</span><span>${v1} ${unit} vs ${v2} ${unit}</span></div>
          <div style="background:#e2e8f0;height:10px;border-radius:4px;overflow:hidden;margin-top:3px"><div style="width:${(v1 / maxV) * 100}%;background:#1d4ed8;height:100%"></div></div>
          <div style="background:#e2e8f0;height:10px;border-radius:4px;overflow:hidden;margin-top:3px"><div style="width:${(v2 / maxV) * 100}%;background:#f59e0b;height:100%"></div></div>
        </div>`;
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
      </div>`;
  };

  window.renderStandaloneProps = function () {
    const key = document.getElementById("propMatSel").value;
    const card = document.getElementById("propCard");
    if (!key || !M[key]) { card.style.display = "none"; return; }
    currentMatKey = key;
    const d = M[key];
    document.getElementById("pTitle").textContent = d.t;
    document.getElementById("eqBody").innerHTML = (d.eq && d.eq.length)
      ? d.eq.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")
      : `<tr><td colspan="2" style="color:#64748b">No alternate designations listed.</td></tr>`;
    document.getElementById("cChips").innerHTML = d.c.map((p) => `<div class="chip"><span>${p[0]}</span><strong>${p[1]}</strong></div>`).join("");
    window.updateMechTable();
    document.getElementById("oBody").innerHTML = `
      <tr><th>Standard / Group</th><td>${d.g || "—"}</td></tr>
      <tr><th>Typical Applications</th><td>${d.a}</td></tr>
      <tr><th>Reference Note</th><td>Typical reference values for educational comparison. Verify certified properties against MTR and applicable standard tables.</td></tr>`;
    card.style.display = "block";
    window.switchPropTab("chem");
    if (compareEnabled) window.renderComparison();
  };

  function filterButtonsHTML(prefix, fnName) {
    return `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
        <button type="button" id="${prefix}_all" class="s-btn active" onclick="${fnName}('all')" style="padding:5px 10px;font-size:.78rem">All</button>
        <button type="button" id="${prefix}_steel" class="s-btn" onclick="${fnName}('steel')" style="padding:5px 10px;font-size:.78rem">Steel</button>
        <button type="button" id="${prefix}_ss" class="s-btn" onclick="${fnName}('ss')" style="padding:5px 10px;font-size:.78rem">SS</button>
        <button type="button" id="${prefix}_aluminum" class="s-btn" onclick="${fnName}('aluminum')" style="padding:5px 10px;font-size:.78rem">Aluminium</button>
        <button type="button" id="${prefix}_nonferrous" class="s-btn" onclick="${fnName}('nonferrous')" style="padding:5px 10px;font-size:.78rem">Non-Ferrous</button>
      </div>`;
  }

  function upgradePropsSection() {
    const propsSection = document.getElementById("props");
    if (!propsSection) return;

    propsSection.innerHTML = `
      <div class="card">
        <h1 style="margin:0 0 6px">Material Properties & Comparison</h1>
        <p>Filter by alloy family or search any material grade, UNS, or WNr number. Compare two grades for mechanical/chemical graphs and acceptance %.</p>

        ${filterButtonsHTML("pCat", "setPrimaryCatFilter")}

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;align-items:center">
          <input type="text" id="matSearchInput" placeholder="Search grade, UNS, WNr, or alloy (e.g. 42CrMo4, 15-5PH, 6061)..." style="flex:1;min-width:220px" onkeydown="if(event.key==='Enter') searchMaterialGrades()">
          <button type="button" class="btn-p" onclick="searchMaterialGrades()" style="flex:0 0 auto;min-width:90px;height:36px;padding:0 16px">Search</button>
          <button type="button" class="btn-s" onclick="clearMaterialSearch()" style="height:36px;padding:0 12px">Clear</button>
        </div>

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

          ${filterButtonsHTML("cCat", "setCompCatFilter")}

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;align-items:center">
            <input type="text" id="compSearchInput" placeholder="Search second material grade, UNS, or WNr..." style="flex:1;min-width:220px" onkeydown="if(event.key==='Enter') searchCompareGrades()">
            <button type="button" class="btn-p" onclick="searchCompareGrades()" style="flex:0 0 auto;min-width:90px;height:36px;padding:0 16px">Search</button>
            <button type="button" class="btn-s" onclick="clearCompareSearch()" style="height:36px;padding:0 12px">Clear</button>
          </div>

          <div class="fg" style="max-width:460px;margin-bottom:14px">
            <label for="compMatSel">Select Second Material to Compare</label>
            <select id="compMatSel" onchange="renderComparison()"></select>
          </div>
          <div id="compResults"></div>
        </div>
      </div>
    `;

    loadExternalDataFiles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", upgradePropsSection);
  } else {
    upgradePropsSection();
  }
})();
