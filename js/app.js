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
        window.location.hash = `#door/${door.slug}`;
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

  function openDiscipline(slug) {
    const door = DATA.doors.find((d) => d.slug === slug);
    if (!door) return false;

    homeView.hidden = true;
    disciplineView.hidden = false;

    disciplineBadge.textContent = door.title;
    disciplineBadge.style.backgroundColor = door.color;
    disciplineTitle.textContent = door.title;
    disciplineSubtitle.textContent = door.pageSubtitle;
    disciplineDeliverables.innerHTML = door.deliverables
      .map((item) => `<span class="chip">${item}</span>`)
      .join("");

    renderProjectsOrBlank(door);
    setActiveNav({ doorSlug: slug });
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }

  function closeDiscipline(scrollToDoors) {
    disciplineView.hidden = true;
    homeView.hidden = false;
    setActiveNav({ navKey: scrollToDoors ? "home" : "home" });
    if (scrollToDoors) {
      const doorsEl = document.getElementById("doors");
      if (doorsEl) {
        doorsEl.scrollIntoView({ behavior: "smooth" });
      }
    }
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
    const hash = window.location.hash || "#home";
    if (hash.startsWith("#door/")) {
      const slug = hash.replace("#door/", "").trim();
      if (openDiscipline(slug)) return;
    }

    if (!disciplineView.hidden) {
      closeDiscipline(false);
    }

    if (hash === "#my-story") {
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

  function initRouting() {
    backToDoorsBtn.addEventListener("click", () => {
      history.replaceState(null, "", "#doors");
      closeDiscipline(true);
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
  initTimeline();
  initContactModal();
  initRouting();
})();
