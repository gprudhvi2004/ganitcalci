// tolerance.js — Standalone Tolerance Calculator for GanitCalci
(function () {
  // 1. Add sidebar button under Mechanical Calculators
  const side = document.getElementById("side");
  const navBtn = document.createElement("button");
  navBtn.type = "button";
  navBtn.className = "nav-btn";
  navBtn.dataset.v = "tol";
  navBtn.textContent = "Tolerance Calculator";
  navBtn.onclick = () => showView("tol");
  const firstSiteTitle = side.querySelectorAll(".g-title")[1];
  side.insertBefore(navBtn, firstSiteTitle);

  // 2. Inject the Tolerance Calculator view right after #calc
  const calcSec = document.getElementById("calc");
  const tolSec = document.createElement("section");
  tolSec.id = "tol";
  tolSec.className = "view";
  tolSec.innerHTML = `
    <div class="card">
      <h1>Tolerance Calculator</h1>
      <p>Calculate <strong>Limits & Deviations</strong>, <strong>Hole / Shaft Fits</strong> (Clearance, Transition, Interference), and <strong>Worst-Case & RSS Stack-Up</strong>.</p>

      <div class="tabs">
        <button type="button" class="s-btn active" data-tm="limits" onclick="setTolMode('limits')">Limits & Band</button>
        <button type="button" class="s-btn" data-tm="fit" onclick="setTolMode('fit')">Hole / Shaft Fit</button>
        <button type="button" class="s-btn" data-tm="stack" onclick="setTolMode('stack')">Stack-Up (WC / RSS)</button>
      </div>

      <div class="grid">
        <div>
          <!-- Mode 1: Limits & Band -->
          <div id="tm_limits">
            <div class="fg"><label for="t_nom">Nominal Size (mm)</label><input type="number" id="t_nom" value="25" step="any" oninput="calcTol()"></div>
            <div class="two">
              <div class="fg"><label for="t_up">Upper Deviation (+ / − mm)</label><input type="number" id="t_up" value="0.05" step="any" oninput="calcTol()"></div>
              <div class="fg"><label for="t_lo">Lower Deviation (+ / − mm)</label><input type="number" id="t_lo" value="-0.02" step="any" oninput="calcTol()"></div>
            </div>
          </div>

          <!-- Mode 2: Hole / Shaft Fit -->
          <div id="tm_fit" style="display:none">
            <div class="fg"><label for="f_nom">Nominal Size (mm)</label><input type="number" id="f_nom" value="20" step="any" oninput="calcTol()"></div>
            <div class="two">
              <div class="fg"><label for="f_hUp">Hole Upper Dev (mm)</label><input type="number" id="f_hUp" value="0.021" step="any" oninput="calcTol()"></div>
              <div class="fg"><label for="f_hLo">Hole Lower Dev (mm)</label><input type="number" id="f_hLo" value="0.000" step="any" oninput="calcTol()"></div>
            </div>
            <div class="two">
              <div class="fg"><label for="f_sUp">Shaft Upper Dev (mm)</label><input type="number" id="f_sUp" value="-0.007" step="any" oninput="calcTol()"></div>
              <div class="fg"><label for="f_sLo">Shaft Lower Dev (mm)</label><input type="number" id="f_sLo" value="-0.020" step="any" oninput="calcTol()"></div>
            </div>
          </div>

          <!-- Mode 3: Tolerance Stack-Up -->
          <div id="tm_stack" style="display:none">
            <p style="font-size:.82rem;margin-bottom:8px">Enter individual part tolerances (± mm), separated by commas (e.g. <code>0.1, 0.05, 0.08, 0.12</code>).</p>
            <div class="fg"><label for="s_list">Component Tolerances (± mm)</label><input type="text" id="s_list" value="0.1, 0.05, 0.08, 0.12" oninput="calcTol()"></div>
            <div class="fg"><label for="s_nom">Total Nominal Dimension (mm, optional)</label><input type="number" id="s_nom" value="100" step="any" oninput="calcTol()"></div>
          </div>

          <div class="acts">
            <button type="button" class="btn-p" onclick="calcTol()">Calculate Tolerance</button>
            <button type="button" class="btn-c" id="tolCopyBtn" onclick="copyTol()">Copy Result</button>
            <button type="button" class="btn-s" onclick="resetTol()">Reset</button>
          </div>
        </div>

        <div class="res">
          <div class="hi-res">
            <span id="tol_res_lbl">Total Tolerance Band</span>
            <strong id="tol_res_val">0.07000 mm</strong>
            <small id="tol_res_sub" style="font-weight:700;color:#1e40af">Mean: 25.01500 mm</small>
          </div>
          <ul class="m-list" id="tol_details"></ul>
        </div>
      </div>
    </div>
  `;
  calcSec.insertAdjacentElement("afterend", tolSec);

  // 3. Global functions for the UI
  window.tolMode = "limits";

  window.setTolMode = function (mode) {
    window.tolMode = mode;
    document.querySelectorAll("#tol .s-btn").forEach(b => b.classList.toggle("active", b.dataset.tm === mode));
    document.getElementById("tm_limits").style.display = mode === "limits" ? "block" : "none";
    document.getElementById("tm_fit").style.display = mode === "fit" ? "block" : "none";
    document.getElementById("tm_stack").style.display = mode === "stack" ? "block" : "none";
    calcTol();
  };

  window.calcTol = function () {
    const lbl = document.getElementById("tol_res_lbl");
    const val = document.getElementById("tol_res_val");
    const sub = document.getElementById("tol_res_sub");
    const det = document.getElementById("tol_details");

    if (window.tolMode === "limits") {
      const nom = parseFloat(document.getElementById("t_nom").value) || 0;
      const d1 = parseFloat(document.getElementById("t_up").value) || 0;
      const d2 = parseFloat(document.getElementById("t_lo").value) || 0;
      const maxL = nom + Math.max(d1, d2);
      const minL = nom + Math.min(d1, d2);
      const band = maxL - minL;
      const mean = (maxL + minL) / 2;
      lbl.textContent = "Total Tolerance Band";
      val.textContent = `${band.toFixed(5)} mm`;
      sub.textContent = `Mean: ${mean.toFixed(5)} mm`;
      sub.style.color = "#1e40af";
      det.innerHTML =
        `<li><span>Upper Limit (Max):</span><strong>${maxL.toFixed(5)} mm</strong></li>` +
        `<li><span>Lower Limit (Min):</span><strong>${minL.toFixed(5)} mm</strong></li>` +
        `<li><span>Symmetric (±):</span><strong>±${(band / 2).toFixed(5)} mm</strong></li>`;
    } else if (window.tolMode === "fit") {
      const nom = parseFloat(document.getElementById("f_nom").value) || 0;
      const hMax = nom + (parseFloat(document.getElementById("f_hUp").value) || 0);
      const hMin = nom + (parseFloat(document.getElementById("f_hLo").value) || 0);
      const sMax = nom + (parseFloat(document.getElementById("f_sUp").value) || 0);
      const sMin = nom + (parseFloat(document.getElementById("f_sLo").value) || 0);
      const maxCl = hMax - sMin;
      const minCl = hMin - sMax;
      let fitType = "Transition Fit", color = "#b45309";
      if (minCl >= 0) { fitType = "Clearance Fit"; color = "#15803d"; }
      else if (maxCl <= 0) { fitType = "Interference Fit"; color = "#dc2626"; }
      lbl.textContent = "Fit Classification";
      val.textContent = fitType;
      sub.textContent = `Hole: ${hMin.toFixed(5)}–${hMax.toFixed(5)} | Shaft: ${sMin.toFixed(5)}–${sMax.toFixed(5)}`;
      sub.style.color = color;
      det.innerHTML =
        `<li><span>Max Clearance:</span><strong>${maxCl.toFixed(5)} mm</strong></li>` +
        `<li><span>Min Clearance:</span><strong>${minCl.toFixed(5)} mm</strong></li>` +
        `<li><span>Total Fit Variation:</span><strong>${(maxCl - minCl).toFixed(5)} mm</strong></li>`;
    } else {
      const parts = (document.getElementById("s_list").value || "")
        .split(",")
        .map(x => Math.abs(parseFloat(x.trim())))
        .filter(x => !isNaN(x));
      const nom = parseFloat(document.getElementById("s_nom").value) || 0;
      const wc = parts.reduce((a, b) => a + b, 0);
      const rss = Math.sqrt(parts.reduce((a, b) => a + b * b, 0));
      lbl.textContent = "Worst-Case Stack-Up (±)";
      val.textContent = `±${wc.toFixed(5)} mm`;
      sub.textContent = `RSS Statistical: ±${rss.toFixed(5)} mm`;
      sub.style.color = "#1e40af";
      det.innerHTML =
        `<li><span>Parts Counted:</span><strong>${parts.length}</strong></li>` +
        `<li><span>Worst-Case Range:</span><strong>${(nom - wc).toFixed(5)} to ${(nom + wc).toFixed(5)} mm</strong></li>` +
        `<li><span>RSS Range:</span><strong>${(nom - rss).toFixed(5)} to ${(nom + rss).toFixed(5)} mm</strong></li>`;
    }
  };

  window.copyTol = function () {
    calcTol();
    const text =
      `${document.getElementById("tol_res_lbl").textContent}: ${document.getElementById("tol_res_val").textContent}\n` +
      `${document.getElementById("tol_res_sub").textContent}`;
    const btn = document.getElementById("tolCopyBtn");
    const done = () => {
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => { btn.textContent = "Copy Result"; btn.classList.remove("copied"); }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    }
  };

  window.resetTol = function () {
    document.getElementById("t_nom").value = 25;
    document.getElementById("t_up").value = 0.05;
    document.getElementById("t_lo").value = -0.02;
    document.getElementById("f_nom").value = 20;
    document.getElementById("f_hUp").value = 0.021;
    document.getElementById("f_hLo").value = 0.000;
    document.getElementById("f_sUp").value = -0.007;
    document.getElementById("f_sLo").value = -0.020;
    document.getElementById("s_list").value = "0.1, 0.05, 0.08, 0.12";
    document.getElementById("s_nom").value = 100;
    calcTol();
  };

  calcTol();
})();
