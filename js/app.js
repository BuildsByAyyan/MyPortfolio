(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const THEME_STORAGE_KEY = "ayyan-portfolio-theme";

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const pullCordBtn = document.getElementById("pullCord");
  const cordHint = document.getElementById("cordHint");
  const liveClock = document.getElementById("liveClock");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  const homeView = document.getElementById("homeView");
  const disciplineView = document.getElementById("disciplineView");
  const backToDoorsBtn = document.getElementById("backToDoorsBtn");

  const flipCalendar = document.getElementById("flipCalendar");
  const calendarFace = flipCalendar.querySelector(".calendar-face");
  const spiralRings = document.getElementById("spiralRings");
  const calendarHoles = document.getElementById("calendarHoles");
  const flipRoleCurrent = document.getElementById("flipRoleCurrent");
  const flipRoleNext = document.getElementById("flipRoleNext");

  const doorsRow = document.getElementById("doorsRow");
  const detailTitle = document.getElementById("detailTitle");
  const detailTagline = document.getElementById("detailTagline");
  const detailDeliverables = document.getElementById("detailDeliverables");

  const oledReadout = document.getElementById("oledReadout");
  const oledCategory = document.getElementById("oledCategory");
  const oledTitle = document.getElementById("oledTitle");
  const oledSummary = document.getElementById("oledSummary");
  const oledSnippet = document.getElementById("oledSnippet");
  const oledLink = document.getElementById("oledLink");
  const sfxToggle = document.getElementById("sfxToggle");
  const sfxLabel = document.getElementById("sfxLabel");
  const keycapDeck = document.getElementById("keycapDeck");
  const toolTray = document.getElementById("toolTray");

  const odometerDigits = document.getElementById("odometerDigits");
  const storyActiveRange = document.getElementById("storyActiveRange");
  const storyCounter = document.getElementById("storyCounter");
  const storyProgressFill = document.getElementById("storyProgressFill");
  const timelineList = document.getElementById("timelineList");
  const bioNoteEyebrow = document.getElementById("bioNoteEyebrow");
  const bioNoteText = document.getElementById("bioNoteText");

  const disciplineBadge = document.getElementById("disciplineBadge");
  const disciplineTitle = document.getElementById("disciplineTitle");
  const disciplineSubtitle = document.getElementById("disciplineSubtitle");
  const disciplineDeliverables = document.getElementById("disciplineDeliverables");
  const disciplineProjects = document.getElementById("disciplineProjects");

  const ctaSocials = document.getElementById("ctaSocials");
  const contactModal = document.getElementById("contactModal");
  const closeContactModal = document.getElementById("closeContactModal");
  const modalEmailText = document.getElementById("modalEmailText");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const modalSocials = document.getElementById("modalSocials");

  const doorPortalOverlay = document.getElementById("doorPortalOverlay");
  const portalLabel = document.getElementById("portalLabel");

  /* ------------------------------------------------------------------------
     Theme Switch & Pull-Cord Physics
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
    if (cordHint) {
      cordHint.textContent = theme === "dark" ? "Switch to Light" : "Switch to Dark";
    }
  }

  function initTheme() {
    let saved = "light";
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "dark" || stored === "light") saved = stored;
    } catch (_) {
      saved = "light";
    }
    applyTheme(saved);

    pullCordBtn.addEventListener("click", () => {
      pullCordBtn.classList.add("is-pulled", "is-tooltip-hidden");
      const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      pullCordBtn.blur();
      window.setTimeout(() => {
        pullCordBtn.classList.remove("is-pulled");
      }, 240);
    });

    pullCordBtn.addEventListener("mouseleave", () => {
      pullCordBtn.classList.remove("is-tooltip-hidden");
    });
  }

  /* ------------------------------------------------------------------------
     Faisalabad Live Clock & Mobile Menu
     ------------------------------------------------------------------------ */
  function initClock() {
    function updateClock() {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        liveClock.textContent = `FAISALABAD · ${formatted}`;
      } catch (_) {
        liveClock.textContent = "FAISALABAD · PKT";
      }
    }
    updateClock();
    window.setInterval(updateClock, 30000);
  }

  function initMobileMenu() {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Hero Spiral Flip-Calendar
     ------------------------------------------------------------------------ */
  let roleIndex = 0;
  let flipInFlight = false;

  function buildSpiralRings() {
    const ringCount = 13;
    spiralRings.innerHTML = "";
    calendarHoles.innerHTML = "";
    for (let i = 0; i < ringCount; i++) {
      const ring = document.createElement("span");
      ring.className = "spiral-ring";
      spiralRings.appendChild(ring);

      const hole = document.createElement("span");
      hole.className = "calendar-hole";
      calendarHoles.appendChild(hole);
    }
  }

  function flipToNextRole() {
    if (flipInFlight || DATA.identity.roles.length < 2) return;
    flipInFlight = true;

    const nextIndex = (roleIndex + 1) % DATA.identity.roles.length;
    flipRoleCurrent.textContent = DATA.identity.roles[roleIndex];
    flipRoleNext.textContent = DATA.identity.roles[nextIndex];

    calendarFace.classList.remove("is-flipping");
    void calendarFace.offsetWidth;
    calendarFace.classList.add("is-flipping");

    window.setTimeout(() => {
      roleIndex = nextIndex;
      flipRoleCurrent.textContent = DATA.identity.roles[roleIndex];
      calendarFace.classList.remove("is-flipping");
      flipInFlight = false;
    }, 480);
  }

  function initFlipCalendar() {
    buildSpiralRings();
    flipRoleCurrent.textContent = DATA.identity.roles[0];
    flipRoleNext.textContent = DATA.identity.roles[1] || DATA.identity.roles[0];

    window.setInterval(flipToNextRole, 2700);
    flipCalendar.addEventListener("click", flipToNextRole);
    flipCalendar.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        flipToNextRole();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4 Arched Doors ("Magic happens behind the doors")
     ------------------------------------------------------------------------ */
  function renderDoorDetail(door) {
    detailTitle.textContent = door.title;
    detailTagline.textContent = door.tagline;
    detailDeliverables.innerHTML = "";
    door.deliverables.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="detail-check" aria-hidden="true">✓</span><span>${item}</span>`;
      detailDeliverables.appendChild(li);
    });
  }

  function initDoors() {
    doorsRow.innerHTML = "";

    DATA.doors.forEach((door, idx) => {
      const frame = document.createElement("div");
      frame.className = "door-frame";
      frame.setAttribute("role", "listitem");

      const button = document.createElement("button");
      button.type = "button";
      button.className = "door-leaf";
      button.style.setProperty("--door-color", door.color);
      button.setAttribute("aria-label", `Enter ${door.title} door`);
      button.innerHTML = `
        <span class="door-plaque">${door.title}</span>
        <span class="door-handle" aria-hidden="true"></span>
        <span class="door-tooltip" aria-hidden="true">Click to enter</span>
      `;

      const activateHover = () => {
        doorsRow.classList.add("has-hover");
        doorsRow.querySelectorAll(".door-frame").forEach((el) => el.classList.remove("is-hovered"));
        frame.classList.add("is-hovered");
        renderDoorDetail(door);
      };

      const clearHover = () => {
        doorsRow.classList.remove("has-hover");
        frame.classList.remove("is-hovered");
      };

      frame.addEventListener("mouseenter", activateHover);
      frame.addEventListener("mouseleave", clearHover);
      button.addEventListener("focus", activateHover);
      button.addEventListener("blur", clearHover);
      button.addEventListener("click", () => {
        enterDoorWithAnimation(door.slug, frame);
      });

      frame.appendChild(button);
      doorsRow.appendChild(frame);

      if (idx === 0) {
        renderDoorDetail(door);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Discipline Showcase View (Blank Behind Doors, Ready for Projects)
     ------------------------------------------------------------------------ */
  function renderProjectsOrBlank(door) {
    disciplineProjects.innerHTML = "";

    if (!door.projects || door.projects.length === 0) {
      const blank = document.createElement("div");
      blank.className = "blank-door-canvas";
      blank.innerHTML = `
        <div class="imac-silhouette" aria-hidden="true">
          <div class="imac-screen-wire">SHOWCASE READY</div>
          <div class="imac-stand-wire"></div>
          <div class="imac-base-wire"></div>
        </div>
        <h2 class="blank-door-title">Projects coming soon</h2>
        <p class="blank-door-copy">
          This room behind the <strong>${door.title}</strong> door is intentionally kept clean for now.
          Upcoming builds and case studies will live right here.
        </p>
      `;
      disciplineProjects.appendChild(blank);
      return;
    }

    door.projects.forEach((project) => {
      const row = document.createElement("article");
      row.className = "project-row";
      const tagsHtml = (project.tags || [])
        .map((tag) => `<span class="chip">${tag}</span>`)
        .join("");

      const actionUrl = project.liveUrl || project.repoUrl;
      const actionLabel = project.liveUrl ? "View live site ↗" : "View repository ↗";
      const actionHtml = actionUrl
        ? `<a href="${actionUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-primary">${actionLabel}</a>`
        : "";

      const imageHtml = project.image
        ? `<img src="${project.image}" alt="${project.title} preview" loading="lazy" />`
        : `<div class="imac-screen-wire">${project.title}</div>`;

      row.innerHTML = `
        <div class="project-info">
          <span class="project-type">${project.type || "PROJECT"} · ${project.subtitle || ""}</span>
          <h2 class="project-title">${project.title}</h2>
          <p class="project-desc">${project.description}</p>
          <div class="timeline-chips" style="margin-bottom: 20px;">${tagsHtml}</div>
          ${actionHtml}
        </div>
        <div class="project-mockup-card">
          <div class="imac-bezel">${imageHtml}</div>
          <div class="imac-chin"></div>
          <div class="imac-foot"></div>
        </div>
      `;
      disciplineProjects.appendChild(row);
    });
  }

  let isDoorTransitioning = false;
  let suppressHashRoute = false;

  function openDiscipline(slug, animateRoom) {
    const door = DATA.doors.find((d) => d.slug === slug);
    if (!door) return false;

    homeView.hidden = true;
    disciplineView.hidden = false;
    disciplineView.classList.remove("is-leaving-room", "is-entering-room");

    if (animateRoom) {
      void disciplineView.offsetWidth;
      disciplineView.classList.add("is-entering-room");
    }

    disciplineBadge.textContent = door.title;
    disciplineBadge.style.backgroundColor = door.color;
    disciplineTitle.textContent = door.title;
    disciplineSubtitle.textContent = door.pageSubtitle;
    disciplineDeliverables.innerHTML = door.deliverables
      .map((item) => `<span class="chip">${item}</span>`)
      .join("");

    renderProjectsOrBlank(door);
    setActiveNav({ doorSlug: slug });
    window.scrollTo({ top: 0, behavior: "auto" });
    return true;
  }

  function closeDiscipline(scrollToDoors) {
    disciplineView.classList.remove("is-entering-room", "is-leaving-room");
    disciplineView.hidden = true;
    homeView.hidden = false;
    setActiveNav({ navKey: "home" });
    if (scrollToDoors) {
      const doorsEl = document.getElementById("doors");
      if (doorsEl) {
        doorsEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  function enterDoorWithAnimation(slug, doorFrameEl) {
    const door = DATA.doors.find((d) => d.slug === slug);
    if (!door || isDoorTransitioning) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !doorPortalOverlay) {
      window.location.hash = `#door/${slug}`;
      return;
    }

    isDoorTransitioning = true;

    const rect = doorFrameEl
      ? doorFrameEl.getBoundingClientRect()
      : {
          left: window.innerWidth / 2 - 105,
          top: window.innerHeight / 2 - 205,
          width: 210,
          height: 410,
        };

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    doorPortalOverlay.style.setProperty("--portal-x", `${centerX}px`);
    doorPortalOverlay.style.setProperty("--portal-y", `${centerY}px`);
    doorPortalOverlay.style.setProperty("--portal-w", `${Math.max(160, rect.width)}px`);
    doorPortalOverlay.style.setProperty("--portal-h", `${Math.max(300, rect.height)}px`);
    doorPortalOverlay.style.setProperty("--portal-color", door.color);
    portalLabel.textContent = door.title;

    if (doorFrameEl) {
      doorsRow.classList.add("is-entering");
      doorsRow.querySelectorAll(".door-frame").forEach((el) => el.classList.remove("is-opening"));
      doorFrameEl.classList.add("is-opening");
    }

    const swingDelay = doorFrameEl ? 240 : 20;

    window.setTimeout(() => {
      doorPortalOverlay.hidden = false;
      doorPortalOverlay.classList.remove("is-fading", "is-exiting", "is-entering");
      void doorPortalOverlay.offsetWidth;
      doorPortalOverlay.classList.add("is-entering");

      window.setTimeout(() => {
        suppressHashRoute = true;
        window.location.hash = `#door/${slug}`;
        openDiscipline(slug, true);

        doorsRow.classList.remove("is-entering", "has-hover");
        doorsRow
          .querySelectorAll(".door-frame")
          .forEach((el) => el.classList.remove("is-opening", "is-hovered"));

        doorPortalOverlay.classList.add("is-fading");

        window.setTimeout(() => {
          doorPortalOverlay.hidden = true;
          doorPortalOverlay.classList.remove("is-entering", "is-fading");
          suppressHashRoute = false;
          isDoorTransitioning = false;
        }, 290);
      }, 520);
    }, swingDelay);
  }

  function exitDoorWithAnimation() {
    if (isDoorTransitioning) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !doorPortalOverlay) {
      history.replaceState(null, "", "#doors");
      closeDiscipline(true);
      return;
    }

    isDoorTransitioning = true;
    disciplineView.classList.add("is-leaving-room");

    doorPortalOverlay.hidden = false;
    doorPortalOverlay.classList.remove("is-entering", "is-fading");
    doorPortalOverlay.classList.add("is-exiting");

    window.setTimeout(() => {
      history.replaceState(null, "", "#doors");
      closeDiscipline(true);

      window.setTimeout(() => {
        doorPortalOverlay.hidden = true;
        doorPortalOverlay.classList.remove("is-exiting");
        isDoorTransitioning = false;
      }, 280);
    }, 240);
  }

  /* ------------------------------------------------------------------------
     My Story Timeline + Rolling Odometer Year
     ------------------------------------------------------------------------ */
  let odometerReels = [];

  function initOdometer() {
    odometerDigits.innerHTML = "";
    odometerReels = [];

    for (let pos = 0; pos < 4; pos++) {
      const win = document.createElement("span");
      win.className = "odometer-window";
      const reel = document.createElement("span");
      reel.className = "odometer-reel";

      for (let d = 0; d <= 9; d++) {
        const digitSpan = document.createElement("span");
        digitSpan.textContent = String(d);
        reel.appendChild(digitSpan);
      }

      win.appendChild(reel);
      odometerDigits.appendChild(win);
      odometerReels.push(reel);
    }
  }

  function setOdometerYear(yearStr) {
    const padded = String(yearStr || "2026").padStart(4, "0").slice(0, 4);
    odometerReels.forEach((reel, idx) => {
      const digit = Number(padded[idx]) || 0;
      reel.style.transform = `translateY(-${digit * 10}%)`;
    });
  }

  function setActiveMilestone(index) {
    const total = DATA.story.length;
    const clamped = Math.max(0, Math.min(total - 1, index));
    const item = DATA.story[clamped];

    setOdometerYear(item.year);
    storyActiveRange.textContent = item.dateRange;
    storyCounter.textContent = `${String(clamped + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    storyProgressFill.style.width = `${((clamped + 1) / total) * 100}%`;

    timelineList.querySelectorAll(".timeline-item").forEach((el, idx) => {
      el.classList.toggle("is-active", idx === clamped);
    });
  }

  function initTimeline() {
    initOdometer();
    timelineList.innerHTML = "";

    DATA.story.forEach((milestone, idx) => {
      const article = document.createElement("article");
      article.className = "timeline-item" + (idx === 0 ? " is-active" : "");
      article.dataset.storyIndex = String(idx);

      const chipsHtml = milestone.highlights
        .map((chip) => `<span class="chip">${chip}</span>`)
        .join("");

      article.innerHTML = `
        <span class="timeline-node" aria-hidden="true"></span>
        <span class="timeline-date">${milestone.dateRange}</span>
        <h3 class="timeline-title">${milestone.title}</h3>
        <p class="timeline-org">${milestone.org}</p>
        <p class="timeline-summary">${milestone.summary}</p>
        <div class="timeline-chips">${chipsHtml}</div>
      `;

      timelineList.appendChild(article);
    });

    bioNoteEyebrow.textContent = DATA.bioNote.eyebrow;
    bioNoteText.textContent = DATA.bioNote.text;

    setActiveMilestone(0);

    const items = Array.from(timelineList.querySelectorAll(".timeline-item"));
    const updateActiveFromScroll = () => {
      if (homeView.hidden) return;
      const anchorY = window.innerHeight * 0.42;
      let bestIdx = 0;
      let bestDist = Infinity;

      items.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.35;
        const dist = Math.abs(center - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveMilestone(bestIdx);
    };

    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Socials, Routing & Contact Modal
     ------------------------------------------------------------------------ */
  function renderSocialLinks(container) {
    container.innerHTML = "";

    const mailLink = document.createElement("a");
    mailLink.href = `mailto:${DATA.identity.email}`;
    mailLink.className = "social-pill";
    mailLink.innerHTML = `<span>${DATA.identity.email}</span><span aria-hidden="true">↗</span>`;
    container.appendChild(mailLink);

    DATA.identity.socials.forEach((soc) => {
      const link = document.createElement("a");
      link.href = soc.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "social-pill";
      link.innerHTML = `<span>${soc.label}</span><span aria-hidden="true">↗</span>`;
      container.appendChild(link);
    });
  }

  function initContactModal() {
    renderSocialLinks(ctaSocials);
    renderSocialLinks(modalSocials);
    modalEmailText.textContent = DATA.identity.email;

    const openModal = () => {
      contactModal.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      contactModal.hidden = true;
      document.body.style.overflow = "";
    };

    document.querySelectorAll("[data-open-contact]").forEach((btn) => {
      btn.addEventListener("click", openModal);
    });

    closeContactModal.addEventListener("click", closeModal);
    contactModal.addEventListener("click", (event) => {
      if (event.target === contactModal) closeModal();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !contactModal.hidden) closeModal();
    });

    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.identity.email);
        copyEmailBtn.textContent = "Copied!";
      } catch (_) {
        copyEmailBtn.textContent = DATA.identity.email;
      }
      window.setTimeout(() => {
        copyEmailBtn.textContent = "Copy email";
      }, 2000);
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const topic = document.getElementById("projectTopic").value;
      const msg = document.getElementById("senderMessage").value.trim();

      const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
      const body = encodeURIComponent(`Hi Ayyan,\n\n${msg}\n\nBest,\n${name}`);
      window.location.href = `mailto:${DATA.identity.email}?subject=${subject}&body=${body}`;
      closeModal();
    });
  }

  function setActiveNav({ navKey, doorSlug }) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      const matchesDoor = doorSlug && link.dataset.door === doorSlug;
      const matchesNav = navKey && link.dataset.nav === navKey;
      link.classList.toggle("is-active", Boolean(matchesDoor || matchesNav));
    });
  }

  function handleRoute() {
    if (suppressHashRoute) return;
    const hash = window.location.hash || "#home";
    if (hash.startsWith("#door/")) {
      const slug = hash.replace("#door/", "").trim();
      if (openDiscipline(slug, true)) return;
    }

    if (!disciplineView.hidden) {
      closeDiscipline(false);
    }

    if (hash === "#stack") {
      setActiveNav({ navKey: "stack" });
      document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
    } else if (hash === "#my-story") {
      setActiveNav({ navKey: "story" });
      document.getElementById("my-story")?.scrollIntoView({ behavior: "smooth" });
    } else if (hash === "#contact") {
      setActiveNav({ navKey: "contact" });
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else if (hash === "#doors") {
      setActiveNav({ navKey: "home" });
      document.getElementById("doors")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setActiveNav({ navKey: "home" });
    }
  }

  /* ------------------------------------------------------------------------
     Languages & Toolkit — Mechanical Keycap Workbench + Studio Tool Tray
     ------------------------------------------------------------------------ */
  const TOOL_ICONS = {
    canva: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.4a3.5 3.5 0 1 0 0 5.2"/></svg>`,
    photoshop: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16V8h2.6a2.2 2.2 0 0 1 0 4.4H8"/><path d="M15.8 11.4c-.7-.5-2-.4-2 .5s2.3.9 2.3 2.1c0 1-1.5 1.3-2.5.7"/></svg>`,
    github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.5 1.4-4.5-2.3-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>`,
    linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 0 0-4 0"/></svg>`,
    office: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    excel: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="4" x2="9" y2="20"/><line x1="15" y1="4" x2="15" y2="20"/><line x1="3" y1="15" x2="21" y2="15"/></svg>`,
  };

  function initWorkbench() {
    if (!DATA.stack || !keycapDeck || !toolTray) return;

    let sfxEnabled = false;
    let audioCtx = null;

    function playMechanicalClick() {
      if (!sfxEnabled) return;
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.045);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    }

    if (sfxToggle) {
      sfxToggle.addEventListener("click", () => {
        sfxEnabled = !sfxEnabled;
        sfxToggle.classList.toggle("is-on", sfxEnabled);
        sfxToggle.setAttribute("aria-pressed", String(sfxEnabled));
        sfxLabel.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
        if (sfxEnabled) playMechanicalClick();
      });
    }

    function updateReadout(item, isLanguage) {
      oledReadout.classList.add("is-updating");
      oledCategory.textContent = item.category;
      oledTitle.textContent = item.label;
      oledSummary.textContent = item.summary;
      oledSnippet.textContent = isLanguage ? item.snippet : item.workflowNote;

      if (item.url) {
        oledLink.href = item.url;
        oledLink.hidden = false;
      } else {
        oledLink.hidden = true;
      }

      window.setTimeout(() => {
        oledReadout.classList.remove("is-updating");
      }, 120);
    }

    function clearActiveSelection() {
      keycapDeck.querySelectorAll(".keycap-btn").forEach((el) => el.classList.remove("is-active"));
      toolTray.querySelectorAll(".tool-token").forEach((el) => el.classList.remove("is-active"));
    }

    function selectLanguage(lang, btn) {
      clearActiveSelection();
      btn.classList.add("is-active", "is-pressed");
      playMechanicalClick();
      updateReadout(lang, true);
      window.setTimeout(() => btn.classList.remove("is-pressed"), 140);
    }

    function selectTool(tool, btn) {
      clearActiveSelection();
      btn.classList.add("is-active");
      playMechanicalClick();
      updateReadout(tool, false);
    }

    const keycapButtonsByHotkey = new Map();
    keycapDeck.innerHTML = "";

    DATA.stack.languages.forEach((lang) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "keycap-btn";
      btn.style.setProperty("--key-accent", lang.accent);
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-label", `${lang.label} language keycap (shortcut ${lang.hotkey})`);
      btn.innerHTML = `
        <span class="keycap-top-row">
          <span class="keycap-hotkey">${lang.hotkey}</span>
          <span class="keycap-led" aria-hidden="true"></span>
        </span>
        <span class="keycap-legend">${lang.label}</span>
      `;

      btn.addEventListener("click", () => selectLanguage(lang, btn));
      keycapDeck.appendChild(btn);
      keycapButtonsByHotkey.set(lang.hotkey, { lang, btn });
    });

    toolTray.innerHTML = "";
    DATA.stack.applications.forEach((tool) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tool-token";
      btn.style.setProperty("--tool-accent", tool.accent);
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-label", `${tool.label} — ${tool.role}`);
      btn.innerHTML = `
        <span class="tool-icon-badge" aria-hidden="true">${TOOL_ICONS[tool.iconKey] || ""}</span>
        <span>
          <span class="tool-token-title">${tool.label}</span>
          <span class="tool-token-role">${tool.role}</span>
        </span>
      `;

      btn.addEventListener("click", () => selectTool(tool, btn));
      toolTray.appendChild(btn);
    });

    // Default active language: C++ (index 5)
    const defaultLang = DATA.stack.languages[DATA.stack.languages.length - 1];
    const defaultEntry = keycapButtonsByHotkey.get(defaultLang.hotkey);
    if (defaultEntry) {
      defaultEntry.btn.classList.add("is-active");
      updateReadout(defaultEntry.lang, true);
    }

    // Physical keyboard 1–6 shortcuts when browsing home view
    window.addEventListener("keydown", (event) => {
      if (homeView.hidden || !contactModal.hidden) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const match = keycapButtonsByHotkey.get(event.key);
      if (match) {
        selectLanguage(match.lang, match.btn);
      }
    });
  }

  function initRouting() {
    backToDoorsBtn.addEventListener("click", exitDoorWithAnimation);

    document.querySelectorAll("[data-door]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const slug = link.dataset.door;
        if (!slug) return;
        event.preventDefault();
        if (!mobileNav.hidden) {
          mobileNav.hidden = true;
          mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
        if (!disciplineView.hidden) {
          openDiscipline(slug, true);
          suppressHashRoute = true;
          window.location.hash = `#door/${slug}`;
          window.setTimeout(() => {
            suppressHashRoute = false;
          }, 50);
          return;
        }
        enterDoorWithAnimation(slug, null);
      });
    });

    window.addEventListener("hashchange", handleRoute);
    handleRoute();
  }

  /* ------------------------------------------------------------------------
     Hydrate Identity & Boot
     ------------------------------------------------------------------------ */
  function hydrateIdentity() {
    document.getElementById("heroStatusBadge").textContent = DATA.identity.statusBadge;
    document.getElementById("heroName").textContent = DATA.identity.name;
    document.getElementById("heroAvailability").textContent = DATA.identity.availability;
    document.getElementById("heroLocation").textContent = DATA.identity.location;
    document.getElementById("heroPortrait").src = DATA.identity.portrait;
  }

  hydrateIdentity();
  initTheme();
  initClock();
  initMobileMenu();
  initFlipCalendar();
  initDoors();
  initWorkbench();
  initTimeline();
  initContactModal();
  initRouting();
})();
