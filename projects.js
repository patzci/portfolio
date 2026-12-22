/* ===== EDIT ME: your projects live here, and only here. =====
   Add, remove, or reorder entries and the home page, projects page, and each project's own page all update.

   CARD (home belt + projects page)
   - id:       a short name used in the project's web address. Use only lowercase letters, numbers, and hyphens
               (like "my-project"). Every project needs a different id.
   - title, meta (the small details line), bullets (short bullet points)
   - image:    the picture on the card (path in assets/img/projects/, or "" for none), alt: its description

   PROJECT PAGE (opens when someone clicks the card)
   - description: a list of paragraphs, each in its own quotes
   - skills:      a list of skills, each in its own quotes. Delete the line to hide that section.
   - media:       pictures and videos. Each one looks like:
        { type: "image", src: "assets/img/projects/pic.jpg", alt: "What it shows", caption: "Optional caption" }
        { type: "video", src: "assets/video/demo.mp4", caption: "Optional caption" }   (add poster: "path.jpg" for a cover image)

   Keep the commas between items and the quotes around text. A double quote inside text is written as \"  */

const PROJECTS = [
  {
    id: "project-1",
    title: "Project name 1",
    meta: "Team project, January to May 2026",
     statement: "One or two sentences that sum up the whole project.",
    bullets: ["What you built or did.", "A key result or number.", "A tool or skill you used."],
    description: ["First paragraph: what the project is and why you did it.", "Second paragraph: how you approached it, what you found, and what you learned."],
    skills: ["Python", "Data analysis", "Teamwork", "Technical writing"],
    media: [
      { type: "image", src: "assets/img/projects/project-1.jpg", alt: "Describe this picture", caption: "Caption for this picture" },
      { type: "image", src: "assets/img/projects/project-1-b.jpg", alt: "Describe this picture", caption: "Caption for this picture" }
    ],
    image: "assets/img/projects/project-1.jpg",
    alt: "Describe the image for project 1"
  },
  {
    id: "project-2",
    title: "Project name 2",
    meta: "Personal project, 2026",
     statement: "One or two sentences that sum up the whole project.",
    bullets: ["What you built or did.", "A key result or number.", "A tool or skill you used."],
    description: ["First paragraph: what the project is and why you did it.", "Second paragraph: how you approached it, what you found, and what you learned."],
    skills: ["Python", "Data analysis", "Teamwork", "Technical writing"],
    media: [
      { type: "image", src: "assets/img/projects/project-2.jpg", alt: "Describe this picture", caption: "Caption for this picture" },
      { type: "image", src: "assets/img/projects/project-2-b.jpg", alt: "Describe this picture", caption: "Caption for this picture" }
    ],
    image: "assets/img/projects/project-2.jpg",
    alt: "Describe the image for project 2"
  },
  {
    id: "project-3",
    title: "Identification of an Unknown Weak Acid",
    meta: "November 2026 - December 2026",
     statement: "Determined the identity of an unknown weak acid to be nicotinic acid from its molar mass and pK<sub>a</sub>.",
    bullets: ["Standardized a NaOH solution using potassium hydrogen phthalate (KHP) as the primary standard to a concentration of 0.09486±0.002356 M.", "Determined titration endpoints using the derivative method and Gran plots, with data points agreeing within ±0.5%.", "Calculated the unknown weak acid's molar mass to be 128.23±10.01 g/mol and its pK<sub>a</sub> to be 4.78±0.0309."],
    description: ["First paragraph: what the project is and why you did it.", "Second paragraph: how you approached it, what you found, and what you learned."],
    skills: ["Titration", "Data Analysis", "Solution Standardization", "Equipment Calibration"],
    media: [
      { type: "image", src: "assets/img/projects/titration-curve.png", alt: "Titration curve of unknown acid", caption: "Titration curve of unknown acid" },
      { type: "image", src: "assets/img/projects/first-derivative-curve.png", alt: "First derivative method graph", caption: "First derivative method graph" },
      { type: "image", src: "assets/img/projects/second-derivative-curve.png", alt: "Second derivative method graph", caption: "Second derivative method graph" },
      { type: "image", src: "assets/img/projects/gran-plot.png", alt: "Gran plot graph", caption: "Gran plot graph" }
    ],
    image: "assets/img/projects/titration-curve.png",
    alt: "Describe the image for project 3"
  },
  {
    id: "project-4",
    title: "Galvanic Cell Current Output",
    meta: "August 2025 - March 2026",
     statement: "Tested varying isopropanol concentrations in the electrolyte of a copper-zinc galvanic cell and their effects on the cell's current output.",
    bullets: ["Assembled 18 copper-zinc galvanic cells to test their current output with 0.1 M copper sulfate electrolytes across various isopropanol concentrations (0-25%).", "Determined an exponential relationship between the two variables, signalling lower current outputs for higher isopropanol concentrations.", "Validated experimental findings and curve fits with published literature."],
    description: ["First paragraph: what the project is and why you did it.", "Second paragraph: how you approached it, what you found, and what you learned."],
    skills: ["Electrochemical Testing", "Electrolyte Formulation", "Data Analysis", "Design of Experiments"],
    media: [
      { type: "image", src: "assets/img/projects/galvanic-cell-setup.jpg", alt: "Electrochemical testing setup", caption: "Electrochemical testing setup" },
      { type: "image", src: "assets/img/projects/galvanic-cells.jpg", alt: "All galvanic cells", caption: "All galvanic cells" },
      { type: "image", src: "assets/img/projects/zinc-anode.jpg", alt: "Oxidation of zinc anode", caption: "Oxidation of zinc anode" },
      { type: "image", src: "assets/img/projects/current-isopropanol-graph.png", alt: "Current Output vs Isopropanol Concentration", caption: "Current Output vs Isopropanol Concentration" }
    ],
    image: "assets/img/projects/galvanic-cell-setup.jpg",
    alt: "Describe the image for project 4"
  },
  {
    id: "project-5",
    title: "Reflectivity vs Conductivity in Metals",
    meta: "August 2024 - March 2025",
     statement: "Determined a logarithmic relationship between the reflectivity and electrical conductivity of metals using data collected on multiple metal alloys",
    bullets: ["Utilized dremel, lapping films, and polishing compounds to eliminate confounding variables affecting reflectivity measurements (surface roughness, surface debris, etc.)", "Validated curve fits and linear regression models against the established Hagen-Rubens relation", "Utilized CAD to create a mounting structure for the laser diode and light sensor to minimize variance in measurements."],
    description: ["First paragraph: what the project is and why you did it.", "Second paragraph: how you approached it, what you found, and what you learned."],
    skills: ["CAD", "Data Analysis", "Design of Experiments"],
    media: [
      { type: "image", src: "assets/img/projects/reflectivity-setup.jpg", alt: "Data collection setup for reflectivity", caption: "Data collection setup for reflectivity" },
      { type: "image", src: "assets/img/projects/reflectivity-conductivity-graph.png", alt: "Reflectivity vs Conductivity", caption: "Reflectivity vs Conductivity" }
    ],
    image: "assets/img/projects/reflectivity-setup.jpg",
    alt: "Describe the image for project 5"
  },
  {
    id: "project-6",
    title: "Weather Station",
    meta: "October 2023 - May 2025",
     statement: "An air quality monitoring device that measures carbon dioxide, carbon monoxide, oxygen, temperature, and volatile organic compounds in air.",
    bullets: ["Collaborated on a 7-person team to build an air quality monitoring device using Arduino IDE and C++.", "Wired electrical components and connected sensor chips to enable accurate and stable data collection.", "Evaluated multiple CAD iterations based on internal air flow and sensor thermal management to select an optimal 3D-printed enclosure."],
    description: ["First paragraph: what the project is and why you did it.", "Second paragraph: how you approached it, what you found, and what you learned."],
    skills: ["Arduino IDE", "Soldering", "Design", "Teamwork"],
    media: [
      { type: "image", src: "assets/img/projects/weather-station-top.jpg", alt: "Top view of weather station device", caption: "Top view of weather station device" },
      { type: "image", src: "assets/img/projects/weather-station-side.jpg", alt: "Side view of weather station device", caption: "Side view of weather station device" }
    ],
    image: "assets/img/projects/weather-station-top.jpg",
    alt: "Describe the image for project 6"
  }
];

/* ===== Don't need to edit below this line ===== */

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.innerHTML = text;
  return e;
}

function projectKey(p, i) { return p.id || String(i + 1); }

function buildCard(p, i, isClone) {
  const card = el("article", "card");
  const thumb = el("div", "thumb");
  if (p.image) {
    const img = document.createElement("img");
    img.src = p.image; img.alt = isClone ? "" : (p.alt || ""); img.loading = "lazy";
    img.onerror = function () { img.remove(); };
    thumb.appendChild(img);
  }
  card.appendChild(thumb);

  // the title is the link; CSS stretches it so the whole card is clickable
  const h = el("h3");
  const a = el("a", "", p.title);
  a.href = "project.html?id=" + encodeURIComponent(projectKey(p, i));
  if (isClone) a.tabIndex = -1;
  h.appendChild(a);
  card.appendChild(h);

  if (p.meta) card.appendChild(el("p", "meta", p.meta));
  if (p.statement) {
    card.classList.add("has-statement");
    card.appendChild(el("p", "statement", p.statement));
  }
  if (p.bullets && p.bullets.length) {
    const ul = el("ul", "bullets");
    p.bullets.forEach(function (t) { ul.appendChild(el("li", "", t)); });
    card.appendChild(ul);
  } else if (p.result) {
    card.appendChild(el("p", "result", p.result));
  }
  card.appendChild(el("span", "cue", "View details \u2192"));
  if (isClone) card.setAttribute("aria-hidden", "true");
  return card;
}

// Shared by EVERY auto-scrolling belt (home page and project pages).
// - the arrows stop the automatic scrolling
// - once the cursor has been away from the belt and its arrows for 5 seconds, it starts scrolling again
function setupBelt(belt, track, prev, next, seconds, reduce) {
  const RESTART_AFTER = 5000;                       // milliseconds
  const zones = [belt, prev.parentElement];         // the belt and its arrow buttons count as one
  let timer = null;
  let hovering = false;
  let focused = false;

  function videoPlaying() {
    return Array.prototype.some.call(belt.querySelectorAll("video"), function (v) { return !v.paused && !v.ended; });
  }

  function scheduleRestart() {
    clearTimeout(timer);
    if (hovering || focused || !belt.classList.contains("stopped")) return;
    timer = setTimeout(function () {
      if (hovering || focused) return;
      if (videoPlaying()) { scheduleRestart(); return; }   // wait until the video stops
      restartBelt();
    }, RESTART_AFTER);
  }

  function stopBelt() {
    if (belt.classList.contains("manual") || belt.classList.contains("stopped")) return;
    const x = -new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
    track.style.animation = "none";
    track.style.transform = "none";
    belt.classList.add("stopped");
    belt.scrollLeft = x;
    scheduleRestart();
  }

  function restartBelt() {
    if (!belt.classList.contains("stopped")) return;
    const half = track.scrollWidth / 2;
    const progress = (belt.scrollLeft % half) / half;      // pick up from where the belt is now
    belt.classList.remove("stopped");
    belt.scrollLeft = 0;
    track.style.transform = "";
    track.style.animation = "";
    track.style.animationDuration = seconds + "s";
    track.style.animationDelay = (-progress * seconds) + "s";
  }

   function step(dir) {
    stopBelt();
    const item = track.firstElementChild;
    const w = item.getBoundingClientRect().width + parseFloat(getComputedStyle(item).marginRight);
    const behavior = reduce ? "auto" : "smooth";
    const x = belt.scrollLeft;

    if (belt.classList.contains("manual")) {          // reduced-motion belt: wrap from one end to the other
      const max = belt.scrollWidth - belt.clientWidth;
      if (dir < 0 && x <= 1) { belt.scrollTo({ left: max, behavior: behavior }); scheduleRestart(); return; }
      if (dir > 0 && x >= max - 1) { belt.scrollTo({ left: 0, behavior: behavior }); scheduleRestart(); return; }
    } else {                                          // the belt holds two identical copies, so jump between them to loop forever
      const half = track.scrollWidth / 2;
      if (dir < 0 && x < w + 2) belt.scrollLeft = x + half;
      else if (dir > 0 && x >= half) belt.scrollLeft = x - half;
    }
    belt.scrollBy({ left: dir * w, behavior: behavior });
    scheduleRestart();
  }


  zones.forEach(function (z) {
    z.addEventListener("pointerenter", function () { hovering = true; clearTimeout(timer); });
    z.addEventListener("pointerleave", function () { hovering = false; scheduleRestart(); });
    z.addEventListener("focusin", function (e) {
      focused = !!(e.target.matches && e.target.matches(":focus-visible"));   // keyboard focus only
      if (focused) clearTimeout(timer);
    });
    z.addEventListener("focusout", function () { focused = false; scheduleRestart(); });
  });

  prev.addEventListener("click", function () { step(-1); });
  next.addEventListener("click", function () { step(1); });
  belt.addEventListener("play", stopBelt, true);       // pressing play on a video stops the scrolling
}

// One picture or video with its caption
function plain(t) { return String(t || "").replace(/<[^>]*>/g, ""); }

// Opens the enlarged view of one picture or video. The arrows (or the left / right keys)
// move through the project's other pictures; Esc, the Close button, or a click outside closes it.
function openLightbox(media, start) {
  let index = start;
  const lastFocus = document.activeElement;
  const prevOverflow = document.documentElement.style.overflow;

  const overlay = el("div", "lightbox");
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Enlarged picture or video");

  const close = el("button", "btn alt sm lb-close", "Close \u2715");
  close.type = "button";
  close.setAttribute("aria-label", "Close enlarged view");

  const body = el("div", "lb-body");
  const stage = el("div", "lb-stage");
  const cap = el("p", "lb-caption");
  const nav = el("div", "lb-nav");
  const prev = el("button", "btn alt sm arrow", "\u2190");
  const next = el("button", "btn alt sm arrow", "\u2192");
  const count = el("span", "lb-count");
  prev.type = "button"; next.type = "button";
  prev.setAttribute("aria-label", "Previous");
  next.setAttribute("aria-label", "Next");
  if (media.length > 1) { nav.appendChild(prev); nav.appendChild(count); nav.appendChild(next); }

  body.appendChild(stage); body.appendChild(cap); body.appendChild(nav);
  overlay.appendChild(close); overlay.appendChild(body);

  function pauseVideos() {
    stage.querySelectorAll("video").forEach(function (v) { v.pause(); });
  }

  function show() {
    pauseVideos();
    stage.textContent = "";
    const m = media[index];
    if (m.type === "video") {
      const v = document.createElement("video");
      v.controls = true; v.src = m.src;
      v.setAttribute("playsinline", "");
      v.setAttribute("aria-label", plain(m.alt || m.caption) || "Project video");
      if (m.poster) v.poster = m.poster;
      stage.appendChild(v);
    } else {
      const img = document.createElement("img");
      img.src = m.src; img.alt = m.alt || "";
      stage.appendChild(img);
    }
    cap.innerHTML = m.caption || "";
    cap.hidden = !m.caption;
    count.textContent = (index + 1) + " / " + media.length;
  }

  function go(d) { index = (index + d + media.length) % media.length; show(); }

  function closeBox() {
    document.removeEventListener("keydown", onKey);
    pauseVideos();
    overlay.remove();
    document.documentElement.style.overflow = prevOverflow;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) {
    if (e.key === "Escape") { closeBox(); return; }
    const onVideo = e.target && e.target.tagName === "VIDEO";    // let the video use the arrow keys to seek
    if (e.key === "ArrowLeft" && media.length > 1 && !onVideo) { go(-1); return; }
    if (e.key === "ArrowRight" && media.length > 1 && !onVideo) { go(1); return; }
    if (e.key === "Tab") {                                       // keep keyboard focus inside the viewer
      const f = overlay.querySelectorAll("button, video");
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  close.addEventListener("click", closeBox);
  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });
  overlay.addEventListener("click", function (e) {
    if (!e.target.closest(".lb-stage, .lb-caption, .lb-nav, .lb-close")) closeBox();
  });
  document.addEventListener("keydown", onKey);
  document.documentElement.style.overflow = "hidden";
  document.body.appendChild(overlay);
  show();
  close.focus();
}

// One picture or video with its caption. onOpen = what happens when it is clicked (opens the enlarged view).
function buildShot(m, isClone, inGrid, onOpen) {
  const fig = el("figure", "shot" + (inGrid && m.type === "video" ? " wide" : ""));
  const frame = el("div", "frame");
  if (m.type === "video") {
    const v = document.createElement("video");
    v.controls = true; v.preload = "metadata"; v.src = m.src;
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-label", plain(m.alt || m.caption) || "Project video");
    if (m.poster) v.poster = m.poster;
    if (isClone) v.tabIndex = -1;
    frame.appendChild(v);
    if (onOpen) {                                   // clicking a video plays it, so it gets its own Enlarge button
      const z = el("button", "btn alt sm zoom-btn", "Enlarge");
      z.type = "button";
      z.setAttribute("aria-label", "Enlarge video");
      if (isClone) z.tabIndex = -1;
      z.addEventListener("click", onOpen);
      frame.appendChild(z);
    }
  } else {
    const img = document.createElement("img");
    img.src = m.src; img.alt = isClone ? "" : (m.alt || ""); img.loading = inGrid ? "lazy" : "eager";
    img.onerror = function () { img.remove(); };
    if (onOpen) {                                   // the whole picture is a button
      const z = el("button", "zoom");
      z.type = "button";
      z.setAttribute("aria-label", "Enlarge picture" + (m.caption ? ": " + plain(m.caption) : ""));
      if (isClone) z.tabIndex = -1;
      z.addEventListener("click", onOpen);
      z.appendChild(img);
      frame.appendChild(z);
    } else {
      frame.appendChild(img);
    }
  }
  fig.appendChild(frame);
  if (m.caption) fig.appendChild(el("figcaption", "", m.caption));
  if (isClone) fig.setAttribute("aria-hidden", "true");
  return fig;
}

// Simple two-column grid (used when a project has only 1 or 2 pictures)
function mediaGrid(media) {
  const gallery = el("div", "gallery");
  media.forEach(function (m, i) {
    gallery.appendChild(buildShot(m, false, true, function () { openLightbox(media, i); }));
  });
  return gallery;
}

// Auto-scrolling belt of pictures and videos with back / forward arrows
function mediaBelt(media) {
  const wrap = el("div", "media-belt");
  const belt = el("div", "marquee");
  belt.setAttribute("role", "region");
  belt.setAttribute("aria-label", "Pictures and videos, scrolling automatically until you use the arrows");
  const track = el("div", "track");
  belt.appendChild(track);

  const controls = el("div", "belt-controls");
  const prev = el("button", "btn alt sm arrow", "\u2190");
  const next = el("button", "btn alt sm arrow", "\u2192");
  prev.type = "button"; next.type = "button";
  prev.setAttribute("aria-label", "Previous pictures");
  next.setAttribute("aria-label", "Next pictures");
  controls.appendChild(prev); controls.appendChild(next);
  wrap.appendChild(belt); wrap.appendChild(controls);

  function add(i, isClone) {
    track.appendChild(buildShot(media[i], isClone, false, function () { openLightbox(media, i); }));
  }

  const order = media.map(function (m, i) { return i; });
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seconds = 0;
  if (reduce) {
    belt.classList.add("manual");
    order.forEach(function (i) { add(i, false); });
  } else {
    let half = [];
    while (half.length < 6) half = half.concat(order);
    half.forEach(function (i) { add(i, false); });
    half.forEach(function (i) { add(i, true); });
    seconds = half.length * 6;
    track.style.animationDuration = seconds + "s";
  }
  setupBelt(belt, track, prev, next, seconds, reduce);
  return wrap;
}

function detailSection(box, title, node) {
  const s = el("section", "detail");
  s.appendChild(el("h2", "", title));
  s.appendChild(node);
  box.appendChild(s);
}

// Fills #project-detail with one project's page
function renderProject(id) {
  const box = document.getElementById("project-detail");
  if (!box) return;
  box.textContent = "";
  const i = PROJECTS.findIndex(function (p, idx) { return projectKey(p, idx) === id; });
  const head = el("div", "page-title");
  if (i < 0) {
    head.appendChild(el("h1", "", "Project not found"));
    head.appendChild(el("p", "meta", "Use the button above to go back to all projects."));
    box.appendChild(head);
    return;
  }
  const p = PROJECTS[i];
  const brand = document.querySelector(".brand");
  document.title = p.title.replace(/<[^>]*>/g, "") + " | " + (brand ? brand.textContent : "Portfolio");

  head.appendChild(el("h1", "", p.title));
  if (p.meta) head.appendChild(el("p", "meta", p.meta));
  if (p.statement) head.appendChild(el("p", "statement", p.statement));
  box.appendChild(head);

  const paras = [].concat(p.description || []);
  if (paras.length) {
    const wrap = el("div", "prose");
    paras.forEach(function (t) { wrap.appendChild(el("p", "", t)); });
    detailSection(box, "About this project", wrap);
  }

  if (p.skills && p.skills.length) {
    const ul = el("ul", "chips");
    p.skills.forEach(function (t) { ul.appendChild(el("li", "", t)); });
    detailSection(box, "Skills used", ul);
  }

  if (p.media && p.media.length) {
    // 3 or more items scroll like the home page belt; 1 or 2 are shown in a simple grid
    detailSection(box, "Media", p.media.length >= 3 ? mediaBelt(p.media) : mediaGrid(p.media));
  }
}

function initProjects() {
  if (!PROJECTS.length) return;

  // Projects page: full grid
  const grid = document.getElementById("project-grid");
  if (grid) PROJECTS.forEach(function (p, i) { grid.appendChild(buildCard(p, i, false)); });

  // Home page: auto-scrolling conveyor belt with back / forward arrows
  const track = document.getElementById("track");
  if (!track) return;
  const belt = document.getElementById("marquee");
  const prev = document.getElementById("belt-prev");
  const next = document.getElementById("belt-next");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const order = PROJECTS.map(function (p, i) { return i; });
  let seconds = 0;
  if (reduce) {                       // no auto-motion: scroll by hand or with the arrows
    belt.classList.add("manual");
    order.forEach(function (i) { track.appendChild(buildCard(PROJECTS[i], i, false)); });
  } else {
    let half = [];
    while (half.length < 8) half = half.concat(order);      // make sure the belt is long enough
    half.forEach(function (i) { track.appendChild(buildCard(PROJECTS[i], i, false)); });
    half.forEach(function (i) { track.appendChild(buildCard(PROJECTS[i], i, true)); });   // second copy for a seamless loop
    seconds = half.length * 6;
    track.style.animationDuration = seconds + "s";
  }
  if (prev && next) setupBelt(belt, track, prev, next, seconds, reduce);
}
