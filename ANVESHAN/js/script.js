/* ============================================================
   Anveshan — Core Interactive Script
   Enhanced 3D Card Hover & Glare, Tracks, Resources, Streak & FAQ
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initGlobalNav();
  initHeroTilt();
  initTracksPreview();
  initResourcesPreview();
  initStreak();
  initAccordion();
  initGlobalTiltCards();
});

/* ---------------- GLOBAL NAV ---------------- */
function initGlobalNav() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 16);
    });
  }

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }
}

/* ---------------- ADVANCED 3D TILT & SPECULAR GLARE ---------------- */
function attachAdvancedTilt(el, maxTilt = 10) {
  // Ensure shine layer exists
  if (!el.querySelector(".shine-layer")) {
    const shine = document.createElement("div");
    shine.className = "shine-layer";
    el.appendChild(shine);
  }

  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const relX = x / rect.width; // 0 .. 1
    const relY = y / rect.height;

    const rotX = (relY - 0.5) * -maxTilt * 2;
    const rotY = (relX - 0.5) * maxTilt * 2;

    el.style.setProperty("--mouse-x", `${(relX * 100).toFixed(1)}%`);
    el.style.setProperty("--mouse-y", `${(relY * 100).toFixed(1)}%`);
    el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
}

function initGlobalTiltCards() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    attachAdvancedTilt(card, 8);
  });
}

/* ---------------- HERO 3D STAGE TILT ---------------- */
function initHeroTilt() {
  const stage = document.getElementById("heroStage");
  if (!stage) return;

  const cards = stage.querySelectorAll(".card-3d");

  stage.addEventListener("mousemove", (e) => {
    const rect = stage.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    cards.forEach((card) => {
      const depth = parseFloat(getComputedStyle(card).getPropertyValue("--depth")) || 0;
      const rotateY = relX * 22;
      const rotateX = relY * -22;
      const translateZ = depth + 20;

      card.style.transform = `translateZ(${translateZ}px) rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg)`;
    });
  });

  stage.addEventListener("mouseleave", () => {
    cards.forEach((card) => {
      const depth = parseFloat(getComputedStyle(card).getPropertyValue("--depth")) || 0;
      card.style.transform = `translateZ(${depth}px) rotateX(0deg) rotateY(0deg)`;
    });
  });
}

/* ---------------- SUBJECT TRACKS DATA & PREVIEW ---------------- */
const SUBJECTS = [
  { id: "dsa", code: "CS301", name: "Data Structures & Algorithms", sem: "Semester 3 & 4", units: 5, desc: "Arrays, trees, graphs, dynamic programming — the technical interview core." },
  { id: "os", code: "CS402", name: "Operating Systems", sem: "Semester 4", units: 5, desc: "Process scheduling, deadlocks, virtual memory, paging & multithreading." },
  { id: "dbms", code: "CS403", name: "Database Management Systems", sem: "Semester 4", units: 5, desc: "ER modeling, 1NF-BCNF normalization, indexing, transactions and ACID properties." },
  { id: "cn", code: "CS501", name: "Computer Networks", sem: "Semester 5", units: 5, desc: "OSI & TCP/IP stack, subnetting, routing algorithms, socket protocols and DNS." },
  { id: "maths", code: "MA201", name: "Engineering Mathematics", sem: "Semester 1 & 2", units: 5, desc: "Linear algebra, multivariable calculus, Fourier series, and probability theory." },
  { id: "ml", code: "AI502", name: "Machine Learning Basics", sem: "Semester 5 & 6", units: 5, desc: "Supervised/unsupervised learning, neural networks, gradient descent, loss functions." },
];

function initTracksPreview() {
  const grid = document.getElementById("trackGrid");
  if (!grid) return;

  const saved = JSON.parse(localStorage.getItem("anveshan_progress") || "{}");

  SUBJECTS.forEach((subject) => {
    const pct = saved[subject.id] ?? 25;

    const card = document.createElement("div");
    card.className = "track-card tilt-card";
    card.innerHTML = `
      <div class="track-top">
        <div class="track-badge-row">
          <span class="track-code-badge">${subject.code}</span>
          <span class="track-sem-badge">${subject.sem}</span>
        </div>
        <h3 class="track-name">${subject.name}</h3>
        <p class="track-desc">${subject.desc}</p>
      </div>

      <div class="track-bottom">
        <div class="track-progress-wrap">
          <div class="track-progress-header">
            <span>Syllabus Completed</span>
            <span class="track-pct" data-pct-label>${pct}%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${pct}%;"></div>
          </div>
          <input type="range" class="track-slider" min="0" max="100" value="${pct}" aria-label="${subject.name} progress slider" />
        </div>

        <div class="track-footer-action">
          <span class="track-units-count">5 Modules Available</span>
          <a href="tracks.html#${subject.id}" class="btn btn-sm btn-ghost">Open Syllabus →</a>
        </div>
      </div>
    `;

    attachAdvancedTilt(card, 8);

    const slider = card.querySelector(".track-slider");
    const label = card.querySelector("[data-pct-label]");
    const fill = card.querySelector(".progress-bar-fill");

    slider.addEventListener("input", () => {
      const val = slider.value;
      label.textContent = `${val}%`;
      fill.style.width = `${val}%`;

      const current = JSON.parse(localStorage.getItem("anveshan_progress") || "{}");
      current[subject.id] = Number(val);
      localStorage.setItem("anveshan_progress", JSON.stringify(current));
    });

    grid.appendChild(card);
  });
}

/* ---------------- RESOURCE VAULT DATA & PREVIEW ---------------- */
const RESOURCES = [
  { id: "res_abdulbari_dsa", title: "Abdul Bari — DSA Playlist", sub: "Free masterclass on algorithms, step-by-step visual proofs", kind: "video", subject: "DSA", url: "https://www.youtube.com/results?search_query=abdul+bari+data+structures" },
  { id: "res_silberschatz_os", title: "Silberschatz OS Concepts Notes", sub: "Chapter-wise summarized core notes for university exams", kind: "article", subject: "OS", url: "https://www.geeksforgeeks.org/operating-systems/" },
  { id: "res_leetcode150", title: "LeetCode — Top Interview 150", sub: "Must-solve coding study plan for software engineering placements", kind: "practice", subject: "DSA", url: "https://leetcode.com/studyplan/top-interview-150/" },
  { id: "res_sql_joins", title: "SQL Joins & Normalization Sheet", sub: "All join diagrams and 1NF to BCNF rules on a single clean sheet", kind: "cheatsheet", subject: "DBMS", url: "https://www.geeksforgeeks.org/sql-join-set-1-inner-left-right-and-full-joins/" },
  { id: "res_kurose_cn", title: "Computer Networks — Kurose Lectures", sub: "Top-down approach to layered networking protocols and internet architecture", kind: "video", subject: "CN", url: "https://www.youtube.com/results?search_query=computer+networks+kurose+lectures" },
  { id: "res_gate_dbms", title: "GATE Overflow DBMS Question Bank", sub: "Over 200 previous year standard problems with solved answers", kind: "practice", subject: "DBMS", url: "https://gateoverflow.in/" },
  { id: "res_bigo_cheatsheet", title: "Big-O Time & Space Reference", sub: "Complexity charts for searching, sorting, and data structure operations", kind: "cheatsheet", subject: "DSA", url: "https://www.bigocheatsheet.com/" },
  { id: "res_3b1b_linalg", title: "3Blue1Brown — Essence of Linear Algebra", sub: "Visual intuition for matrices, determinants, and eigenvectors", kind: "video", subject: "Maths", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" },
  { id: "res_andrewng_ml", title: "Andrew Ng — Machine Learning Specialization", sub: "Foundational concepts taught by the pioneer of modern AI education", kind: "video", subject: "ML", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
];

function initResourcesPreview() {
  const grid = document.getElementById("resourceGrid");
  const tabs = document.getElementById("resourceTabs");
  if (!grid) return;

  function render(items) {
    grid.innerHTML = "";
    items.forEach((r) => {
      const isSaved = window.AnveshanAuth ? window.AnveshanAuth.isBookmarked(r.id) : false;

      const card = document.createElement("div");
      card.className = "resource-card tilt-card";
      card.dataset.kind = r.kind;
      card.innerHTML = `
        <div>
          <div class="res-header-row">
            <span class="resource-kind-badge kind-${r.kind}">${labelForKind(r.kind)}</span>
            <button class="bookmark-btn ${isSaved ? "saved" : ""}" data-id="${r.id}" aria-label="Bookmark resource" title="${isSaved ? "Remove bookmark" : "Save to library"}">
              ${isSaved ? "★" : "☆"}
            </button>
          </div>
          <h4 class="resource-title">${r.title}</h4>
          <p class="resource-sub">${r.sub}</p>
        </div>

        <div class="resource-card-footer">
          <span class="res-subject-tag">${r.subject}</span>
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="res-open-link">
            Launch Resource ↗
          </a>
        </div>
      `;

      attachAdvancedTilt(card, 8);

      const bookmarkBtn = card.querySelector(".bookmark-btn");
      bookmarkBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.AnveshanAuth) {
          const nowSaved = window.AnveshanAuth.toggleBookmark(r);
          bookmarkBtn.classList.toggle("saved", nowSaved);
          bookmarkBtn.innerHTML = nowSaved ? "★" : "☆";
          bookmarkBtn.title = nowSaved ? "Remove bookmark" : "Save to library";
        }
      });

      grid.appendChild(card);
    });
  }

  render(RESOURCES);

  if (tabs) {
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab, .tab");
      if (!btn) return;

      tabs.querySelectorAll(".filter-tab, .tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      if (filter === "all") {
        render(RESOURCES);
      } else {
        render(RESOURCES.filter((r) => r.kind === filter));
      }
    });
  }
}

function labelForKind(kind) {
  const map = {
    video: "Video Lecture",
    article: "Reading & Notes",
    practice: "Practice Set",
    cheatsheet: "Cheat Sheet",
    book: "Book / Reference",
  };
  return map[kind] || kind;
}

/* ---------------- DAILY STUDY STREAK ---------------- */
function initStreak() {
  const ring = document.getElementById("streakRing");
  const countEl = document.getElementById("streakCount");
  const btn = document.getElementById("streakBtn");
  const note = document.getElementById("streakNote");
  if (!ring || !countEl || !btn) return;

  const data = JSON.parse(localStorage.getItem("anveshan_streak") || '{"count":3,"last":null}');

  function render() {
    countEl.textContent = data.count;
    const pct = Math.min(data.count, 30) / 30 * 100;
    ring.style.setProperty("--pct", pct.toFixed(0));
  }
  render();

  btn.addEventListener("click", () => {
    const today = new Date().toDateString();
    if (data.last === today) {
      if (note) note.textContent = "You already logged your study session today. Keep it up!";
      if (window.AnveshanAuth) {
        window.AnveshanAuth.showToast("Streak already logged for today. Great job!", "info");
      }
      return;
    }

    const yesterday = new Date(Date.now() - 86400000).toDateString();
    data.count = data.last === yesterday ? data.count + 1 : 1;
    data.last = today;
    localStorage.setItem("anveshan_streak", JSON.stringify(data));

    if (note) note.textContent = `Streak logged! You're on a ${data.count}-day roll. 🔥`;
    if (window.AnveshanAuth) {
      window.AnveshanAuth.showToast(`🔥 Streak updated! Day ${data.count} logged.`, "success");
    }
    render();
  });
}

/* ---------------- DOUBT CORNER ACCORDION ---------------- */
const DOUBTS = [
  {
    q: "I keep starting subjects and stopping after unit 2. How do I break this cycle?",
    a: "Most engineering students don't lack discipline — they lack visible milestones. In Anveshan's Subject Tracks, break each subject into bite-sized units. Dragging a progress slider from 40% to 60% after completing a topic triggers tangible momentum that keeps you hooked.",
  },
  {
    q: "Should I watch 50-hour lecture playlists, or just jump to practice problems?",
    a: "For coding-heavy tracks like DSA, practice is king. Watch just enough theory to understand the algorithm's invariant, then solve 5 problems. For systems subjects (OS, DBMS, CN), use the 1:1 rule: 1 lecture followed by writing a one-page summary in your own words before moving ahead.",
  },
  {
    q: "How do I choose between different online resources for the same topic?",
    a: "Apply the 7-minute test. Spend 7 minutes on a resource: if you cannot explain the main point out loud to an imaginary peer, move to the next curated resource in our Resource Vault instead of fighting poor explanations.",
  },
  {
    q: "Is the daily study streak useful, or just a gamification gimmick?",
    a: "It works only if your definition of 'studied' remains honest. One genuine 45-minute focus block counts. Browsing LinkedIn or skim-scrolling notes does not. Respect the streak ring, and it will keep you accountable.",
  },
  {
    q: "Can I use Anveshan for both university semester exams and placement/GATE prep?",
    a: "Yes! The core syllabus covers standard AICTE/university curricula while matching GATE and top product company placement requirements for DSA, Operating Systems, DBMS, and Networks.",
  },
];

function initAccordion() {
  const wrap = document.getElementById("accordion");
  if (!wrap) return;

  wrap.innerHTML = "";
  DOUBTS.forEach((d, i) => {
    const item = document.createElement("div");
    item.className = "acc-item";
    item.innerHTML = `
      <button class="acc-trigger" aria-expanded="false" aria-controls="acc-panel-${i}">
        <span>${d.q}</span>
        <span class="acc-icon">+</span>
      </button>
      <div class="acc-panel" id="acc-panel-${i}">
        <div class="acc-panel-inner">${d.a}</div>
      </div>
    `;
    wrap.appendChild(item);
  });

  wrap.addEventListener("click", (e) => {
    const trigger = e.target.closest(".acc-trigger");
    if (!trigger) return;

    const item = trigger.closest(".acc-item");
    const panel = item.querySelector(".acc-panel");
    const isOpen = item.classList.contains("open");

    // Close all
    wrap.querySelectorAll(".acc-item").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
      el.querySelector(".acc-panel").style.maxHeight = null;
    });

    // Open target
    if (!isOpen) {
      item.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

// Global exports for other pages
window.SUBJECTS = SUBJECTS;
window.RESOURCES = RESOURCES;
window.attachAdvancedTilt = attachAdvancedTilt;
