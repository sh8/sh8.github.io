/**
 * Shun Iwase — Precision Engineering / Hardware Spec Sheet
 * Viewport-gated demo videos, fullscreen media inspector, 14-work filterable
 * publications index, and standalone research project page router
 * (#/zerograsp, #/oct_mae, #/relightable_hands, #/repose).
 */

import { PUBLICATIONS } from "./data.js?v=7";
import { initProjectRouter } from "./projects.js?v=7";

const prefersReducedMotion = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lastFocusedBeforeModal = null;
let homeVideos = [];
let homeVideoObserver = null;
let inProjectView = false;

function announce(message) {
  const live = document.getElementById("live-status");
  if (!live) return;
  live.textContent = "";
  window.requestAnimationFrame(() => {
    live.textContent = message;
  });
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to textarea fallback
    }
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/* ==========================================================================
   1. Viewport-Gated Demo Videos & Manual Play/Pause
   ========================================================================== */

function hydrateVideo(video) {
  if (!video.getAttribute("src") && video.dataset.src) {
    video.src = video.dataset.src;
    video.load();
  }
}

function setVideoButtonState(video, playing) {
  const stage = video.closest(".sys-stage");
  const btn = stage ? stage.querySelector("[data-video-toggle]") : null;
  if (!btn) return;
  btn.dataset.playing = String(playing);
  btn.textContent = playing ? "PAUSE" : "PLAY";
  btn.setAttribute(
    "aria-label",
    playing ? "Pause demo video" : "Play demo video"
  );
}

function pauseAllHomeVideos() {
  homeVideos.forEach((video) => {
    if (!video.paused) {
      video.pause();
    }
  });
}

function observeHomeVideos() {
  if (!homeVideos.length) return;
  const reduced = prefersReducedMotion();

  if (homeVideoObserver) {
    homeVideoObserver.disconnect();
    homeVideoObserver = null;
  }

  if (typeof IntersectionObserver !== "function") {
    if (!reduced && !inProjectView) {
      homeVideos.forEach((video) => {
        if (video.dataset.userPaused !== "true") {
          hydrateVideo(video);
          video.play().catch(() => {});
        }
      });
    }
    return;
  }

  homeVideoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (inProjectView) {
          if (!video.paused) video.pause();
          return;
        }
        if (entry.isIntersecting) {
          if (!reduced && video.dataset.userPaused !== "true") {
            hydrateVideo(video);
            video.play().catch(() => {});
          }
        } else if (!video.paused) {
          video.pause();
        }
      });
    },
    { rootMargin: "120px 0px", threshold: 0.15 }
  );

  homeVideos.forEach((video) => homeVideoObserver.observe(video));
}

function initDemoVideos() {
  homeVideos = Array.from(document.querySelectorAll(".sys-video"));
  if (!homeVideos.length) return;

  homeVideos.forEach((video) => {
    video.dataset.userPaused = "false";

    video.addEventListener("play", () => setVideoButtonState(video, true));
    video.addEventListener("pause", () => setVideoButtonState(video, false));

    const stage = video.closest(".sys-stage");
    const toggleBtn = stage ? stage.querySelector("[data-video-toggle]") : null;
    if (toggleBtn) {
      toggleBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        hydrateVideo(video);
        if (video.paused) {
          video.dataset.userPaused = "false";
          video.play().catch(() => {});
        } else {
          video.dataset.userPaused = "true";
          video.pause();
        }
      });
    }
  });

  observeHomeVideos();
}

/* ==========================================================================
   2. Click-to-Expand Inspection Lightbox
   ========================================================================== */

function closeInspectModal() {
  const backdrop = document.getElementById("inspect-modal");
  const stage = document.getElementById("inspect-stage");
  if (!backdrop || backdrop.hidden) return;

  if (stage) {
    stage.querySelectorAll("video").forEach((v) => v.pause());
    stage.innerHTML = "";
  }

  backdrop.hidden = true;
  document.body.classList.remove("modal-open");

  if (
    lastFocusedBeforeModal &&
    typeof lastFocusedBeforeModal.focus === "function" &&
    !inProjectView
  ) {
    lastFocusedBeforeModal.focus();
  }
  lastFocusedBeforeModal = null;
}

function openInspectModal(stageEl) {
  const backdrop = document.getElementById("inspect-modal");
  const specEl = document.getElementById("inspect-spec");
  const stage = document.getElementById("inspect-stage");
  const titleEl = document.getElementById("inspect-title");
  const captionEl = document.getElementById("inspect-caption");
  const actionsEl = document.getElementById("inspect-actions");
  const closeBtn = document.getElementById("inspect-close");

  if (!backdrop || !stage) return;

  lastFocusedBeforeModal = document.activeElement;

  const type = stageEl.dataset.inspectType;
  const src = stageEl.dataset.inspectSrc;
  const poster = stageEl.dataset.inspectPoster;
  const alt = stageEl.dataset.inspectAlt || stageEl.dataset.inspectTitle || "";
  const title = stageEl.dataset.inspectTitle || "";
  const spec = stageEl.dataset.inspectSpec || "";
  const caption = stageEl.dataset.inspectCaption || "";
  const route = stageEl.dataset.inspectRoute || "";

  specEl.textContent = spec;
  titleEl.textContent = title;
  captionEl.textContent = caption;

  stage.innerHTML = "";
  stage.classList.toggle("inspect-stage--plate", type === "image");

  if (type === "video") {
    const video = document.createElement("video");
    video.src = src;
    if (poster) video.poster = poster;
    video.controls = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = !prefersReducedMotion();
    stage.appendChild(video);
    if (!prefersReducedMotion()) {
      video.play().catch(() => {});
    }
  } else {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    stage.appendChild(img);
  }

  actionsEl.innerHTML = "";
  if (route) {
    const projectLink = document.createElement("a");
    projectLink.className = "action-link action-link--primary";
    projectLink.href = route;
    projectLink.textContent = "OPEN PROJECT PAGE";
    projectLink.addEventListener("click", () => {
      closeInspectModal();
    });
    actionsEl.appendChild(projectLink);
  }

  backdrop.hidden = false;
  document.body.classList.add("modal-open");
  if (closeBtn) closeBtn.focus();
}

function initInspectLightbox() {
  const stages = document.querySelectorAll(".sys-stage[data-inspect-src]");
  stages.forEach((stageEl) => {
    stageEl.addEventListener("click", (event) => {
      if (event.target.closest("[data-video-toggle]")) return;
      openInspectModal(stageEl);
    });

    const inspectBtn = stageEl.querySelector("[data-open-inspect]");
    if (inspectBtn) {
      inspectBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        openInspectModal(stageEl);
      });
    }
  });

  const backdrop = document.getElementById("inspect-modal");
  const closeBtn = document.getElementById("inspect-close");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeInspectModal);
  }
  if (backdrop) {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeInspectModal();
    });
  }
}

/* ==========================================================================
   3. Full 14-Work Publications Technical Index & Filter Tabs
   ========================================================================== */

const INITIAL_PUB_COUNT = 5;
let activePubFilter = "all";
let pubsExpanded = false;

function matchesFilter(pub, filter) {
  if (filter === "robotics") return pub.category === "robotics";
  if (filter === "vision") return pub.category === "vision";
  return true;
}

function renderAuthorList(authorsText) {
  const el = document.createElement("p");
  el.className = "pub-authors";

  const parts = String(authorsText || "").split(/(Shun Iwase\*?)/g);
  parts.forEach((part) => {
    if (!part) return;
    if (/^Shun Iwase\*?$/.test(part)) {
      const strong = document.createElement("strong");
      strong.textContent = part;
      el.appendChild(strong);
    } else {
      el.appendChild(document.createTextNode(part));
    }
  });

  return el;
}

function renderPublications(filter = activePubFilter, expanded = pubsExpanded) {
  const list = document.getElementById("publications-list");
  if (!list) return;

  activePubFilter = filter;
  pubsExpanded = expanded;

  const filtered = PUBLICATIONS.filter((pub) => matchesFilter(pub, filter));
  const hasOverflow = filtered.length > INITIAL_PUB_COUNT;
  const visible =
    expanded || !hasOverflow ? filtered : filtered.slice(0, INITIAL_PUB_COUNT);

  const frag = document.createDocumentFragment();

  visible.forEach((pub, index) => {
    const li = document.createElement("li");
    li.className = "pub-row";

    const idxSpan = document.createElement("span");
    idxSpan.className = "pub-idx";
    idxSpan.textContent = String(index + 1).padStart(2, "0");

    const yearSpan = document.createElement("span");
    yearSpan.className = "pub-year";
    yearSpan.textContent = pub.year;

    const mainDiv = document.createElement("div");
    mainDiv.className = "pub-main";

    const titleEl = document.createElement("div");
    titleEl.className = "pub-title";
    titleEl.textContent = pub.title;

    if (pub.subtitle) {
      const subSpan = document.createElement("span");
      subSpan.className = "pub-subtitle";
      subSpan.textContent = pub.subtitle;
      titleEl.appendChild(subSpan);
    }

    mainDiv.appendChild(titleEl);
    if (pub.authors) {
      mainDiv.appendChild(renderAuthorList(pub.authors));
    }

    const venueDiv = document.createElement("div");
    venueDiv.className = "pub-venue";
    venueDiv.textContent = pub.venue;

    const linksDiv = document.createElement("div");
    linksDiv.className = "pub-links";

    if (pub.links && pub.links.length > 0) {
      pub.links.forEach((link) => {
        const a = document.createElement("a");
        a.className = link.internal ? "pub-link pub-link--details" : "pub-link";
        a.href = link.url;
        a.textContent = link.label;
        if (!link.internal) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        linksDiv.appendChild(a);
      });
    } else if (pub.note) {
      const noteBadge = document.createElement("span");
      noteBadge.className = "pub-note-badge nowrap";
      noteBadge.textContent = pub.note;
      linksDiv.appendChild(noteBadge);
    }

    li.appendChild(idxSpan);
    li.appendChild(yearSpan);
    li.appendChild(mainDiv);
    li.appendChild(venueDiv);
    li.appendChild(linksDiv);
    frag.appendChild(li);
  });

  list.innerHTML = "";
  list.appendChild(frag);

  const toggleWrap = document.getElementById("publications-toggle-wrap");
  const toggleBtn = document.getElementById("publications-toggle");
  if (toggleWrap && toggleBtn) {
    if (!hasOverflow) {
      toggleWrap.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
    } else {
      const remaining = filtered.length - INITIAL_PUB_COUNT;
      toggleWrap.hidden = false;
      toggleBtn.setAttribute("aria-expanded", String(expanded));
      toggleBtn.textContent = expanded
        ? "SHOW LESS ↑"
        : `SHOW MORE (+${remaining}) ↓`;
    }
  }
}

function initPublicationIndex() {
  const buttons = Array.from(document.querySelectorAll("[data-pub-filter]"));
  const toggleBtn = document.getElementById("publications-toggle");
  const expandTriggers = Array.from(
    document.querySelectorAll("[data-expand-publications]")
  );

  renderPublications("all", false);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.pubFilter || "all";
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
      renderPublications(filter, false);
      announce(`Showing ${btn.textContent.trim()} publications.`);
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const nextExpanded = !pubsExpanded;
      renderPublications(activePubFilter, nextExpanded);
      const count = document.querySelectorAll("#publications-list .pub-row").length;
      announce(
        nextExpanded
          ? `Expanded to show all ${count} publications.`
          : `Collapsed to show first ${count} publications.`
      );
    });
  }

  expandTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.pubFilter === "all"))
      );
      renderPublications("all", true);
      announce(`Showing all ${PUBLICATIONS.length} publications.`);
    });
  });
}

/* ==========================================================================
   4. Global Keyboard Handling (Escape dismiss for lightbox)
   ========================================================================== */

function initKeyboardShortcuts() {
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const inspectModal = document.getElementById("inspect-modal");
    if (inspectModal && !inspectModal.hidden) {
      event.preventDefault();
      closeInspectModal();
    }
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initDemoVideos();
  initInspectLightbox();
  initPublicationIndex();
  initKeyboardShortcuts();

  initProjectRouter({
    onEnterProject: () => {
      inProjectView = true;
      closeInspectModal();
      pauseAllHomeVideos();
    },
    onLeaveProject: () => {
      inProjectView = false;
      observeHomeVideos();
    },
    announce,
    copyText,
  });
});
