const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    });
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

/* ---------- Project register (real ASES Consulting work, client names withheld) ---------- */
const PROJECTS = [
  { id: "p01", cats: ["highrise", "residential", "seismic"], code: "B+G+12+T", kind: "tower", b: 1, n: 13, t: true, mat: true,
    title: "High-rise residential apartment", place: "Gulele, Addis Ababa", year: "2026", status: "Foundation designed",
    specs: [["Foundation", "Mat (raft) with tie beams"], ["Founding level", "−4.50 m"], ["Design actions", "204,799 kN at foundation"], ["Allowable bearing", "423 kPa (net)"], ["Seismic", "ag = 0.10 g"], ["Software", "ETABS · SAFE 22"], ["Codes", "ES EN 1990, 1992-1-1, 1997-1, 1998-1, 1998-5"]],
    scope: ["Proved separate footings unworkable: 86% of the footprint, overlapping footings, differential settlement", "Raft checked for bearing, settlement, punching and EC8 actions (15 calculation checks)", "Solid slab design and reinforcement detailing"] },
  { id: "p02", cats: ["highrise", "seismic"], code: "G+M+12+R", kind: "tower", b: 0, n: 14, t: true, check: true,
    title: "Mid-rise building, EC8 stability verification", place: "Addis Ababa", year: "2026", status: "Seismic check",
    specs: [["Checks", "96 P-Δ (θ) + 96 inter-storey drift"], ["Behaviour factor", "q = 3"], ["Ground", "Type B, ag = 0.10 g"], ["Drift limit", "ν·dr ≤ 0.005 h"], ["Software", "ETABS"], ["Code", "EN 1998-1 §4.4.2.2, §4.4.3.2"]],
    scope: ["Storey-by-storey second-order (P-Δ) sensitivity check", "Damage-limitation drift check for every seismic case", "Report generated straight from the ETABS model"] },
  { id: "p03", cats: ["highrise", "residential"], code: "B+G+11+R", kind: "tower", b: 1, n: 12, t: true,
    title: "Twelve-storey building", place: "Ethiopia", status: "In design",
    specs: [["Structure", "Reinforced concrete"], ["Analysis", "Full 3D model"], ["Software", "ETABS · ProtaStructure"]],
    scope: ["3D analysis and design model", "Drawings coordinated with the architectural set"] },
  { id: "p04", cats: ["highrise", "residential"], code: "B+G+9+T", kind: "tower", b: 1, n: 10, t: true,
    title: "Apartment building", place: "Ethiopia", status: "Delivered",
    specs: [["Use", "Residential apartments"], ["Structure", "Reinforced concrete"], ["Deliverable", "Bill of quantities"]],
    scope: ["Structural design", "Bill of quantities for the structure"] },
  { id: "p05", cats: ["highrise", "residential"], code: "B+G+8", kind: "tower", b: 1, n: 9,
    title: "Apartment building", place: "Ethiopia", status: "Design agreement",
    specs: [["Use", "Residential apartments"], ["Structure", "Reinforced concrete"]],
    scope: ["Structural design under a signed design agreement"] },
  { id: "p06", cats: ["highrise", "residential"], code: "G+7+T", kind: "tower", b: 0, n: 8, t: true,
    title: "Real estate residential block", place: "Bahir Dar", status: "Delivered",
    specs: [["Client type", "Real estate developer"], ["Structure", "Reinforced concrete"], ["Deliverable", "Bill of quantities"]],
    scope: ["Structural quantities and BOQ for a G+7 block with terrace"] },
  { id: "p07", cats: ["seismic"], code: "FLAT SLAB", kind: "slab",
    title: "Flat slab with stud-rail punching shear", place: "Ethiopia", status: "Rev 2 drawings",
    specs: [["System", "Flat slab, no drop beams"], ["Punching", "Stud rails at columns"], ["Code", "Eurocode 2"]],
    scope: ["Flat slab reinforcement layout", "Stud-rail punching shear design and drawings"] },
  { id: "p08", cats: ["residential"], code: "G+2", kind: "tower", b: 0, n: 3,
    title: "Private residence", place: "Ethiopia", status: "Delivered",
    specs: [["Use", "Family residence"], ["Structure", "Reinforced concrete"]],
    scope: ["Structural design and drawings"] },
  { id: "p09", cats: ["other"], code: "CHURCH", kind: "church",
    title: "New church", place: "Ethiopia", status: "Design",
    specs: [["Use", "Place of worship"], ["Deliverables", "Sections and design drawings"]],
    scope: ["Structure for a tall, open worship hall"] },
  { id: "p10", cats: ["other"], code: "PACK HOUSE", kind: "portal",
    title: "Pack house", place: "Ethiopia", status: "Design",
    specs: [["Use", "Agricultural pack house"], ["Form", "Long-span shed"]],
    scope: ["Structure for a clear-span working floor"] },
  { id: "p11", cats: ["tools"], code: "SOFTWARE", kind: "tool",
    title: "RepoSnap", place: "Desktop tool", year: "2026", status: "Released", link: "https://davesep77.github.io/git-github-publish-in-one/",
    specs: [["What", "Folder to GitHub in one click"], ["Built for", "Engineering teams sharing work"]],
    scope: ["Desktop app that publishes a folder to GitHub with one click"] },
];

const svgNS = "http://www.w3.org/2000/svg";
function elevation(p) {
  const W = 320, H = 220, ground = 168;
  const parts = [];
  const line = (x1, y1, x2, y2, cls = "ln") => parts.push(`<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
  parts.push(`<rect class="soil" x="0" y="${ground}" width="${W}" height="${H - ground}"/>`);
  if (p.kind === "tower") {
    const fh = Math.min(16, 140 / (p.n + (p.t ? 0.6 : 0)));
    const w = p.n > 6 ? 92 : 120, x = (W - w) / 2;
    const top = ground - p.n * fh;
    const g0 = parts.length;
    parts.push(`<rect class="mass" x="${x}" y="${top}" width="${w}" height="${p.n * fh}"/>`);
    for (let i = 1; i < p.n; i++) line(x, ground - i * fh, x + w, ground - i * fh, "fl");
    [x + w * 0.25, x + w * 0.5, x + w * 0.75].forEach((cx) => line(cx, top, cx, ground, "col"));
    if (p.t) parts.push(`<rect class="mass" x="${x + w * 0.3}" y="${top - fh * 0.6}" width="${w * 0.4}" height="${fh * 0.6}"/>`);
    parts.splice(g0, parts.length - g0, `<g class="rise">${parts.slice(g0).join("")}</g>`);
    for (let i = 0; i < (p.b || 0); i++) parts.push(`<rect class="base" x="${x - 6}" y="${ground + i * 14}" width="${w + 12}" height="14"/>`);
    const fy = ground + (p.b || 0) * 14;
    parts.push(`<rect class="${p.mat ? "matf" : "fdn"}" x="${x - 14}" y="${fy}" width="${w + 28}" height="${p.mat ? 7 : 4}"/>`);
    if (p.check) for (let i = 1; i <= p.n; i++) { const y = ground - i * fh + fh / 2; const d = 4 + i * 1.5; line(x + w + 8, y, x + w + 8 + d, y, "drift"); }
    parts.push(p.check ? `<text class="lbl" text-anchor="end" x="${x - 10}" y="${top + 4}">${p.code}</text>` : `<text class="lbl" x="${x + w + 10}" y="${top + 4}">${p.code}</text>`);
  } else if (p.kind === "slab") {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const cx = 70 + c * 60, cy = 40 + r * 50;
      parts.push(`<rect class="mass" x="${cx - 5}" y="${cy - 5}" width="10" height="10"/>`);
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx, dy]) => line(cx + dx * 8, cy + dy * 8, cx + dx * 22, cy + dy * 22, "stud"));
    }
    parts.length = parts.length; parts.splice(0, 1);
    parts.unshift(`<rect class="slabplate" x="40" y="15" width="240" height="150"/>`);
  } else if (p.kind === "church") {
    parts.push(`<path class="mass" d="M95 ${ground} V100 L160 46 L225 100 V${ground} Z"/>`);
    parts.push(`<path class="mass" d="M146 54 V18 h28 V54"/>`);
    line(160, 4, 160, 18, "col"); line(153, 9, 167, 9, "col");
    line(95, 100, 225, 100, "fl");
  } else if (p.kind === "portal") {
    parts.push(`<path class="mass" d="M40 ${ground} V98 L160 70 L280 98 V${ground} Z"/>`);
    [40, 100, 160, 220, 280].forEach((x) => line(x, x === 160 ? 70 : 84 + Math.abs(160 - x) * 0.12, x, ground, "col"));
  } else {
    parts.splice(0);
    parts.push(`<rect class="toolbg" x="0" y="0" width="${W}" height="${H}"/>`);
    parts.push(`<text class="toolmark" x="${W / 2}" y="${H / 2}">RepoSnap</text>`);
    parts.push(`<text class="toolsub" x="${W / 2}" y="${H / 2 + 24}">FOLDER → GITHUB IN ONE CLICK</text>`);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="RepoSnap">${parts.join("")}</svg>`;
  }
  if (p.kind !== "tower") parts.splice(1, parts.length - 1, `<g class="rise">${parts.slice(1).join("")}</g>`);
  if (p.kind !== "slab") line(0, ground, W, ground, "gl");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Elevation diagram, ${p.code}">${parts.join("")}</svg>`;
}

const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
if (grid) {
  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="project-card spec-card${i === 0 ? " is-featured" : ""}" data-category="${p.cats.join(" ")}">
      <button class="spec-open" type="button" data-id="${p.id}" aria-haspopup="dialog" aria-label="Open details: ${p.title}, ${p.code}">
        <span class="project-number">${String(i + 1).padStart(2, "0")} — ${p.code}</span>
        <span class="spec-status">${p.status}</span>
        <span class="spec-figure">${elevation(p)}</span>
        <span class="spec-meta">
          <span>${i === 0 ? '<span class="feat-kicker">Featured project</span>' : ""}<strong>${p.title}</strong><em>${p.place}</em></span>
          <span class="spec-year">${p.year || ""}</span>
          ${i === 0 ? `<span class="feat-stats">${p.specs.slice(1, 4).map(([k, v]) => `<span><b>${v.replace(" at foundation", "").replace(" (net)", "")}</b><small>${k}</small></span>`).join("")}</span><span class="feat-cta">Open the full spec sheet <span aria-hidden="true">↗</span></span>` : ""}
        </span>
      </button>
    </article>`).join("");

  const cards = [...grid.querySelectorAll(".project-card")];
  if ("IntersectionObserver" in window) {
    grid.classList.add("will-rise");
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
    }), { threshold: 0.35 });
    cards.forEach((c) => io.observe(c));
  }
  document.querySelectorAll(".filter-button").forEach((button, _, all) => {
    button.addEventListener("click", () => {
      const f = button.dataset.filter;
      all.forEach((b) => { b.classList.toggle("is-active", b === button); b.setAttribute("aria-pressed", String(b === button)); });
      cards.forEach((card) => card.classList.toggle("is-hidden", !(f === "all" || card.dataset.category.split(" ").includes(f))));
    });
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".spec-open");
    if (!btn || !dialog) return;
    const p = PROJECTS.find((x) => x.id === btn.dataset.id);
    dialog.querySelector("#dialog-figure").innerHTML = elevation(p);
    dialog.querySelector("#dialog-kicker").textContent = `${p.code} · ${p.status}${p.year ? " · " + p.year : ""}`;
    dialog.querySelector("#dialog-title").textContent = p.title;
    dialog.querySelector("#dialog-place").innerHTML = p.link
      ? `<a href="${p.link}" target="_blank" rel="noreferrer">Open the RepoSnap page ↗</a>` : p.place;
    dialog.querySelector("#dialog-specs").innerHTML = p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    dialog.querySelector("#dialog-scope").innerHTML = p.scope.map((s) => `<li>${s}</li>`).join("");
    dialog.showModal();
  });
  dialog?.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js-ready");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  document
    .querySelectorAll(".intro-copy, .impact-strip, .section-heading, .work-lede, .values-heading, .value-item, .expertise-heading, .capability-grid, .contact-main")
    .forEach((element) => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
}

const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
  const markReady = () => heroVideo.classList.add("is-ready");
  if (heroVideo.readyState >= 3) markReady();
  else heroVideo.addEventListener("canplay", markReady, { once: true });
}

const fillHeading = document.querySelector(".fill-words");
if (fillHeading) {
  const wrapWords = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(part);
          else {
            const word = document.createElement("span");
            word.className = "w";
            word.textContent = part;
            frag.append(word);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        wrapWords(child);
      }
    });
  };
  wrapWords(fillHeading);
  const words = [...fillHeading.querySelectorAll(".w")];
  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = fillHeading.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.5 + rect.height)));
    const lit = Math.round(progress * words.length);
    words.forEach((word, i) => word.classList.toggle("on", i < lit));
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

const counters = document.querySelectorAll("[data-count]");
if (counters.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  counters.forEach((el) => {
    const end = Number(el.dataset.count), start = performance.now() + 700, dur = 1600;
    el.textContent = "0";
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))).toLocaleString("en-US");
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
