(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const THEME_STORAGE_KEY = "ayyan-portfolio-mode";

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const introLoader = document.getElementById("introLoader");

  const siteHeader = document.getElementById("siteHeader");

  const cordWrap = document.getElementById("cordWrap");
  const cordCv = document.getElementById("cordCv");
  const cordHit = document.getElementById("cordHit");

  const homeView = document.getElementById("homeView");
  const disciplineView = document.getElementById("disciplineView");
  const backToDoorsBtn = document.getElementById("backToDoorsBtn");

  const cal = document.getElementById("cal");
  const calBody = document.getElementById("calBody");
  const calHoles = document.getElementById("calHoles");
  const calRings = document.getElementById("calRings");
  const calTitle = document.getElementById("calTitle");
  const calIdx = document.getElementById("calIdx");
  const calLeafFrontTitle = document.getElementById("calLeafFrontTitle");
  const calLeafFrontIdx = document.getElementById("calLeafFrontIdx");
  const calLeafRearTitle = document.getElementById("calLeafRearTitle");
  const calLeafRearIdx = document.getElementById("calLeafRearIdx");

  const doorsSection = document.getElementById("works");
  const doorsRow = document.getElementById("doorsRow");
  const dinfo = document.getElementById("dinfo");
  const dinfoTitle = document.getElementById("dinfoTitle");
  const dinfoSub = document.getElementById("dinfoSub");
  const dinfoList = document.getElementById("dinfoList");
  const doorCursor = document.getElementById("doorCursor");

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

  const storySection = document.getElementById("about");
  const storyOrbit = document.getElementById("storyOrbit");
  const storyYear = document.getElementById("storyYear");
  const storyWhen = document.getElementById("storyWhen");
  const storyDialSvg = document.getElementById("storyDialSvg");
  const storyCounter = document.getElementById("storyCounter");
  const storyBarFill = document.getElementById("storyBarFill");
  const storyChapters = document.getElementById("storyChapters");
  const bioNoteEyebrow = document.getElementById("bioNoteEyebrow");
  const bioNoteText = document.getElementById("bioNoteText");

  const disciplineBadge = document.getElementById("disciplineBadge");
  const disciplineTitle = document.getElementById("disciplineTitle");
  const disciplineSubtitle = document.getElementById("disciplineSubtitle");
  const disciplineCount = document.getElementById("disciplineCount");
  const disciplineDeliverables = document.getElementById("disciplineDeliverables");
  const disciplineProjects = document.getElementById("disciplineProjects");

  const holoModal = document.getElementById("holoModal");
  const openHoloBtn = document.getElementById("openHoloBtn");
  const closeHoloBtn = document.getElementById("closeHoloBtn");
  const hcStage = document.getElementById("hcStage");
  const holoCard = document.getElementById("holoCard");

  const resumeModal = document.getElementById("resumeModal");
  const openResumeBtn = document.getElementById("openResumeBtn");
  const closeResumeModal = document.getElementById("closeResumeModal");

  const contactModal = document.getElementById("contactModal");
  const closeContactModal = document.getElementById("closeContactModal");
  const modalEmailText = document.getElementById("modalEmailText");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  const toTopBtn = document.getElementById("toTopBtn");
  const toTopArc = document.getElementById("toTopArc");
  const footerTopBtn = document.getElementById("footerTopBtn");

  const doorPortalOverlay = document.getElementById("doorPortalOverlay");

  const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Theme-Matched Welcome Entry
     ------------------------------------------------------------------------ */
  function initLoader() {
    if (!introLoader) return;
    if (prefersReduced()) {
      introLoader.remove();
      return;
    }

    window.setTimeout(() => {
      introLoader.classList.add("is-leaving");
      window.setTimeout(() => {
        introLoader.classList.add("is-done");
        window.setTimeout(() => introLoader.remove(), 680);
      }, 260);
    }, 860);
  }

  /* ------------------------------------------------------------------------
     2. Fixed Auto-Hiding Header + Active Section Scrollspy
     ------------------------------------------------------------------------ */
  let navSpyLockUntil = 0;

  function syncActiveNavFromScroll() {
    if (!disciplineView.hidden || performance.now() < navSpyLockUntil) return;
    const y = window.scrollY;
    if (y < 140) {
      setActiveNav({ navKey: "home" });
      if (window.location.hash && window.location.hash !== "#home" && !window.location.hash.startsWith("#door/")) {
        history.replaceState(null, "", "#home");
      }
      return;
    }

    if (window.innerHeight + y >= document.documentElement.scrollHeight - 48) {
      setActiveNav({ navKey: "contact" });
      return;
    }

    const sections = [
      { id: "contact", key: "contact" },
      { id: "about", key: "story" },
      { id: "stack", key: "stack" },
      { id: "works", key: "skills" },
      { id: "home", key: "home" },
    ];
    const threshold = window.innerHeight * 0.35;
    let matchedKey = "home";
    for (const sec of sections) {
      const el = document.getElementById(sec.id);
      if (el && el.getBoundingClientRect().top <= threshold) {
        matchedKey = sec.key;
        break;
      }
    }
    setActiveNav({ navKey: matchedKey });
  }

  function initHeader() {
    let lastY = window.scrollY;
    let spyQueued = false;

    const unlockSpy = () => {
      navSpyLockUntil = 0;
    };
    window.addEventListener("wheel", unlockSpy, { passive: true });
    window.addEventListener("touchstart", unlockSpy, { passive: true });

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        siteHeader.classList.toggle("stuck", y > 24);
        const goingDown = y > lastY && y > 180;
        siteHeader.classList.toggle("away", goingDown);
        lastY = y;

        if (!spyQueued) {
          spyQueued = true;
          window.requestAnimationFrame(() => {
            spyQueued = false;
            syncActiveNavFromScroll();
          });
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     3. Canvas Spring-Pendulum Pull-Cord + View Transitions Theme Switch
     ------------------------------------------------------------------------ */
  function applyMode(mode, withTransition) {
    const apply = () => {
      htmlEl.setAttribute("data-mode", mode);
      cordHit.setAttribute("aria-checked", String(mode === "dark"));
      try {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch (_) {}
    };

    if (withTransition && document.startViewTransition && !prefersReduced()) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }

  function initPullCord() {
    let saved = "light";
    try {
      const s = localStorage.getItem(THEME_STORAGE_KEY);
      if (s === "dark" || s === "light") saved = s;
    } catch (_) {}
    applyMode(saved, false);

    const ctx = cordCv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let restLen = 190;
    let anchorX = 270;
    let bobX = anchorX;
    let bobY = restLen;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let dragStartY = 0;
    let maxPullDelta = 0;

    function resize() {
      const rect = cordWrap.getBoundingClientRect();
      cordCv.width = Math.max(1, Math.round(rect.width * dpr));
      cordCv.height = Math.max(1, Math.round(rect.height * dpr));
      const isNarrow = window.innerWidth <= 640;
      anchorX = isNarrow ? rect.width - 34 : rect.width - 52;
      restLen = isNarrow ? 115 : 210;
      if (!dragging) {
        bobX = anchorX;
        bobY = restLen;
      }
    }

    resize();
    window.addEventListener("resize", resize);

    function toggleTheme() {
      const next = htmlEl.getAttribute("data-mode") === "dark" ? "light" : "dark";
      applyMode(next, true);
    }

    cordHit.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      dragging = true;
      dragStartY = e.clientY;
      maxPullDelta = 0;
      cordHit.setPointerCapture(e.pointerId);
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = cordWrap.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      bobX = Math.max(anchorX - 70, Math.min(rect.width - 20, localX));
      bobY = Math.max(100, Math.min(rect.height - 46, localY));
      maxPullDelta = Math.max(maxPullDelta, e.clientY - dragStartY);
    });

    function releaseDrag(e) {
      if (!dragging) return;
      dragging = false;
      const isClick = maxPullDelta < 8 && Math.abs((e?.clientY || dragStartY) - dragStartY) < 8;
      if (isClick || maxPullDelta >= 38) {
        vy = 6.5;
        toggleTheme();
      }
    }

    window.addEventListener("pointerup", releaseDrag);
    window.addEventListener("pointercancel", releaseDrag);

    cordHit.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        vy = 8;
        toggleTheme();
      }
    });

    function draw() {
      const w = cordCv.width / dpr;
      const h = cordCv.height / dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!dragging) {
        const k = 0.085;
        const damp = 0.86;
        vx = (vx + (anchorX - bobX) * k) * damp;
        vy = (vy + (restLen - bobY) * k) * damp;
        bobX += vx;
        bobY += vy;
      }

      // Position accessible 64x64 hit target centered on the fob
      cordHit.style.left = `${bobX}px`;
      cordHit.style.top = `${bobY + 14}px`;

      const isDark = htmlEl.getAttribute("data-mode") === "dark";
      const shadowAlpha = isDark ? 0.55 : 0.2;

      // Shadow
      ctx.save();
      ctx.strokeStyle = `rgba(0,0,0,${shadowAlpha})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(anchorX + 5, 0);
      ctx.quadraticCurveTo((anchorX + bobX) / 2 + 6, bobY * 0.55, bobX + 5, bobY);
      ctx.stroke();
      ctx.restore();

      // Braided beige cord
      const grad = ctx.createLinearGradient(anchorX - 2, 0, bobX + 2, bobY);
      grad.addColorStop(0, "#b8a895");
      grad.addColorStop(0.5, "#d8cbb8");
      grad.addColorStop(1, "#9c8a75");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(anchorX, 0);
      ctx.quadraticCurveTo((anchorX + bobX) / 2, bobY * 0.55, bobX, bobY);
      ctx.stroke();

      // Teardrop wooden/brass fob
      const angle = Math.atan2(bobX - anchorX, Math.max(40, bobY)) * 0.65;
      ctx.save();
      ctx.translate(bobX, bobY);
      ctx.rotate(-angle);

      ctx.shadowColor = `rgba(0,0,0,${shadowAlpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 4;
      ctx.shadowOffsetY = 5;

      // Brass collar
      ctx.fillStyle = "#c9a866";
      ctx.fillRect(-3.5, -2, 7, 5);

      // Teardrop weight
      const fobGrad = ctx.createRadialGradient(-3, 12, 2, 0, 14, 15);
      fobGrad.addColorStop(0, "#d9b078");
      fobGrad.addColorStop(0.55, "#8f5932");
      fobGrad.addColorStop(1, "#482914");
      ctx.fillStyle = fobGrad;

      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(9, 10, 10, 24, 0, 27);
      ctx.bezierCurveTo(-10, 24, -9, 10, 0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      window.requestAnimationFrame(draw);
    }

    window.requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     4. Tilted 3D Spiral Flip-Calendar (#cal)
     ------------------------------------------------------------------------ */
  let roleIndex = 0;
  let calFlipping = false;

  function calcCalWidth(text) {
    return `${Math.max(6.2, text.length * 0.48 + 1.9).toFixed(2)}em`;
  }

  function initFlipCalendar() {
    calHoles.innerHTML = "";
    calRings.innerHTML = "";
    for (let i = 0; i < 12; i++) {
      calHoles.appendChild(document.createElement("i"));
      calRings.appendChild(document.createElement("i"));
    }

    const total = DATA.identity.roles.length;
    const setSurface = (idx) => {
      const label = DATA.identity.roles[idx];
      const counter = `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      calTitle.textContent = label;
      calIdx.textContent = counter;
    };

    setSurface(0);

    function flipNext() {
      if (calFlipping || total < 2) return;
      calFlipping = true;

      const curLabel = DATA.identity.roles[roleIndex];
      const curCounter = `${String(roleIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      const nextIdx = (roleIndex + 1) % total;
      const nextLabel = DATA.identity.roles[nextIdx];
      const nextCounter = `${String(nextIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

      calLeafFrontTitle.textContent = curLabel;
      calLeafFrontIdx.textContent = curCounter;
      calLeafRearTitle.textContent = nextLabel;
      calLeafRearIdx.textContent = nextCounter;

      calTitle.textContent = nextLabel;
      calIdx.textContent = nextCounter;

      cal.classList.remove("is-flipping");
      void cal.offsetWidth;
      cal.classList.add("is-flipping");

      window.setTimeout(() => {
        roleIndex = nextIdx;
        cal.classList.remove("is-flipping");
        calFlipping = false;
      }, 420);
    }

    window.setInterval(flipNext, 2700);
    cal.addEventListener("click", flipNext);
    cal.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flipNext();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. 3D Holographic Ability Card Modal (.holo / .hc)
     ------------------------------------------------------------------------ */
  function initHoloCard() {
    if (!holoModal || !openHoloBtn) return;

    const open = () => {
      holoModal.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const close = () => {
      holoModal.hidden = true;
      holoCard.classList.remove("is-flipped");
      holoCard.style.setProperty("--rx", "0deg");
      holoCard.style.setProperty("--ry", "0deg");
      document.body.style.overflow = "";
    };

    document.querySelectorAll("#openHoloBtn, [data-open-holo]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.detail > 0) btn.blur();
        open();
      });
    });
    closeHoloBtn.addEventListener("click", close);
    holoModal.addEventListener("click", (e) => {
      if (e.target === holoModal || e.target === hcStage) close();
    });

    holoCard.addEventListener("click", () => {
      holoCard.classList.toggle("is-flipped");
    });

    holoCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        holoCard.classList.toggle("is-flipped");
      }
    });

    hcStage.addEventListener("pointermove", (e) => {
      const rect = holoCard.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * 24;
      const rx = (0.5 - py) * 20;
      holoCard.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      holoCard.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      holoCard.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      holoCard.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });

    hcStage.addEventListener("pointerleave", () => {
      holoCard.style.setProperty("--rx", "0deg");
      holoCard.style.setProperty("--ry", "0deg");
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !holoModal.hidden) close();
    });
  }

  /* ------------------------------------------------------------------------
     5b. Resume Preview Modal (#resumeModal)
     ------------------------------------------------------------------------ */
  function initResumeModal() {
    if (!resumeModal || !openResumeBtn || !closeResumeModal) return;

    const open = () => {
      resumeModal.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const close = () => {
      resumeModal.hidden = true;
      document.body.style.overflow = "";
    };

    document.querySelectorAll("#openResumeBtn, [data-open-resume]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.detail > 0) btn.blur();
        open();
      });
    });
    closeResumeModal.addEventListener("click", close);
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) close();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !resumeModal.hidden) close();
    });
  }

  /* ------------------------------------------------------------------------
     6. Architectural Fluted Doors Wall + Floating #dinfo + Portal Entry
     ------------------------------------------------------------------------ */
  let isDoorTransitioning = false;
  let suppressHashRoute = false;

  function showDoorInfo(door, unitEl, index) {
    dinfoTitle.textContent = door.title;
    dinfoSub.textContent = door.tagline;
    dinfoList.innerHTML = "";

    door.deliverables.forEach((item, idx) => {
      const li = document.createElement("li");
      li.style.animationDelay = `${idx * 50}ms`;
      li.innerHTML = `<span class="dinfo__chk" aria-hidden="true">✓</span><span>${item}</span>`;
      dinfoList.appendChild(li);
    });

    dinfo.hidden = false;

    if (window.innerWidth > 960) {
      const stageRect = doorsRow.getBoundingClientRect();
      const unitRect = unitEl.getBoundingClientRect();
      if (index < 2) {
        // Doors 1-2: show details to the right
        dinfo.style.left = `${unitRect.right - stageRect.left + 36}px`;
        dinfo.style.right = "auto";
      } else {
        // Doors 3-4: show details to the left
        dinfo.style.right = `${stageRect.right - unitRect.left + 36}px`;
        dinfo.style.left = "auto";
      }
    } else {
      dinfo.style.left = "";
      dinfo.style.right = "";
    }
  }

  function hideDoorInfo() {
    dinfo.hidden = true;
  }

  function clearDoorHover() {
    doorsSection.classList.remove("focus");
    doorsRow.querySelectorAll(".unit").forEach((el) => el.classList.remove("on"));
    hideDoorInfo();
    doorCursor.classList.remove("is-visible");
  }

  function initDoors() {
    doorsRow.innerHTML = "";
    let lastPointerX = -1;
    let lastPointerY = -1;

    DATA.doors.forEach((door, idx) => {
      const unit = document.createElement("div");
      unit.className = "unit";
      unit.setAttribute("role", "listitem");

      unit.innerHTML = `
        <div class="doorway">
          <div class="casing">
            <div class="room">
              <button
                type="button"
                class="door"
                style="--door: ${door.color}; --door-dk: ${door.colorDark};"
                aria-label="Enter ${door.title} door"
              >
                <span class="door__flute" aria-hidden="true"></span>
                <span class="plate">${door.plateLabel}</span>
                <span class="handle" aria-hidden="true">
                  <span class="handle__lever"></span>
                  <span class="handle__lock"></span>
                </span>
              </button>
              <span class="sill" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      `;

      const doorBtn = unit.querySelector(".door");

      const onEnter = () => {
        if (isDoorTransitioning) return;
        doorsSection.classList.add("focus");
        doorsRow.querySelectorAll(".unit").forEach((el) => el.classList.remove("on"));
        unit.classList.add("on");
        showDoorInfo(door, unit, idx);
        doorCursor.classList.add("is-visible");
      };

      const onLeave = () => {
        if (isDoorTransitioning) return;
        clearDoorHover();
      };

      unit.addEventListener("mouseenter", onEnter);
      unit.addEventListener("mouseleave", onLeave);
      doorBtn.addEventListener("focus", onEnter);
      doorBtn.addEventListener("blur", onLeave);
      doorBtn.addEventListener("click", () => {
        enterDoorWithAnimation(door.slug, unit);
      });

      doorsRow.appendChild(unit);
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        if (isDoorTransitioning) return;
        const inDoorway = e.target instanceof Element && e.target.closest(".doorway");
        if (inDoorway) {
          doorCursor.style.left = `${e.clientX}px`;
          doorCursor.style.top = `${e.clientY}px`;
        } else if (
          doorCursor.classList.contains("is-visible") ||
          doorsSection.classList.contains("focus")
        ) {
          clearDoorHover();
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "scroll",
      () => {
        if (isDoorTransitioning) return;
        if (
          !doorCursor.classList.contains("is-visible") &&
          !doorsSection.classList.contains("focus")
        ) {
          return;
        }
        if (lastPointerX < 0 || lastPointerY < 0) {
          clearDoorHover();
          return;
        }
        const hit = document.elementFromPoint(lastPointerX, lastPointerY);
        if (!hit || !hit.closest(".doorway")) {
          clearDoorHover();
        }
      },
      { passive: true }
    );

    window.addEventListener("blur", clearDoorHover);
    document.addEventListener("mouseleave", clearDoorHover);
  }

  function renderProjectsOrBlank(door) {
    disciplineProjects.innerHTML = "";
    const count = door.projects ? door.projects.length : 0;
    disciplineView.classList.toggle("has-projects", count > 0);
    disciplineCount.textContent = `${String(count).padStart(2, "0")} ${count === 1 ? "PROJECT" : "PROJECTS"}`;

    if (count === 0) {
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

    const stack = document.createElement("div");
    stack.className = "proj-stack";
    stack.id = "projStack";

    door.projects.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = `proj-card${idx % 2 === 1 ? " is-flip" : ""}`;
      card.style.setProperty("--i", String(idx));

      const tagsHtml = (project.tags || [])
        .map((t) => `<span class="proj-card__tag">${t}</span>`)
        .join("");

      const actionUrl = project.liveUrl || project.repoUrl;
      const actionLabel = project.liveUrl ? "Visit live site" : "View repository";
      const actionHtml = actionUrl
        ? `<a href="${actionUrl}" target="_blank" rel="noopener noreferrer" class="proj-card__live"><span>${actionLabel}</span><span class="proj-card__live-arrow" aria-hidden="true">↗</span></a>`
        : "";

      const imgAttrs = idx === 0 ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
      const posterAttr = project.poster ? `poster="${project.poster}"` : "";
      const mediaHtml = project.video
        ? `<video src="${project.video}" ${posterAttr} autoplay muted loop playsinline preload="metadata" aria-label="${project.title} gameplay video"></video>`
        : project.image
          ? `<img src="${project.image}" alt="${project.title} preview" width="1200" height="750" ${imgAttrs} />`
          : `<div class="imac-screen-wire">${project.title}</div>`;

      card.innerHTML = `
        <div class="proj-card__dim" aria-hidden="true"></div>
        <div class="proj-card__in">
          <div class="proj-card__info">
            <span class="proj-card__eyebrow">${project.type || "WEBSITE BUILD"}</span>
            <h2 class="proj-card__title">${project.title}</h2>
            <p class="proj-card__sub">${project.subtitle || ""}</p>
            <p class="proj-card__desc">${project.description}</p>
            <div class="proj-card__tags">${tagsHtml}</div>
            ${actionHtml}
          </div>
          <div class="mon-stage">
            <div class="mon">
              <div class="mon__body">
                <div class="mon__screen">${mediaHtml}</div>
              </div>
              <div class="mon__neck" aria-hidden="true"></div>
              <div class="mon__foot" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      `;
      stack.appendChild(card);
    });

    disciplineProjects.appendChild(stack);
    disciplineProjects.querySelectorAll("video").forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });
    window.requestAnimationFrame(updateProjectDeckStack);
  }

  let deckRafQueued = false;
  function updateProjectDeckStack() {
    const cards = disciplineProjects.querySelectorAll(".proj-card");
    if (!cards.length) return;

    if (disciplineView.hidden || window.innerWidth <= 960) {
      cards.forEach((c) => {
        c.style.transform = "";
        const dim = c.querySelector(".proj-card__dim");
        if (dim) dim.style.opacity = "0";
      });
      return;
    }

    cards.forEach((card, i) => {
      const next = cards[i + 1];
      const dim = card.querySelector(".proj-card__dim");
      if (!next) {
        card.style.transform = "";
        if (dim) dim.style.opacity = "0";
        return;
      }

      const rect = card.getBoundingClientRect();
      const nextRect = next.getBoundingClientRect();
      const overlap = rect.bottom - nextRect.top;
      const progress = Math.max(0, Math.min(1, overlap / Math.max(1, rect.height * 0.92)));

      const scale = 1 - progress * 0.055;
      card.style.transform = progress > 0.002 ? `scale(${scale.toFixed(4)})` : "";
      if (dim) dim.style.opacity = (progress * 0.25).toFixed(3);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (disciplineView.hidden || deckRafQueued) return;
      deckRafQueued = true;
      window.requestAnimationFrame(() => {
        deckRafQueued = false;
        updateProjectDeckStack();
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    if (!disciplineView.hidden) updateProjectDeckStack();
  });

  function openDiscipline(slug, animateRoom) {
    const door = DATA.doors.find((d) => d.slug === slug);
    if (!door) return false;

    homeView.hidden = true;
    disciplineView.hidden = false;
    disciplineView.classList.remove("is-entering-room");
    if (animateRoom) {
      void disciplineView.offsetWidth;
      disciplineView.classList.add("is-entering-room");
    }

    disciplineBadge.textContent = door.title;
    disciplineBadge.style.backgroundColor = door.color;
    disciplineTitle.textContent = door.title;
    disciplineSubtitle.textContent = door.pageSubtitle;
    disciplineDeliverables.innerHTML = door.deliverables
      .map((item) => `<span class="chip-tag">${item}</span>`)
      .join("");

    renderProjectsOrBlank(door);
    setActiveNav({ doorSlug: slug });
    window.scrollTo({ top: 0, behavior: "auto" });
    return true;
  }

  function closeDiscipline(scrollToDoors) {
    disciplineProjects.querySelectorAll("video").forEach((v) => {
      try {
        v.pause();
      } catch (_) {}
    });
    disciplineView.classList.remove("is-entering-room", "has-projects");
    disciplineProjects.querySelectorAll(".proj-card").forEach((c) => {
      c.style.transform = "";
      const dim = c.querySelector(".proj-card__dim");
      if (dim) dim.style.opacity = "0";
    });
    disciplineView.hidden = true;
    homeView.hidden = false;
    setActiveNav({ navKey: "home" });
    if (scrollToDoors) {
      doorsSection?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function enterDoorWithAnimation(slug, unitEl) {
    const door = DATA.doors.find((d) => d.slug === slug);
    if (!door || isDoorTransitioning) return;

    doorCursor.classList.remove("is-visible");
    hideDoorInfo();

    if (prefersReduced() || !doorPortalOverlay) {
      window.location.hash = `#door/${slug}`;
      return;
    }

    isDoorTransitioning = true;

    const rect = unitEl
      ? unitEl.getBoundingClientRect()
      : {
          left: window.innerWidth / 2 - 110,
          top: window.innerHeight / 2 - 220,
          width: 220,
          height: 440,
        };

    doorPortalOverlay.style.setProperty("--portal-x", `${rect.left + rect.width / 2}px`);
    doorPortalOverlay.style.setProperty("--portal-y", `${rect.top + rect.height / 2}px`);
    doorPortalOverlay.style.setProperty("--portal-w", `${Math.max(160, rect.width)}px`);
    doorPortalOverlay.style.setProperty("--portal-h", `${Math.max(300, rect.height)}px`);
    doorPortalOverlay.style.setProperty("--portal-color", door.color);

    if (unitEl) {
      doorsSection.classList.add("is-entering");
      doorsRow.querySelectorAll(".unit").forEach((el) => el.classList.remove("is-opening"));
      unitEl.classList.add("is-opening");
    }

    const swingDelay = unitEl ? 250 : 20;

    window.setTimeout(() => {
      doorPortalOverlay.hidden = false;
      doorPortalOverlay.classList.remove("is-fading", "is-exiting", "is-entering");
      void doorPortalOverlay.offsetWidth;
      doorPortalOverlay.classList.add("is-entering");

      window.setTimeout(() => {
        suppressHashRoute = true;
        window.location.hash = `#door/${slug}`;
        openDiscipline(slug, true);

        doorsSection.classList.remove("is-entering", "focus");
        doorsRow.querySelectorAll(".unit").forEach((el) => el.classList.remove("is-opening", "on"));

        doorPortalOverlay.classList.add("is-fading");

        window.setTimeout(() => {
          doorPortalOverlay.hidden = true;
          doorPortalOverlay.classList.remove("is-entering", "is-fading");
          suppressHashRoute = false;
          isDoorTransitioning = false;
        }, 280);
      }, 520);
    }, swingDelay);
  }

  function exitDoorWithAnimation() {
    if (isDoorTransitioning) return;

    if (prefersReduced() || !doorPortalOverlay) {
      history.replaceState(null, "", "#works");
      closeDiscipline(true);
      return;
    }

    isDoorTransitioning = true;
    doorPortalOverlay.hidden = false;
    doorPortalOverlay.classList.remove("is-entering", "is-fading");
    doorPortalOverlay.classList.add("is-exiting");

    window.setTimeout(() => {
      history.replaceState(null, "", "#works");
      closeDiscipline(true);

      window.setTimeout(() => {
        doorPortalOverlay.hidden = true;
        doorPortalOverlay.classList.remove("is-exiting");
        isDoorTransitioning = false;
      }, 280);
    }, 200);
  }

  /* ------------------------------------------------------------------------
     7. Tools on my desk — Mechanical Keycap Workbench & Studio Tool Tray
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

    sfxToggle?.addEventListener("click", () => {
      sfxEnabled = !sfxEnabled;
      sfxToggle.classList.toggle("is-on", sfxEnabled);
      sfxToggle.setAttribute("aria-pressed", String(sfxEnabled));
      sfxLabel.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
      if (sfxEnabled) playMechanicalClick();
    });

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
      window.setTimeout(() => oledReadout.classList.remove("is-updating"), 120);
    }

    function clearSelection() {
      keycapDeck.querySelectorAll(".keycap-btn").forEach((el) => el.classList.remove("is-active"));
      toolTray.querySelectorAll(".tool-token").forEach((el) => el.classList.remove("is-active"));
    }

    function blurInactiveWorkbenchFocus(nextBtn) {
      const activeEl = document.activeElement;
      if (
        activeEl &&
        activeEl !== nextBtn &&
        (activeEl.classList.contains("keycap-btn") || activeEl.classList.contains("tool-token"))
      ) {
        activeEl.blur();
      }
    }

    function selectLanguage(lang, btn) {
      blurInactiveWorkbenchFocus(btn);
      clearSelection();
      btn.classList.add("is-active", "is-pressed");
      playMechanicalClick();
      updateReadout(lang, true);
      window.setTimeout(() => btn.classList.remove("is-pressed"), 140);
    }

    function selectTool(tool, btn) {
      blurInactiveWorkbenchFocus(btn);
      clearSelection();
      btn.classList.add("is-active");
      playMechanicalClick();
      updateReadout(tool, false);
    }

    const keyMap = new Map();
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
      btn.addEventListener("click", (e) => {
        if (e.detail > 0) btn.blur();
        selectLanguage(lang, btn);
      });
      keycapDeck.appendChild(btn);
      keyMap.set(lang.hotkey, { lang, btn });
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
      btn.addEventListener("click", (e) => {
        if (e.detail > 0) btn.blur();
        selectTool(tool, btn);
      });
      toolTray.appendChild(btn);
    });

    const def = DATA.stack.languages[DATA.stack.languages.length - 1];
    const defEntry = keyMap.get(def.hotkey);
    if (defEntry) {
      defEntry.btn.classList.add("is-active");
      updateReadout(defEntry.lang, true);
    }

    window.addEventListener("keydown", (e) => {
      if (homeView.hidden || !contactModal.hidden || !holoModal.hidden || !resumeModal.hidden) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const match = keyMap.get(e.key);
      if (match) selectLanguage(match.lang, match.btn);
    });
  }

  /* ------------------------------------------------------------------------
     8. My Story — Orbital Canvas + Rolling Odometer + Editorial Chapters
     ------------------------------------------------------------------------ */
  let digitReels = [];

  function initYearReels() {
    storyYear.innerHTML = "";
    digitReels = [];
    for (let i = 0; i < 4; i++) {
      const dg = document.createElement("span");
      dg.className = "dg";
      const reel = document.createElement("span");
      reel.className = "dg__reel";
      for (let d = 0; d <= 9; d++) {
        const s = document.createElement("span");
        s.textContent = String(d);
        reel.appendChild(s);
      }
      dg.appendChild(reel);
      storyYear.appendChild(dg);
      digitReels.push(reel);
    }
  }

  function setYear(yr) {
    const str = String(yr || "2026").padStart(4, "0").slice(0, 4);
    digitReels.forEach((reel, i) => {
      reel.style.setProperty("--d", str[i] || "0");
    });
  }

  function initOrbitalCanvas() {
    if (!storyOrbit) return;
    const ctx = storyOrbit.getContext("2d");
    let angle = 0;

    function drawOrbit() {
      const rect = storyOrbit.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (rect.width > 0 && rect.height > 0) {
        const w = Math.round(rect.width);
        const h = Math.round(rect.height);
        if (storyOrbit.width !== w * dpr || storyOrbit.height !== h * dpr) {
          storyOrbit.width = w * dpr;
          storyOrbit.height = h * dpr;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.46;
        const cy = h * 0.5;
        const isDark = htmlEl.getAttribute("data-mode") === "dark";
        const strokeCol = isDark ? "rgba(232,228,224,0.08)" : "rgba(26,24,24,0.07)";

        [95, 145, 200, 260].forEach((r, idx) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle * (idx % 2 === 0 ? 1 : -0.7));
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 7]);
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = isDark ? "rgba(232,228,224,0.22)" : "rgba(26,24,24,0.18)";
          ctx.beginPath();
          ctx.arc(r, 0, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      if (!prefersReduced()) {
        angle += 0.0022;
        window.requestAnimationFrame(drawOrbit);
      }
    }

    window.requestAnimationFrame(drawOrbit);
  }

  function initTimeline() {
    initYearReels();
    initOrbitalCanvas();

    storyChapters.innerHTML = "";
    DATA.story.forEach((chapter, idx) => {
      const article = document.createElement("article");
      article.className = "ch" + (idx === 0 ? " on" : "");
      article.innerHTML = `
        <span class="ch__date">${chapter.dateRange}</span>
        <h3 class="ch__title">${chapter.title}</h3>
        <p class="ch__org">${chapter.org}</p>
        <ul class="ch__bullets">
          ${chapter.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      `;
      storyChapters.appendChild(article);
    });

    bioNoteEyebrow.textContent = DATA.bioNote.eyebrow;
    bioNoteText.textContent = DATA.bioNote.text;

    const chapters = Array.from(storyChapters.querySelectorAll(".ch"));
    const total = DATA.story.length;

    function activateChapter(idx) {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      const item = DATA.story[clamped];

      setYear(item.year);
      storyWhen.textContent = item.dateRange;
      storyCounter.textContent = `${String(clamped + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      const progress = (clamped + 1) / total;
      storyBarFill.style.width = `${progress * 100}%`;
      storyDialSvg?.style.setProperty("--p", String(progress));

      storySection.classList.toggle("is-now", Boolean(item.isNow));
      storySection.style.setProperty("--amb-1", item.glowRgb);
      storySection.style.setProperty("--amb-2", item.glowRgbAlt);

      chapters.forEach((el, i) => el.classList.toggle("on", i === clamped));
    }

    activateChapter(0);

    let scrollTicking = false;
    function syncTimelineScroll() {
      scrollTicking = false;
      if (homeView.hidden) return;
      const anchorY = window.innerHeight * 0.44;
      let bestIdx = 0;
      let bestDist = Infinity;

      chapters.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.35;
        const dist = Math.abs(center - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      activateChapter(bestIdx);
    }

    syncTimelineScroll();
    window.addEventListener("resize", syncTimelineScroll);

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(syncTimelineScroll);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     9. Hold-to-Confirm Contact Dialog, Back-to-Top Ring & Routing
     ------------------------------------------------------------------------ */
  function initContactModal() {
    if (!contactModal) return;
    if (modalEmailText) modalEmailText.textContent = DATA.identity.email;

    const HOLD_DURATION_MS = 750;
    const holdControllers = [];

    function resetHoldBtn(state) {
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      if (state.resetTimer) {
        window.clearTimeout(state.resetTimer);
        state.resetTimer = 0;
      }
      state.active = false;
      state.confirmed = false;
      state.btn.classList.remove("is-holding", "is-half", "is-confirmed");
      state.fill.style.transition = "transform 0.22s ease";
      state.fill.style.transform = "scaleX(0)";
      state.label.textContent = state.defaultLabel;
    }

    function cancelAllHolds() {
      holdControllers.forEach((st) => resetHoldBtn(st));
    }

    contactModal.querySelectorAll(".hold-btn").forEach((btn) => {
      const fill = btn.querySelector(".hold-btn__fill");
      const label = btn.querySelector(".hold-btn__text");
      const url = btn.dataset.holdUrl || "";
      const mode = btn.dataset.holdMode || "external";
      const defaultLabel = btn.dataset.holdLabel || "Hold to open";

      const state = {
        btn,
        fill,
        label,
        url,
        mode,
        defaultLabel,
        rafId: 0,
        resetTimer: 0,
        startTime: 0,
        active: false,
        confirmed: false,
      };
      holdControllers.push(state);

      const completeHold = () => {
        state.active = false;
        state.confirmed = true;
        if (state.rafId) {
          window.cancelAnimationFrame(state.rafId);
          state.rafId = 0;
        }
        fill.style.transition = "transform 0.08s linear";
        fill.style.transform = "scaleX(1)";
        btn.classList.remove("is-holding");
        btn.classList.add("is-half", "is-confirmed");
        label.textContent = mode === "mailto" ? "Opening mail…" : "Opening ↗";

        if (mode === "mailto") {
          window.location.href = url;
        } else if (url) {
          window.open(url, "_blank", "noopener,noreferrer");
        }

        state.resetTimer = window.setTimeout(() => resetHoldBtn(state), 1300);
      };

      const tick = (now) => {
        if (!state.active) return;
        const progress = Math.min(1, (now - state.startTime) / HOLD_DURATION_MS);
        fill.style.transform = `scaleX(${progress.toFixed(4)})`;
        btn.classList.toggle("is-half", progress >= 0.48);

        if (progress >= 1) {
          completeHold();
          return;
        }
        state.rafId = window.requestAnimationFrame(tick);
      };

      const startHold = () => {
        if (state.active || state.confirmed) return;
        if (state.resetTimer) {
          window.clearTimeout(state.resetTimer);
          state.resetTimer = 0;
        }
        state.active = true;
        state.startTime = performance.now();
        fill.style.transition = "none";
        btn.classList.add("is-holding");
        label.textContent = "Keep holding…";
        state.rafId = window.requestAnimationFrame(tick);
      };

      const cancelHold = () => {
        if (!state.active || state.confirmed) return;
        resetHoldBtn(state);
      };

      btn.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        startHold();
      });
      btn.addEventListener("pointerup", cancelHold);
      btn.addEventListener("pointerleave", cancelHold);
      btn.addEventListener("pointercancel", cancelHold);
      btn.addEventListener("contextmenu", (e) => e.preventDefault());

      btn.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      });
      btn.addEventListener("keyup", (e) => {
        if (e.key === "Enter" || e.key === " ") cancelHold();
      });
      btn.addEventListener("blur", cancelHold);
    });

    const contactTitleEl = document.getElementById("contactModalTitle");
    const contactTypewriterEl = document.getElementById("contactTypewriter");
    const TYPEWRITER_PHRASES = ["Let's Connect", "Let's Rock", "Let's Build"];
    let twTimer = 0;
    let twRunning = false;
    let twPhraseIdx = 0;
    let twCharIdx = 0;
    let twDeleting = false;

    function stopTypewriter() {
      if (twTimer) {
        window.clearTimeout(twTimer);
        twTimer = 0;
      }
      twRunning = false;
      contactTitleEl?.classList.remove("is-typing");
    }

    function stepTypewriter() {
      if (!twRunning || contactModal.hidden || !contactTypewriterEl) return;
      const phrase = TYPEWRITER_PHRASES[twPhraseIdx];

      if (!twDeleting) {
        twCharIdx += 1;
        contactTypewriterEl.textContent = phrase.slice(0, twCharIdx);
        if (twCharIdx < phrase.length) {
          contactTitleEl?.classList.add("is-typing");
          twTimer = window.setTimeout(stepTypewriter, 70 + Math.floor(Math.random() * 42));
        } else {
          contactTitleEl?.classList.remove("is-typing");
          twDeleting = true;
          twTimer = window.setTimeout(stepTypewriter, 1350);
        }
      } else {
        twCharIdx -= 1;
        contactTypewriterEl.textContent = phrase.slice(0, twCharIdx);
        if (twCharIdx > 0) {
          contactTitleEl?.classList.add("is-typing");
          twTimer = window.setTimeout(stepTypewriter, 42 + Math.floor(Math.random() * 18));
        } else {
          contactTitleEl?.classList.remove("is-typing");
          twDeleting = false;
          twPhraseIdx = (twPhraseIdx + 1) % TYPEWRITER_PHRASES.length;
          twTimer = window.setTimeout(stepTypewriter, 320);
        }
      }
    }

    function startTypewriter() {
      stopTypewriter();
      if (!contactTypewriterEl) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        contactTypewriterEl.textContent = "Let's Connect";
        return;
      }
      twRunning = true;
      twPhraseIdx = 0;
      twCharIdx = 0;
      twDeleting = false;
      contactTypewriterEl.textContent = "";
      twTimer = window.setTimeout(stepTypewriter, 180);
    }

    const open = (e) => {
      if (e && e.detail > 0 && e.currentTarget?.blur) e.currentTarget.blur();
      cancelAllHolds();
      contactModal.hidden = false;
      document.body.style.overflow = "hidden";
      startTypewriter();
    };

    const close = () => {
      stopTypewriter();
      cancelAllHolds();
      contactModal.hidden = true;
      document.body.style.overflow = "";
    };

    document.querySelectorAll("[data-open-contact]").forEach((btn) => {
      btn.addEventListener("click", open);
    });

    closeContactModal?.addEventListener("click", close);
    contactModal.addEventListener("click", (e) => {
      if (e.target === contactModal) close();
    });

    copyEmailBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.identity.email);
        copyEmailBtn.textContent = "Copied!";
      } catch (_) {
        copyEmailBtn.textContent = "Copied!";
      }
      window.setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !contactModal.hidden) close();
    });
  }

  function initToTop() {
    const circumference = 2 * Math.PI * 21;
    const footerEl = document.querySelector(".sf");

    const scrollTop = () => {
      if (disciplineView.hidden) {
        navSpyLockUntil = performance.now() + 800;
        setActiveNav({ navKey: "home" });
        if (window.location.hash !== "#home") {
          history.replaceState(null, "", "#home");
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    toTopBtn.addEventListener("click", scrollTop);
    footerTopBtn?.addEventListener("click", scrollTop);

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, y / max));

        toTopBtn.classList.toggle("is-visible", y > 260);
        toTopArc.style.strokeDashoffset = String(circumference * (1 - pct));

        if (footerEl) {
          const footerTop = footerEl.getBoundingClientRect().top;
          toTopBtn.setAttribute("data-on", footerTop < window.innerHeight - 36 ? "dark" : "light");
        } else {
          toTopBtn.setAttribute("data-on", "light");
        }
      },
      { passive: true }
    );
  }

  function setActiveNav({ navKey, doorSlug }) {
    document.querySelectorAll(".nav__link").forEach((link) => {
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

    if (hash === "#contact") {
      navSpyLockUntil = performance.now() + 800;
      setActiveNav({ navKey: "contact" });
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (!disciplineView.hidden) closeDiscipline(false);

    if (hash === "#stack") {
      navSpyLockUntil = performance.now() + 800;
      setActiveNav({ navKey: "stack" });
      document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
    } else if (hash === "#about") {
      navSpyLockUntil = performance.now() + 800;
      setActiveNav({ navKey: "story" });
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    } else if (hash === "#works") {
      navSpyLockUntil = performance.now() + 800;
      setActiveNav({ navKey: "skills" });
      document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navSpyLockUntil = performance.now() + 800;
      setActiveNav({ navKey: "home" });
      if (hash === "#home" && window.scrollY > 20) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }

  function initRouting() {
    backToDoorsBtn.addEventListener("click", exitDoorWithAnimation);

    document.querySelectorAll("[data-door]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const slug = link.dataset.door;
        if (!slug) return;
        e.preventDefault();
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

    document.querySelectorAll('a[href^="#"]:not([data-door])').forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetHash = link.getAttribute("href");
        if (!targetHash || targetHash === "#") return;
        e.preventDefault();
        if (window.location.hash !== targetHash) {
          history.replaceState(null, "", targetHash);
        }
        handleRoute();
      });
    });

    window.addEventListener("hashchange", handleRoute);
    handleRoute();
  }

  function hydrateIdentity() {
    document.getElementById("heroStatusBadge").textContent = DATA.identity.statusBadge;
    document.getElementById("heroName").textContent = DATA.identity.name;
    document.getElementById("heroAvailability").textContent = DATA.identity.availability;
    document.getElementById("heroLocation").textContent = DATA.identity.location;
    const heroPortrait = document.getElementById("heroPortrait");
    if (heroPortrait && heroPortrait.getAttribute("src") !== DATA.identity.portrait) {
      heroPortrait.src = DATA.identity.portrait;
    }
    const colorPortrait = document.getElementById("heroPortraitColor");
    if (colorPortrait && colorPortrait.getAttribute("src") !== DATA.identity.portrait) {
      colorPortrait.src = DATA.identity.portrait;
    }
  }

  initLoader();
  hydrateIdentity();
  initHeader();
  initPullCord();
  initFlipCalendar();
  initHoloCard();
  initResumeModal();
  initDoors();
  initWorkbench();
  initTimeline();
  initContactModal();
  initToTop();
  initRouting();
})();
