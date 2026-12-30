let cur = "round";

window.U = window.U || { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 };

window.SH = Object.assign(window.SH || {}, {
  round: {
    c: ["cell_dia"],
    f: "A = π × (D / 2)²",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="36" r="24" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><line x1="24" y1="36" x2="72" y2="36" stroke="#0f172a" stroke-dasharray="3,2"/><text x="48" y="32" font-size="9" text-anchor="middle" fill="#0f172a">D</text></svg>`
  },
  plate: {
    c: ["cell_width", "cell_thick"],
    wl: "Width (W)",
    tl: "Thickness (T)",
    f: "A = W × T",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="24" width="76" height="24" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><text x="48" y="18" font-size="9" text-anchor="middle" fill="#0f172a">W</text><text x="90" y="39" font-size="9" text-anchor="middle" fill="#0f172a">T</text></svg>`
  },
  pipe: {
    c: ["cell_od", "cell_thick"],
    tl: "Wall Thickness (T)",
    f: "A = π × [(OD / 2)² − (OD / 2 − T)²]",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="36" r="25" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><circle cx="48" cy="36" r="17" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><text x="48" y="8" font-size="9" text-anchor="middle" fill="#0f172a">OD</text><text x="48" y="39" font-size="8" text-anchor="middle" fill="#0f172a">T</text></svg>`
  },
  tube: {
    c: ["cell_width", "cell_thick"],
    wl: "Outer Width (W)",
    tl: "Wall Thickness (T)",
    f: "A = W² − (W − 2T)²",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="12" width="48" height="48" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><rect x="33" y="21" width="30" height="30" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><text x="48" y="9" font-size="9" text-anchor="middle" fill="#0f172a">W</text><text x="16" y="39" font-size="9" text-anchor="middle" fill="#0f172a">T</text></svg>`
  },
  rect_tube: {
    c: ["cell_width", "cell_height", "cell_thick"],
    wl: "Outer Width (B)",
    tl: "Wall Thickness (T)",
    f: "A = (B × H) − (B − 2T)(H − 2T)",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="14" width="76" height="44" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><rect x="20" y="24" width="56" height="24" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><text x="48" y="10" font-size="9" text-anchor="middle" fill="#0f172a">B</text><text x="4" y="39" font-size="9" text-anchor="middle" fill="#0f172a">H</text></svg>`
  },
  angle: {
    c: ["cell_leg", "cell_thick"],
    tl: "Thickness (T)",
    f: "A = (2A − T) × T",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><path d="M24,12 H36 V48 H72 V60 H24 Z" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><text x="16" y="39" font-size="9" text-anchor="middle" fill="#0f172a">A</text><text x="48" y="70" font-size="9" text-anchor="middle" fill="#0f172a">A</text></svg>`
  },
  ibeam: {
    c: ["cell_ibeam1", "cell_ibeam2"],
    f: "A = 2(B × tf) + (H − 2tf) × tw",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><path d="M22,12 H74 V22 H53 V50 H74 V60 H22 V50 H43 V22 H22 Z" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><text x="48" y="9" font-size="9" text-anchor="middle" fill="#0f172a">B</text><text x="12" y="39" font-size="9" text-anchor="middle" fill="#0f172a">H</text></svg>`
  },
  cchannel: {
    c: ["cell_cchannel1", "cell_cchannel2"],
    f: "A = (H × tw) + 2(B − tw) × tf",
    s: `<svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><path d="M26,12 H70 V22 H36 V50 H70 V60 H26 Z" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="2"/><text x="48" y="9" font-size="9" text-anchor="middle" fill="#0f172a">B</text><text x="16" y="39" font-size="9" text-anchor="middle" fill="#0f172a">H</text></svg>`
  }
});

function toggleMenu() {
  document.getElementById("side").classList.toggle("open");
  document.getElementById("ov").classList.toggle("open");
}

function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.v === id));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  document.getElementById("side").classList.remove("open");
  document.getElementById("ov").classList.remove("open");

  const schemaEl = document.getElementById("faq-schema");
  if (!schemaEl) return;

  if (id === "tol") {
    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What is the difference between ES/EI and es/ei?", "acceptedAnswer": { "@type": "Answer", "text": "Uppercase ES and EI denote the Upper and Lower deviations for holes (internal features), while lowercase es and ei denote the Upper and Lower deviations for shafts (external features)." } },
        { "@type": "Question", "name": "What is the difference between Hole Basis and Shaft Basis fits?", "acceptedAnswer": { "@type": "Answer", "text": "In a Hole Basis system, the hole lower deviation is zero (H) and the shaft varies. In a Shaft Basis system, the shaft upper deviation is zero (h) and the hole varies." } },
        { "@type": "Question", "name": "What are Clearance, Transition, and Interference fits?", "acceptedAnswer": { "@type": "Answer", "text": "A Clearance fit keeps the shaft smaller than the hole. A Transition fit allows slight clearance or interference. An Interference fit keeps the shaft larger than the hole for a tight press hold." } },
        { "@type": "Question", "name": "What does the IT grade number mean?", "acceptedAnswer": { "@type": "Answer", "text": "IT stands for International Tolerance grade (IT01 to IT18 under ISO 286). Lower numbers mean tighter, higher-precision tolerances; higher numbers mean wider tolerances." } }
      ]
    });
  } else if (id === "calc") {
    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Which metal shapes can I calculate on GanitCalci?", "acceptedAnswer": { "@type": "Answer", "text": "GanitCalci supports eight structural metal profiles: Round Bar, Flat Plate, Round Pipe, Square Tube, Rectangular Tube, Angle Iron (L-Section), I-Section (Beam), and C-Section (Channel)." } },
        { "@type": "Question", "name": "How is metal weight calculated?", "acceptedAnswer": { "@type": "Answer", "text": "Weight is calculated by multiplying the cross-sectional area of the selected shape by the length and the material's density (kg/m³), then multiplying by the quantity. Results are displayed to 5 decimal places in both kilograms (kg) and pounds (lbs)." } },
        { "@type": "Question", "name": "Does GanitCalci include mechanical and chemical properties?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Selecting a material displays density, ultimate tensile strength, yield strength, elongation, hardness, elastic modulus, and chemical composition (wt %)." } },
        { "@type": "Question", "name": "Can I enter a custom material density?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Select 'Custom Material Density...' at the bottom of the material dropdown menu to enter any custom density value in kg/m³." } }
      ]
    });
  }
}

function gm(v, u) {
  return (parseFloat(document.getElementById(v).value) || 0) * U[document.getElementById(u).value];
}

function setShape(s) {
  cur = s;
  document.querySelectorAll(".s-btn").forEach(b => b.classList.toggle("active", b.dataset.s === s));
  document.querySelectorAll(".dim-cell").forEach(c => c.style.display = "none");
  const g = typeof SH !== "undefined" ? SH[s] : null;
  if (!g) return;
  g.c.forEach(id => {
    const e = document.getElementById(id);
    if (e) e.style.display = e.classList.contains("two") ? "grid" : "block";
  });
  if (g.wl) document.getElementById("lbl_width").textContent = g.wl;
  if (g.tl) document.getElementById("lbl_thick").textContent = g.tl;
  document.getElementById("svgBox").innerHTML = g.s;
  document.getElementById("fTxt").textContent = g.f;
  // Auto-calculation disabled — weight calculates only on Calculate Weight click
}

function updateMat() {
  const sel = document.getElementById("matSel");
  const opt = sel.options[sel.selectedIndex];
  const k = opt.dataset.k;
  const al = opt.dataset.a;
  document.getElementById("cBox").style.display = opt.value === "custom" ? "block" : "none";
  const tb = document.getElementById("tBox");
  const ts = document.getElementById("tSel");
  if (al && typeof T !== "undefined" && T[al]) {
    tb.style.display = "block";
    ts.innerHTML = T[al].map((x, i) => `<option value="${i}">${x[1]}</option>`).join("");
  } else {
    tb.style.display = "none";
    ts.innerHTML = "";
    document.getElementById("tRow").style.display = "none";
  }
  renderProps(k, al);
  document.getElementById("propCard").style.display = "block";
  // Auto-calculation disabled — weight calculates only on Calculate Weight click
}

function onTemperChange() {
  const opt = document.getElementById("matSel").options[document.getElementById("matSel").selectedIndex];
  renderProps(opt.dataset.k, opt.dataset.a);
  document.getElementById("propCard").style.display = "block";
}

function onCalculateClick() {
  calc();
  const opt = document.getElementById("matSel").options[document.getElementById("matSel").selectedIndex];
  renderProps(opt.dataset.k, opt.dataset.a);
  const pc = document.getElementById("propCard");
  pc.style.display = "block";
  pc.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderProps(k, al) {
  const sel = document.getElementById("matSel");
  const opt = sel.options[sel.selectedIndex];
  const d = sel.value === "custom" ? (parseFloat(document.getElementById("cVal").value) || 7850) : parseFloat(sel.value);
  const hasM = typeof M !== "undefined";
  const m = (hasM && M[k]) ? M[k] : null;

  document.getElementById("pTitle").textContent = m ? m.t : opt.text;

  let u = m ? m.u : "—";
  let y = m ? m.y : "—";
  let e = m ? m.e : "—";
  let h = m ? m.h : "—";
  let mod = m ? m.m : "—";

  if (al && typeof T !== "undefined" && T[al]) {
    const tp = T[al][parseInt(document.getElementById("tSel").value) || 0] || T[al][0];
    u = tp[2];
    y = tp[3];
    e = tp[4];
    h = tp[5];
    mod = tp[6];
    document.getElementById("tNote").textContent = tp[7];
    document.getElementById("tRow").style.display = "flex";
    document.getElementById("actT").textContent = `Al ${al}-${tp[0]}`;
  } else {
    document.getElementById("tRow").style.display = "none";
  }

  document.getElementById("mBody").innerHTML =
    `<tr><th>Density</th><td>${d.toLocaleString()} kg/m³ (${(d / 1000).toFixed(3)} g/cm³)</td></tr>` +
    `<tr><th>Ultimate Tensile Strength</th><td>${u}</td></tr>` +
    `<tr><th>Yield Strength (0.2%)</th><td>${y}</td></tr>` +
    `<tr><th>Elongation at Break</th><td>${e}</td></tr>` +
    `<tr><th>Hardness</th><td>${h}</td></tr>` +
    `<tr><th>Elastic Modulus</th><td>${mod}</td></tr>`;

  if (m && m.c && m.c.length) {
    document.getElementById("cChips").innerHTML = m.c.map(x => `<div class="chip"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
    document.getElementById("pApp").innerHTML = `<strong>Applications:</strong> ${m.a || "—"}`;
  } else {
    document.getElementById("cChips").innerHTML = `<div class="chip"><span>Status</span><strong>Not in materials.js</strong></div>`;
    document.getElementById("pApp").innerHTML = `<strong>Note:</strong> Add key <code>${k}</code> to <code>materials.js</code> to display full chemical composition and mechanical datasheet.`;
  }
}

function calc() {
  const eb = document.getElementById("errBox");
  eb.style.display = "none";
  const sel = document.getElementById("matSel");
  const d = sel.value === "custom" ? (parseFloat(document.getElementById("cVal").value) || 0) : parseFloat(sel.value);
  const len = gm("lenV", "lenU");
  const qty = Math.max(1, parseInt(document.getElementById("qtyV").value) || 1);
  let area = 0, err = "";

  if (cur === "round") {
    const dia = gm("in_dia", "un_dia");
    area = Math.PI * Math.pow(dia / 2, 2);
  } else if (cur === "plate") {
    area = gm("in_width", "un_width") * gm("in_thick", "un_thick");
  } else if (cur === "pipe") {
    const od = gm("in_od", "un_od"), t = gm("in_thick", "un_thick");
    if (t * 2 >= od && od > 0) err = "Wall thickness (2×T) must be less than Outer Diameter (OD).";
    else area = Math.PI * (Math.pow(od / 2, 2) - Math.pow(Math.max(0, od / 2 - t), 2));
  } else if (cur === "tube") {
    const w = gm("in_width", "un_width"), t = gm("in_thick", "un_thick");
    if (t * 2 >= w && w > 0) err = "Wall thickness (2×T) must be less than Outer Width (W).";
    else area = w * w - Math.pow(Math.max(0, w - 2 * t), 2);
  } else if (cur === "angle") {
    const a = gm("in_leg", "un_leg"), t = gm("in_thick", "un_thick");
    if (t >= a && a > 0) err = "Thickness (T) must be less than Leg Width (A).";
    else area = (2 * a - t) * t;
  } else if (cur === "ibeam") {
    const h = gm("in_ih", "un_ih"), b = gm("in_ib", "un_ib"), tw = gm("in_itw", "un_itw"), tf = gm("in_itf", "un_itf");
    if (tf * 2 >= h && h > 0) err = "2×tf must be less than Height (H).";
    else if (tw > b && b > 0) err = "Web thickness (tw) cannot exceed Flange Width (B).";
    else area = 2 * (b * tf) + Math.max(0, h - 2 * tf) * tw;
  } else if (cur === "cchannel") {
    const h = gm("in_ch", "un_ch"), b = gm("in_cb", "un_cb"), tw = gm("in_ctw", "un_ctw"), tf = gm("in_ctf", "un_ctf");
    if (tf * 2 >= h && h > 0) err = "2×tf must be less than Height (H).";
    else if (tw > b && b > 0) err = "Web thickness (tw) cannot exceed Flange Width (B).";
    else area = h * tw + 2 * (b - tw) * tf;
  } else if (cur === "rect_tube") {
    const b = gm("in_width", "un_width"), h = gm("in_height", "un_height"), t = gm("in_thick", "un_thick");
    if ((t * 2 >= b && b > 0) || (t * 2 >= h && h > 0)) err = "Wall thickness (2×T) must be less than both Outer Width (B) and Outer Height (H).";
    else area = (b * h) - Math.max(0, b - 2 * t) * Math.max(0, h - 2 * t);
  }

  if (err) {
    eb.textContent = err;
    eb.style.display = "block";
    area = 0;
  }

  const lin = area * d;
  const sng = lin * len;
  const tot = sng * qty;
  document.getElementById("totKg").textContent = `${tot.toFixed(5)} kg`;
  document.getElementById("totLb").textContent = `${(tot * 2.20462262).toFixed(5)} lbs`;
  document.getElementById("sngW").textContent = `${sng.toFixed(5)} kg / ${(sng * 2.20462262).toFixed(5)} lbs`;
  document.getElementById("linW").textContent = `${lin.toFixed(5)} kg/m / ${(lin * 0.671968975).toFixed(5)} lb/ft`;
}

function copyWeight() {
  calc();
  const sel = document.getElementById("matSel");
  const matName = sel.options[sel.selectedIndex].text;
  const totKg = document.getElementById("totKg").textContent;
  const totLb = document.getElementById("totLb").textContent;
  const sngW = document.getElementById("sngW").textContent;
  const linW = document.getElementById("linW").textContent;
  const summary = `Material: ${matName}\nTotal Weight: ${totKg} (${totLb})\nSingle Piece: ${sngW}\nLinear Weight: ${linW}`;
  const btn = document.getElementById("copyBtn");
  const markCopied = () => {
    btn.textContent = "Copied!";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = "Copy Weight";
      btn.classList.remove("copied");
    }, 1800);
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(summary).then(markCopied).catch(() => fallbackCopy(summary, markCopied));
  } else {
    fallbackCopy(summary, markCopied);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  cb();
}

function resetCalc() {
  document.getElementById("matSel").selectedIndex = 2; // ASTM A36 (Mild Steel)
  document.getElementById("in_dia").value = 25;
  document.getElementById("in_width").value = 100;
  document.getElementById("in_height").value = 60;
  document.getElementById("in_od").value = 50;
  document.getElementById("in_leg").value = 50;
  document.getElementById("in_thick").value = 5;
  document.getElementById("in_ih").value = 150;
  document.getElementById("in_ib").value = 75;
  document.getElementById("in_itw").value = 5;
  document.getElementById("in_itf").value = 8;
  document.getElementById("in_ch").value = 150;
  document.getElementById("in_cb").value = 75;
  document.getElementById("in_ctw").value = 5;
  document.getElementById("in_ctf").value = 8;
  document.getElementById("lenV").value = 1;
  document.getElementById("qtyV").value = 1;
  document.querySelectorAll(".u-sel").forEach(u => u.value = u.id === "lenU" ? "m" : "mm");
  document.getElementById("tRow").style.display = "none";
  document.getElementById("errBox").style.display = "none";
  document.getElementById("totKg").textContent = "—";
  document.getElementById("totLb").textContent = "Click Calculate Weight";
  document.getElementById("sngW").textContent = "—";
  document.getElementById("linW").textContent = "—";
  updateMat();
  setShape("round");
}

setShape("round");
updateMat();
