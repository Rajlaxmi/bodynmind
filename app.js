(function () {
  const core15 = window.EXERCISES_DATA || [];
  const activities100 = window.ACTIVITIES_100 || [];
  const presets = window.WEEKLY_PRESETS || {};

  // State
  let corePillarFilter = "all";
  let coreAdaptFilter = "all";
  let coreQuery = "";

  let dirCategory = "All";
  let dirAdapt = "all";
  let dirIntensity = "all";
  let dirQuery = "";

  let selectedMix = new Set(presets.balanced ? presets.balanced.ids : []);
  let activePreset = "balanced";

  // Elements
  const navTabs = document.querySelectorAll(".nav-tab");
  const panels = {
    pillars: document.getElementById("panel-pillars"),
    directory: document.getElementById("panel-directory"),
    balance: document.getElementById("panel-balance")
  };
  const brandHome = document.getElementById("brandHome");
  const changingWord = document.getElementById("changingWord");

  // Core 15 Elements
  const pillarFilterRow = document.getElementById("pillarFilterRow");
  const coreAdaptRow = document.getElementById("coreAdaptRow");
  const pillarSearch = document.getElementById("pillarSearch");
  const quickJumpSelect = document.getElementById("quickJumpSelect");
  const coreCountLabel = document.getElementById("coreCountLabel");
  const coreResetBtn = document.getElementById("coreResetBtn");
  const pillarsDossierList = document.getElementById("pillarsDossierList");
  const matrixSort = document.getElementById("matrixSort");
  const matrixBody = document.getElementById("matrixBody");

  // 100 Directory Elements
  const dirSearch = document.getElementById("dirSearch");
  const dirAdaptPills = document.getElementById("dirAdaptPills");
  const dirIntensityPills = document.getElementById("dirIntensityPills");
  const dirCategoryRow = document.getElementById("dirCategoryRow");
  const dirCountLabel = document.getElementById("dirCountLabel");
  const dirResetBtn = document.getElementById("dirResetBtn");
  const dirList = document.getElementById("dirList");
  const random100Btn = document.getElementById("random100Btn");

  // Balance Elements
  const mixCountBadge = document.getElementById("mixCountBadge");
  const presetRow = document.getElementById("presetRow");
  const balancePicker = document.getElementById("balancePicker");
  const radarSvg = document.getElementById("radarSvg");
  const coverageBars = document.getElementById("coverageBars");
  const coachNote = document.getElementById("coachNote");

  // Drawer Elements
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerKicker = document.getElementById("drawerKicker");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerBody = document.getElementById("drawerBody");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");

  // Video Modal Elements
  const videoModal = document.getElementById("videoModal");
  const videoModalTitle = document.getElementById("videoModalTitle");
  const videoModalChannel = document.getElementById("videoModalChannel");
  const videoModalExternal = document.getElementById("videoModalExternal");
  const videoIframe = document.getElementById("videoIframe");
  const closeVideoBtn = document.getElementById("closeVideoBtn");

  // Alma-style cycling word in Hero
  const words = ["Movement.", "Stillness.", "Stamina.", "Strength.", "Plasticity.", "Play."];
  let wordIdx = 0;
  setInterval(() => {
    if (!changingWord) return;
    changingWord.classList.add("fade-out");
    setTimeout(() => {
      wordIdx = (wordIdx + 1) % words.length;
      changingWord.textContent = words[wordIdx];
      changingWord.classList.remove("fade-out");
    }, 340);
  }, 3200);

  // Tab Switching
  function switchTab(tabKey, scrollToMain = false) {
    navTabs.forEach((btn) => {
      const isAct = btn.dataset.tab === tabKey;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    Object.entries(panels).forEach(([k, el]) => {
      el.hidden = k !== tabKey;
      el.classList.toggle("active", k === tabKey);
    });
    if (scrollToMain) {
      document.querySelector(".alma-main").scrollIntoView({ behavior: "smooth" });
    }
  }

  navTabs.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab, true));
  });

  document.querySelectorAll("[data-goto-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.gotoTab, true));
  });

  brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("pillars", false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const categoryVideoFallback = {
    "Mind, Breath & Yoga": ["yoga", "meditation", "suryanamaskar"],
    "Endurance & Outdoor": ["outdoor_zone2", "hiit"],
    "Strength & Hybrid": ["strength", "hiit", "athletic_explosive"],
    "Climbing & Gymnastics": ["gymnastics_skill", "mobility"],
    "Court, Racquet & Team": ["badminton", "pickleball"],
    "Water & Ocean": ["swimming", "outdoor_zone2"],
    "Combat & Dance": ["combat_sports", "dancing"],
    "Mobility & Recovery": ["mobility", "stretching"]
  };

  const pad2 = (n) => String(n).padStart(2, "0");
  const pad3 = (n) => String(n).padStart(3, "0");

  // Quick Jump Dropdown
  function renderQuickJump() {
    quickJumpSelect.innerHTML =
      `<option value="">Jump to practice...</option>` +
      core15
        .map((ex, i) => `<option value="${ex.id}">${pad2(i + 1)} — ${ex.name}</option>`)
        .join("");

    quickJumpSelect.addEventListener("change", () => {
      const id = quickJumpSelect.value;
      if (!id) return;
      if (corePillarFilter !== "all" || coreAdaptFilter !== "all" || coreQuery !== "") {
        corePillarFilter = "all";
        coreAdaptFilter = "all";
        coreQuery = "";
        pillarSearch.value = "";
        syncCoreFilterUI();
        renderCore15();
      }
      const el = document.getElementById(`dossier-${id}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      quickJumpSelect.value = "";
    });
  }

  const coreAdaptThresholds = {
    cardio: 70,
    agility: 70,
    strength: 60,
    mobility: 70,
    calm: 75
  };

  // ==================== TAB 1: CORE 15 EDITORIAL SPREADS WITH PHOTOS ====================
  function renderCore15() {
    const q = coreQuery.trim().toLowerCase();
    const filtered = core15.filter((ex) => {
      if (corePillarFilter !== "all" && ex.pillar !== corePillarFilter) return false;
      if (coreAdaptFilter !== "all") {
        const minScore = coreAdaptThresholds[coreAdaptFilter] || 70;
        if ((ex.stats[coreAdaptFilter] || 0) < minScore) return false;
      }
      if (q) {
        const hay = [
          ex.name,
          ex.subtitle,
          ex.summary,
          ex.whatItIs,
          ...ex.bodyBenefits.map((b) => `${b.title} ${b.detail}`),
          ...ex.mindBenefits.map((m) => `${m.title} ${m.detail}`)
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (coreAdaptFilter !== "all") {
      filtered.sort((a, b) => (b.stats[coreAdaptFilter] || 0) - (a.stats[coreAdaptFilter] || 0));
    }

    const isFiltered = corePillarFilter !== "all" || coreAdaptFilter !== "all" || q !== "";
    coreCountLabel.textContent =
      filtered.length === core15.length && coreAdaptFilter === "all"
        ? `Showing all ${core15.length} practices`
        : `Showing ${filtered.length} of ${core15.length} practices${coreAdaptFilter !== "all" ? " (ranked highest first)" : ""}`;
    coreResetBtn.classList.toggle("hidden", !isFiltered);

    if (filtered.length === 0) {
      pillarsDossierList.innerHTML = `<div class="modality-card"><p>No matching practices found. Try clearing a filter.</p></div>`;
      return;
    }

    pillarsDossierList.innerHTML = filtered
      .map((ex) => {
        const origIdx = core15.findIndex((c) => c.id === ex.id) + 1;
        const inMix = selectedMix.has(ex.id);
        const statList = [
          { key: "strength", label: "Strength", val: ex.stats.strength },
          { key: "cardio", label: "VO2 / Heart", val: ex.stats.cardio },
          { key: "mobility", label: "Mobility", val: ex.stats.mobility },
          { key: "agility", label: "Agility", val: ex.stats.agility },
          { key: "calm", label: "Mind / HRV", val: ex.stats.calm }
        ];

        return `
          <article id="dossier-${ex.id}" class="modality-card">
            <div class="modality-hero">
              <figure class="modality-photo-frame" style="margin:0;">
                <img
                  src="images/${ex.id}.jpg"
                  alt="${ex.name} — ${ex.subtitle}"
                  loading="lazy"
                />
              </figure>

              <div class="modality-intro">
                <div class="modality-intro-top">
                  <span class="modality-index"><em>${pad2(origIdx)}</em> ${ex.pillarLabel}</span>
                  <button
                    class="week-btn ${inMix ? "in-week" : ""}"
                    type="button"
                    data-toggle-mix="${ex.id}"
                  >
                    ${inMix ? "In Weekly Mix ✓" : "+ Add to Week"}
                  </button>
                </div>

                <h3 class="modality-title">${ex.name}</h3>
                <p class="modality-sub">${ex.subtitle}</p>

                <div class="spec-chips">
                  <span class="spec-chip">Intensity: ${ex.intensity}</span>
                  <span class="spec-chip">Duration: ${ex.duration}</span>
                  <span class="spec-chip">Cadence: ${ex.frequency}</span>
                </div>

                <p class="modality-what">${ex.whatItIs}</p>

                <div class="stats-strip" aria-label="Adaptation profile">
                  ${statList
                    .map(
                      (s) => `
                    <div class="stat-box ${coreAdaptFilter === s.key ? "stat-highlighted" : ""}">
                      <div class="stat-box-head">
                        <span>${s.label}</span>
                        <span>${s.val}</span>
                      </div>
                      <div class="stat-track">
                        <div class="stat-fill" style="width:${s.val}%"></div>
                      </div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>

            <div class="science-panels">
              <div class="science-panel">
                <h4>
                  <span>How It Impacts the Body</span>
                  <em>Physiology</em>
                </h4>
                <ul class="science-items">
                  ${ex.bodyBenefits
                    .map(
                      (b) => `
                    <li>
                      <strong>${b.title}</strong>
                      ${b.detail}
                    </li>
                  `
                    )
                    .join("")}
                </ul>
              </div>

              <div class="science-panel">
                <h4>
                  <span>How It Impacts the Mind</span>
                  <em>Neurobiology</em>
                </h4>
                <ul class="science-items">
                  ${ex.mindBenefits
                    .map(
                      (m) => `
                    <li>
                      <strong>${m.title}</strong>
                      ${m.detail}
                    </li>
                  `
                    )
                    .join("")}
                </ul>
              </div>
            </div>

            <div class="modality-bottom">
              <div class="begin-box">
                <h5>How to Start</h5>
                <p>${ex.gettingStarted}</p>
              </div>

              <div class="videos-pair">
                ${ex.videos
                  .map(
                    (v) => `
                  <button
                    class="v-card"
                    type="button"
                    data-vid="${v.id}"
                    data-vtitle="${v.title.replace(/"/g, "&quot;")}"
                    data-vchan="${v.channel.replace(/"/g, "&quot;")}"
                  >
                    <div class="v-thumb">
                      <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title.replace(/"/g, "&quot;")}" loading="lazy" />
                      <span class="v-tag">${v.tag}</span>
                      <span class="v-play">▶ Watch</span>
                    </div>
                    <div class="v-info">
                      <div class="v-title">${v.title}</div>
                      <div class="v-chan">${v.channel}</div>
                    </div>
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    pillarsDossierList.querySelectorAll("[data-toggle-mix]").forEach((btn) => {
      btn.addEventListener("click", () => toggleMix(btn.dataset.toggleMix));
    });

    pillarsDossierList.querySelectorAll("[data-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openVideo(btn.dataset.vid, btn.dataset.vtitle, btn.dataset.vchan);
      });
    });
  }

  function syncCoreFilterUI() {
    pillarFilterRow.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.pillar === corePillarFilter);
    });
    coreAdaptRow.querySelectorAll(".filter-pill").forEach((a) => {
      a.classList.toggle("active", a.dataset.adapt === coreAdaptFilter);
    });
  }

  pillarFilterRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    corePillarFilter = btn.dataset.pillar;
    syncCoreFilterUI();
    renderCore15();
  });

  coreAdaptRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    coreAdaptFilter = btn.dataset.adapt;
    syncCoreFilterUI();
    renderCore15();
  });

  pillarSearch.addEventListener("input", (e) => {
    coreQuery = e.target.value;
    renderCore15();
  });

  coreResetBtn.addEventListener("click", () => {
    corePillarFilter = "all";
    coreAdaptFilter = "all";
    coreQuery = "";
    pillarSearch.value = "";
    syncCoreFilterUI();
    renderCore15();
  });

  // ==================== SORTABLE ADAPTATION MATRIX ====================
  function renderMatrix() {
    const sortKey = matrixSort.value;
    const rows = [...core15];
    if (sortKey !== "default") {
      rows.sort((a, b) => b.stats[sortKey] - a.stats[sortKey]);
    }

    const mechSummary = {
      meditation: "DMN quieting, vagal HRV & lower cortisol",
      suryanamaskar: "12-posture spinal wave & breath entrainment",
      yoga: "Cortical GABA (+27%), fascial hydration & poise",
      stretching: "Muscle-spindle reset & evening down-regulation",
      mobility: "Synovial cartilage pump & end-range joint armor",
      strength: "mTOR hypertrophy, bone density & myokines",
      gymnastics_skill: "Relative strength & cerebellar neuroplasticity",
      outdoor_zone2: "Zone 2 mitochondria & amygdala optic-flow calm",
      hiit: "Peak VO2 max ceiling & hippocampal BDNF surge",
      athletic_explosive: "Type II fast-twitch & tendon stretch-shortening",
      combat_sports: "Rotational torque, anaerobic rounds & catharsis",
      dancing: "Multi-planar cardio & long-term cognitive reserve",
      badminton: "360° court HIIT lunges & millisecond anticipation",
      pickleball: "Rapid kitchen-line reflexes & social longevity",
      swimming: "Zero-impact drag, hypoxic pranayama & Blue Mind"
    };

    const bar = (val) => `
      <span class="m-bar-cell">
        <span class="m-bar"><span class="m-bar-fill" style="width:${val}%"></span></span>
        <span>${val}</span>
      </span>
    `;

    matrixBody.innerHTML = rows
      .map(
        (ex) => `
        <tr data-jump-dossier="${ex.id}">
          <td><strong>${ex.name}</strong></td>
          <td>${ex.intensity}</td>
          <td>${bar(ex.stats.strength)}</td>
          <td>${bar(ex.stats.cardio)}</td>
          <td>${bar(ex.stats.mobility)}</td>
          <td>${bar(ex.stats.agility)}</td>
          <td>${bar(ex.stats.calm)}</td>
          <td><em>${mechSummary[ex.id] || ""}</em></td>
        </tr>
      `
      )
      .join("");

    matrixBody.querySelectorAll("[data-jump-dossier]").forEach((tr) => {
      tr.addEventListener("click", () => {
        const id = tr.dataset.jumpDossier;
        if (corePillarFilter !== "all" || coreAdaptFilter !== "all" || coreQuery !== "") {
          corePillarFilter = "all";
          coreAdaptFilter = "all";
          coreQuery = "";
          pillarSearch.value = "";
          syncCoreFilterUI();
          renderCore15();
        }
        const target = document.getElementById(`dossier-${id}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  matrixSort.addEventListener("change", renderMatrix);

  // ==================== TAB 2: 100 ACTIVITIES READABLE CARDS ====================
  const categories = ["All", ...Array.from(new Set(activities100.map((a) => a.category)))];

  function renderDirCategories() {
    dirCategoryRow.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "All"
            ? activities100.length
            : activities100.filter((a) => a.category === cat).length;
        return `
          <button class="filter-pill ${dirCategory === cat ? "active" : ""}" type="button" data-cat="${cat}">
            ${cat} (${count})
          </button>
        `;
      })
      .join("");

    dirCategoryRow.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dirCategory = btn.dataset.cat;
        renderDirCategories();
        renderDirectory();
      });
    });
  }

  const dirAdaptMatchers = {
    vo2: /\b(vo2|zone 2|aerobic|mitochondri|stroke volume|lactate|hiit|cardiac|glycoly)/i,
    agility: /\b(agility|reflex|split-step|lunge|sprint|cutting|plyometric|footwork|volley|visuomotor|360°|acceleration|deceleration)/i,
    strength: /\b(hypertrophy|mtor|bone|isometric|grip|relative strength|deadlift|squat|pulling|torque|posterior-chain|force|concentric)/i,
    mobility: /\b(mobility|fascia|synovial|capsule|spine|spinal|stretch|decompression|turnout|rotation|end-range|postur|ribcage)/i,
    calm: /\b(dmn|gaba|hrv|vagal|parasympathetic|cortisol|optic flow|blue mind|stillness|theta|equanimity|pranayama|meditat)/i,
    skill: /\b(cerebell|propriocept|vestibular|neuroprotect|dementia|cognitive reserve|flow state|puzzle|balance|visuospatial|motor)/i
  };

  function renderDirectory() {
    const q = dirQuery.trim().toLowerCase();
    const list = activities100.filter((item) => {
      if (dirCategory !== "All" && item.category !== dirCategory) return false;
      if (dirIntensity !== "all" && item.intensity !== dirIntensity) return false;
      if (dirAdapt !== "all") {
        const re = dirAdaptMatchers[dirAdapt];
        const blob = `${item.name} ${item.mechanismTag} ${item.body} ${item.mind}`;
        if (re && !re.test(blob)) return false;
      }
      if (q) {
        const hay = `${item.name} ${item.category} ${item.mechanismTag} ${item.body} ${item.mind} ${pad3(item.num)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const isFiltered = dirCategory !== "All" || dirAdapt !== "all" || dirIntensity !== "all" || q !== "";
    dirCountLabel.textContent = `Showing ${list.length} of ${activities100.length} practices`;
    dirResetBtn.classList.toggle("hidden", !isFiltered);

    if (list.length === 0) {
      dirList.innerHTML = `<div class="act-card"><p>No practices match your search.</p></div>`;
      return;
    }

    dirList.innerHTML = list
      .map(
        (item) => `
        <button class="act-card" type="button" data-num="${item.num}">
          <div>
            <div class="act-card-top">
              <span class="act-num-cat"><em>${pad3(item.num)}</em> ${item.category}</span>
              <div class="act-badges">
                <span class="act-badge">${item.intensity}</span>
                <span class="act-badge">${item.mechanismTag}</span>
              </div>
            </div>
            <h3 class="act-name">${item.name}</h3>

            <div class="act-science">
              <div class="act-row">
                <span class="act-label">Body</span>${item.body}
              </div>
              <div class="act-row">
                <span class="act-label">Mind</span>${item.mind}
              </div>
            </div>
          </div>

          <div class="act-footer">Watch Tutorials &amp; Guides →</div>
        </button>
      `
      )
      .join("");

    dirList.querySelectorAll("[data-num]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.num);
        const item = activities100.find((a) => a.num === num);
        if (item) open100Drawer(item);
      });
    });
  }

  dirSearch.addEventListener("input", (e) => {
    dirQuery = e.target.value;
    renderDirectory();
  });

  dirAdaptPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    dirAdapt = btn.dataset.dirAdapt;
    dirAdaptPills.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.dirAdapt === dirAdapt);
    });
    renderDirectory();
  });

  dirIntensityPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    dirIntensity = btn.dataset.int;
    dirIntensityPills.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.int === dirIntensity);
    });
    renderDirectory();
  });

  dirResetBtn.addEventListener("click", () => {
    dirCategory = "All";
    dirAdapt = "all";
    dirIntensity = "all";
    dirQuery = "";
    dirSearch.value = "";
    dirAdaptPills.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.dirAdapt === "all");
    });
    dirIntensityPills.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.int === "all");
    });
    renderDirCategories();
    renderDirectory();
  });

  random100Btn.addEventListener("click", () => {
    if (!activities100.length) return;
    const pick = activities100[Math.floor(Math.random() * activities100.length)];
    open100Drawer(pick);
  });

  // ==================== SLIDE-OVER DRAWER FOR 100 ACTIVITIES ====================
  function open100Drawer(item) {
    drawerKicker.textContent = `No. ${pad3(item.num)} of 100 · ${item.category}`;
    drawerTitle.textContent = item.name;

    const relatedIds = categoryVideoFallback[item.category] || ["mobility"];
    const relatedCore = core15.find((c) => c.id === relatedIds[0]);
    const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      item.name + " beginner technique tutorial"
    )}`;

    drawerBody.innerHTML = `
      <div class="spec-chips" style="margin-bottom: 0;">
        <span class="spec-chip">Intensity: ${item.intensity}</span>
        <span class="spec-chip">${item.mechanismTag}</span>
      </div>

      <div class="drawer-block">
        <h4>Physiological Impact (Body)</h4>
        <p>${item.body}</p>
      </div>

      <div class="drawer-block">
        <h4>Neurobiological Impact (Mind)</h4>
        <p>${item.mind}</p>
      </div>

      <div class="drawer-block">
        <h4>Dedicated Tutorials</h4>
        <a href="${ytSearchUrl}" target="_blank" rel="noopener noreferrer" class="alma-pill-btn">
          <span>Watch "${item.name}" Guides on YouTube</span>
          <span class="btn-arrow">↗</span>
        </a>
      </div>

      ${
        relatedCore
          ? `
        <div class="drawer-block">
          <h4>Related Foundation Videos (${relatedCore.name})</h4>
          <div class="drawer-videos">
            ${relatedCore.videos
              .map(
                (v) => `
              <button
                class="v-card"
                type="button"
                data-vid="${v.id}"
                data-vtitle="${v.title.replace(/"/g, "&quot;")}"
                data-vchan="${v.channel.replace(/"/g, "&quot;")}"
              >
                <div class="v-thumb">
                  <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title.replace(/"/g, "&quot;")}" loading="lazy" />
                  <span class="v-play">▶ Watch</span>
                </div>
                <div class="v-info">
                  <div class="v-title">${v.title}</div>
                  <div class="v-chan">${v.channel}</div>
                </div>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }
    `;

    drawerBody.querySelectorAll("[data-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openVideo(btn.dataset.vid, btn.dataset.vtitle, btn.dataset.vchan);
      });
    });

    drawerBackdrop.classList.remove("hidden");
    drawerBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawerBackdrop.classList.add("hidden");
    drawerBackdrop.setAttribute("aria-hidden", "true");
    if (videoModal.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  }

  closeDrawerBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", (e) => {
    if (e.target === drawerBackdrop) closeDrawer();
  });

  // ==================== VIDEO MODAL ====================
  function openVideo(id, title, channel) {
    videoModalTitle.textContent = title;
    videoModalChannel.textContent = channel;
    videoModalExternal.href = `https://www.youtube.com/watch?v=${id}`;
    videoIframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    videoModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeVideo() {
    videoIframe.src = "";
    videoModal.classList.add("hidden");
    if (drawerBackdrop.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  }

  closeVideoBtn.addEventListener("click", closeVideo);
  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) closeVideo();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!videoModal.classList.contains("hidden")) {
        closeVideo();
      } else if (!drawerBackdrop.classList.contains("hidden")) {
        closeDrawer();
      }
    }
  });

  // ==================== TAB 3: WEEKLY ALIGNMENT ====================
  function toggleMix(id) {
    activePreset = null;
    if (selectedMix.has(id)) {
      selectedMix.delete(id);
    } else {
      selectedMix.add(id);
    }
    renderCore15();
    renderBalance();
  }

  function renderBalance() {
    mixCountBadge.textContent = selectedMix.size;

    presetRow.innerHTML = Object.entries(presets)
      .map(
        ([k, p]) => `
        <button class="filter-pill ${activePreset === k ? "active" : ""}" type="button" data-preset="${k}">
          ${p.label}
        </button>
      `
      )
      .join("");

    presetRow.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePreset = btn.dataset.preset;
        selectedMix = new Set(presets[activePreset].ids);
        renderCore15();
        renderBalance();
      });
    });

    balancePicker.innerHTML = core15
      .map((ex) => {
        const sel = selectedMix.has(ex.id);
        return `
          <button class="bal-tile ${sel ? "selected" : ""}" type="button" data-pick="${ex.id}">
            <div>
              <span class="bal-tile-name">${ex.name}</span>
              <span class="bal-tile-sub">${ex.frequency}</span>
            </div>
            <span>${sel ? "✓" : "+"}</span>
          </button>
        `;
      })
      .join("");

    balancePicker.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => toggleMix(btn.dataset.pick));
    });

    const chosen = core15.filter((e) => selectedMix.has(e.id));
    const axes = [
      { key: "strength", label: "Strength" },
      { key: "cardio", label: "VO2 / Heart" },
      { key: "mobility", label: "Mobility" },
      { key: "agility", label: "Agility" },
      { key: "calm", label: "DMN / HRV" }
    ];

    const scores = {};
    axes.forEach(({ key }) => {
      if (!chosen.length) {
        scores[key] = 0;
        return;
      }
      const vals = chosen.map((c) => c.stats[key]).sort((a, b) => b - a);
      scores[key] = Math.min(100, Math.round((vals[0] || 0) * 0.82 + (vals[1] || 0) * 0.28));
    });

    drawAlmaRadar(axes, scores);

    coverageBars.innerHTML = axes
      .map(
        (a) => `
        <div class="cov-item">
          <span>${a.label}</span>
          <div class="cov-bar"><div class="cov-fill" style="width:${scores[a.key]}%"></div></div>
          <span>${scores[a.key]}%</span>
        </div>
      `
      )
      .join("");

    if (!chosen.length) {
      coachNote.innerHTML = `Select practices on the left to map your weekly coverage.`;
    } else {
      const lowest = [...axes].sort((a, b) => scores[a.key] - scores[b.key])[0];
      coachNote.innerHTML =
        scores[lowest.key] >= 78
          ? `<strong>Balanced week:</strong> Strength, Zone 2 / VO2, joint mobility, agility, and DMN calm are all well covered across ${chosen.length} practices.`
          : `<strong>Balance note:</strong> ${lowest.label} (${scores[lowest.key]}%) is currently your lightest adaptation pillar.`;
    }
  }

  function drawAlmaRadar(axes, scores) {
    const cx = 170;
    const cy = 138;
    const maxR = 78;
    const grid = "rgba(17, 17, 17, 0.16)";
    const stroke = "#111111";
    const fill = "rgba(17, 17, 17, 0.09)";

    const pt = (i, pct) => {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / axes.length;
      const r = (pct / 100) * maxR;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    };

    const rings = [33, 66, 100]
      .map(
        (lvl) =>
          `<polygon points="${axes.map((_, i) => pt(i, lvl).join(",")).join(" ")}" fill="none" stroke="${grid}" stroke-width="1"/>`
      )
      .join("");

    const spokes = axes
      .map((_, i) => {
        const [x, y] = pt(i, 100);
        return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${grid}" stroke-width="1"/>`;
      })
      .join("");

    const poly = `<polygon points="${axes.map((a, i) => pt(i, scores[a.key]).join(",")).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;

    const labels = axes
      .map((a, i) => {
        const [x, y] = pt(i, 122);
        const anchor = i === 0 ? "middle" : x > cx + 10 ? "start" : x < cx - 10 ? "end" : "middle";
        return `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle" fill="${stroke}" font-size="12" font-weight="600">${a.label}</text>`;
      })
      .join("");

    radarSvg.innerHTML = `${rings}${spokes}${poly}${labels}`;
  }

  // Initial render
  renderQuickJump();
  renderCore15();
  renderMatrix();
  renderDirCategories();
  renderDirectory();
  renderBalance();
})();
