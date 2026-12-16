/**
 * Standalone full research project page SPA router for Shun Iwase.
 * Routes:
 *   #/zerograsp
 *   #/oct_mae
 *   #/relightable_hands
 *   #/repose
 */

import { SITE_CONFIG } from "./data.js?v=7";
import { PROJECT_PAGES, PROJECT_ORDER } from "./projects-data.js?v=7";

const prefersReducedMotion = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function parseProjectSlug(hash) {
  const cleaned = (hash || "")
    .replace(/^#\/?/, "")
    .replace(/\/+$/, "")
    .toLowerCase();
  return Object.prototype.hasOwnProperty.call(PROJECT_PAGES, cleaned)
    ? cleaned
    : null;
}

function createIconSvg(kind) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.classList.add("project-btn-icon");

  const path = document.createElementNS(ns, "path");
  if (kind === "paper") {
    path.setAttribute(
      "d",
      "M4 2.25h5.25L12.5 5.5v8.25a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75V3A.75.75 0 0 1 4 2.25Z"
    );
    const fold = document.createElementNS(ns, "path");
    fold.setAttribute("d", "M9 2.5v3.25h3.25M5.5 8.5h5M5.5 11h3.5");
    svg.append(path, fold);
  } else if (kind === "code") {
    path.setAttribute(
      "d",
      "M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M8.75 3.5l-1.5 9"
    );
    svg.append(path);
  } else if (kind === "video") {
    path.setAttribute("d", "M5.25 3.75 12.25 8l-7 4.25V3.75Z");
    svg.append(path);
  } else {
    path.setAttribute("d", "M6 3.5h6.5V10M12.5 3.5 4.5 11.5");
    svg.append(path);
  }
  return svg;
}

function renderParagraphWithLinks(text, inlineLinks) {
  const p = document.createElement("p");
  p.className = "project-paragraph";

  if (!inlineLinks || inlineLinks.length === 0) {
    p.textContent = text;
    return p;
  }

  let remaining = text;
  inlineLinks.forEach((linkDef) => {
    const idx = remaining.indexOf(linkDef.text);
    if (idx === -1) return;
    if (idx > 0) {
      p.appendChild(document.createTextNode(remaining.slice(0, idx)));
    }
    const a = document.createElement("a");
    a.className = "inline-spec-link";
    a.href = linkDef.href;
    a.textContent = linkDef.text;
    if (!linkDef.internal) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    p.appendChild(a);
    remaining = remaining.slice(idx + linkDef.text.length);
  });

  if (remaining) {
    p.appendChild(document.createTextNode(remaining));
  }
  return p;
}

function renderImageFigure(block, fallbackAlt, extraClass = "") {
  const figure = document.createElement("figure");
  figure.className = `project-figure${extraClass ? ` ${extraClass}` : ""}`;

  const frame = document.createElement("div");
  frame.className = block.needsLightSurface
    ? "project-figure-frame project-figure-frame--plate"
    : "project-figure-frame";

  const img = document.createElement("img");
  img.src = block.src;
  img.alt = block.alt || fallbackAlt;
  if (block.width) img.width = block.width;
  if (block.height) img.height = block.height;
  img.decoding = "async";
  if (extraClass !== "project-figure--teaser") {
    img.loading = "lazy";
  }

  frame.appendChild(img);
  figure.appendChild(frame);

  if (block.caption) {
    const cap = document.createElement("figcaption");
    cap.className = "project-figcaption";
    cap.textContent = block.caption;
    figure.appendChild(cap);
  }

  return figure;
}

function renderVideoFigure(block, fallbackLabel) {
  const figure = document.createElement("figure");
  figure.className = "project-figure";

  const frame = document.createElement("div");
  frame.className = "project-figure-frame project-figure-frame--video";

  const video = document.createElement("video");
  video.className = "project-video";
  video.src = block.src;
  if (block.poster) video.poster = block.poster;
  video.controls = block.controls !== false;
  video.muted = true;
  video.loop = block.loop !== false;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("aria-label", block.ariaLabel || fallbackLabel);
  if (block.autoplay !== false && !prefersReducedMotion()) {
    video.dataset.autoObserve = "true";
  }

  // Track user-initiated pause vs programmatic IntersectionObserver pause
  video.addEventListener("pause", () => {
    if (video.dataset.programmaticPause === "true") {
      delete video.dataset.programmaticPause;
    } else {
      video.dataset.userPaused = "true";
    }
  });
  video.addEventListener("play", () => {
    delete video.dataset.userPaused;
  });

  frame.appendChild(video);
  figure.appendChild(frame);

  if (block.caption) {
    const cap = document.createElement("figcaption");
    cap.className = "project-figcaption";
    cap.textContent = block.caption;
    figure.appendChild(cap);
  }

  return figure;
}

function renderYouTubeEmbed(block, projectTitle) {
  const wrap = document.createElement("div");
  wrap.className = "project-embed-wrap";

  const frame = document.createElement("div");
  frame.className = "project-embed";

  const iframe = document.createElement("iframe");
  iframe.src = block.embedUrl;
  iframe.title = block.title || `${projectTitle} — Full Presentation`;
  iframe.loading = "lazy";
  iframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  );
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  iframe.allowFullscreen = true;

  frame.appendChild(iframe);
  wrap.appendChild(frame);

  if (block.watchUrl) {
    const note = document.createElement("p");
    note.className = "project-embed-note";
    const a = document.createElement("a");
    a.className = "spec-link";
    a.href = block.watchUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "WATCH ON YOUTUBE ↗";
    note.appendChild(a);
    wrap.appendChild(note);
  }

  return wrap;
}

export function initProjectRouter({
  onEnterProject,
  onLeaveProject,
  announce,
  copyText,
}) {
  const portfolioView = document.getElementById("portfolio-view");
  const projectView = document.getElementById("project-view");
  if (!portfolioView || !projectView) return;

  let activeSlug = null;
  let videoObserver = null;
  let savedHomeScrollY = 0;

  function disposeProjectMedia() {
    if (videoObserver) {
      videoObserver.disconnect();
      videoObserver = null;
    }
    projectView.querySelectorAll("video").forEach((vid) => {
      vid.dataset.programmaticPause = "true";
      vid.pause();
    });
  }

  function observeProjectVideos() {
    const videos = Array.from(
      projectView.querySelectorAll('video[data-auto-observe="true"]')
    );
    if (videos.length === 0 || prefersReducedMotion()) return;

    if ("IntersectionObserver" in window) {
      videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (entry.isIntersecting) {
              if (vid.dataset.userPaused === "true") return;
              const p = vid.play();
              if (p && typeof p.catch === "function") p.catch(() => {});
            } else if (!vid.paused) {
              vid.dataset.programmaticPause = "true";
              vid.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      videos.forEach((vid) => videoObserver.observe(vid));
    }
  }

  function navigateHome({ scrollTop = true } = {}) {
    window.history.pushState(
      null,
      "",
      window.location.pathname + window.location.search
    );
    exitProjectView({ restoreScroll: !scrollTop });
    if (scrollTop) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  }

  function scrollToProjectSection(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }

  function renderProject(slug) {
    const project = PROJECT_PAGES[slug];
    if (!project) return;

    disposeProjectMedia();
    projectView.innerHTML = "";

    /* 1. Sticky Precision Top Bar */
    const topbar = document.createElement("header");
    topbar.className = "project-topbar";

    const topbarInner = document.createElement("div");
    topbarInner.className = "project-container project-topbar-inner";

    const backBtn = document.createElement("a");
    backBtn.className = "project-back-link";
    backBtn.href = window.location.pathname + window.location.search;
    backBtn.innerHTML =
      '<span class="brand-dot" aria-hidden="true"></span><span aria-hidden="true">←</span> Back';
    backBtn.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      navigateHome({ scrollTop: true });
    });

    const topbarNav = document.createElement("nav");
    topbarNav.className = "project-topbar-nav";
    topbarNav.setAttribute("aria-label", "Project quick links");

    const abstractJump = document.createElement("button");
    abstractJump.type = "button";
    abstractJump.className = "project-topbar-jump";
    abstractJump.textContent = "ABSTRACT";
    abstractJump.addEventListener("click", () =>
      scrollToProjectSection("project-sec-abstract")
    );

    const bibtexJump = document.createElement("button");
    bibtexJump.type = "button";
    bibtexJump.className = "project-topbar-jump";
    bibtexJump.textContent = "BIBTEX";
    bibtexJump.addEventListener("click", () =>
      scrollToProjectSection("project-sec-bibtex")
    );

    topbarNav.append(abstractJump, bibtexJump);

    if (project.buttons && project.buttons.length > 0) {
      const divider = document.createElement("span");
      divider.className = "project-topbar-sep";
      divider.setAttribute("aria-hidden", "true");
      divider.textContent = "·";
      topbarNav.appendChild(divider);

      project.buttons.slice(0, 2).forEach((btn) => {
        const ext = document.createElement("a");
        ext.className = "project-topbar-ext";
        ext.href = btn.url;
        ext.target = "_blank";
        ext.rel = "noopener noreferrer";
        ext.textContent =
          btn.kind === "code" ? "CODE ↗" : `${btn.label.toUpperCase()} ↗`;
        topbarNav.appendChild(ext);
      });
    }

    topbarInner.append(backBtn, topbarNav);
    topbar.appendChild(topbarInner);
    projectView.appendChild(topbar);

    /* 2. Main Article Sheet Container */
    const main = document.createElement("main");
    main.className = "project-main";

    const outerWrap = document.createElement("div");
    outerWrap.className = "project-container";

    const sheet = document.createElement("article");
    sheet.className = "project-sheet reg-frame";

    const bodyWrap = document.createElement("div");
    bodyWrap.className = "project-sheet-body";

    /* 2a. Paper Hero Header */
    const hero = document.createElement("header");
    hero.className = "project-hero";

    const eyebrow = document.createElement("p");
    eyebrow.className = "project-eyebrow";
    eyebrow.textContent = project.venue;

    const h1 = document.createElement("h1");
    h1.className = "project-title";
    h1.tabIndex = -1;
    h1.textContent = project.title;

    // Authors list
    const authorsEl = document.createElement("div");
    authorsEl.className = "project-authors";
    authorsEl.setAttribute("aria-label", "Authors");

    project.authors.forEach((author, idx) => {
      const span = document.createElement("span");
      span.className = "project-author";

      if (author.isSelf) {
        const selfLink = document.createElement("a");
        selfLink.className = "project-author-link project-author-link--self";
        selfLink.href = window.location.pathname + window.location.search;
        selfLink.textContent = author.name;
        selfLink.addEventListener("click", (event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
          }
          event.preventDefault();
          navigateHome({ scrollTop: true });
        });
        span.appendChild(selfLink);
      } else if (author.url) {
        const a = document.createElement("a");
        a.className = "project-author-link";
        a.href = author.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = author.name;
        span.appendChild(a);
      } else {
        const nameSpan = document.createElement("span");
        nameSpan.className = "project-author-plain";
        nameSpan.textContent = author.name;
        span.appendChild(nameSpan);
      }

      const supParts = [];
      if (author.affiliations && author.affiliations.length > 0) {
        supParts.push(author.affiliations.join(","));
      }
      if (author.equalContribution) {
        supParts.push("*");
      }
      if (supParts.length > 0) {
        const sup = document.createElement("sup");
        sup.className = "project-sup";
        sup.textContent = supParts.join("");
        span.appendChild(sup);
      }

      if (idx < project.authors.length - 1) {
        span.appendChild(document.createTextNode(","));
      }
      authorsEl.appendChild(span);
    });

    // Affiliations row
    const affEl = document.createElement("div");
    affEl.className = "project-affiliations";
    project.affiliations.forEach((aff) => {
      const item = document.createElement("span");
      item.className = "project-affiliation";
      if (aff.id) {
        const sup = document.createElement("sup");
        sup.className = "project-sup";
        sup.textContent = aff.id;
        item.appendChild(sup);
      }
      item.appendChild(document.createTextNode(aff.name));
      affEl.appendChild(item);
    });

    hero.append(eyebrow, h1, authorsEl, affEl);

    if (project.equalContributionNote) {
      const note = document.createElement("p");
      note.className = "project-equal-note";
      note.textContent = project.equalContributionNote;
      hero.appendChild(note);
    }

    // Action Buttons
    if (project.buttons && project.buttons.length > 0) {
      const actions = document.createElement("div");
      actions.className = "project-actions";

      project.buttons.forEach((btn, idx) => {
        const a = document.createElement("a");
        a.className =
          idx === 0
            ? "project-btn project-btn--primary"
            : "project-btn project-btn--secondary";
        a.href = btn.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.append(
          createIconSvg(btn.kind),
          document.createTextNode(btn.label.toUpperCase())
        );
        actions.appendChild(a);
      });

      hero.appendChild(actions);
    }

    bodyWrap.appendChild(hero);

    /* 2b. Teaser Figure (if present) */
    if (project.teaser && project.teaser.media) {
      const teaserWrap = document.createElement("section");
      teaserWrap.className = "project-teaser";
      teaserWrap.setAttribute("aria-label", "Project overview figure");

      const teaserBlock = {
        ...project.teaser.media,
        caption: project.teaser.caption || project.teaser.media.caption || null,
      };
      if (teaserBlock.type === "video") {
        teaserWrap.appendChild(renderVideoFigure(teaserBlock, project.title));
      } else {
        teaserWrap.appendChild(
          renderImageFigure(teaserBlock, project.title, "project-figure--teaser")
        );
      }
      bodyWrap.appendChild(teaserWrap);
    }

    /* 2c. All Content Sections in Exact Order */
    let sectionIdx = 0;
    project.sections.forEach((section) => {
      sectionIdx += 1;
      const secEl = document.createElement("section");
      secEl.className = "project-section";
      secEl.id = `project-sec-${section.id}`;
      secEl.setAttribute("aria-labelledby", `project-h-${section.id}`);

      const headGroup = document.createElement("div");
      headGroup.className = "project-section-head";

      const numSpan = document.createElement("span");
      numSpan.className = "section-num";
      numSpan.textContent = String(sectionIdx).padStart(2, "0");

      const h2 = document.createElement("h2");
      h2.className = "project-section-title";
      h2.id = `project-h-${section.id}`;
      h2.textContent = section.heading;

      headGroup.append(numSpan, h2);
      secEl.appendChild(headGroup);

      const content = document.createElement("div");
      content.className = "project-section-body";

      section.blocks.forEach((block) => {
        if (block.type === "paragraph") {
          content.appendChild(
            renderParagraphWithLinks(block.text, block.inlineLinks)
          );
        } else if (block.type === "image") {
          content.appendChild(renderImageFigure(block, section.heading));
        } else if (block.type === "video") {
          content.appendChild(renderVideoFigure(block, section.heading));
        } else if (block.type === "youtube") {
          content.appendChild(renderYouTubeEmbed(block, project.shortTitle));
        }
      });

      secEl.appendChild(content);
      bodyWrap.appendChild(secEl);
    });

    /* 2d. BibTeX Section */
    if (project.bibtex) {
      sectionIdx += 1;
      const bibSec = document.createElement("section");
      bibSec.className = "project-section project-section--bibtex";
      bibSec.id = "project-sec-bibtex";
      bibSec.setAttribute("aria-labelledby", "project-h-bibtex");

      const headGroup = document.createElement("div");
      headGroup.className = "project-section-head";

      const numSpan = document.createElement("span");
      numSpan.className = "section-num";
      numSpan.textContent = String(sectionIdx).padStart(2, "0");

      const bibTitle = document.createElement("h2");
      bibTitle.className = "project-section-title";
      bibTitle.id = "project-h-bibtex";
      bibTitle.textContent = "BibTeX";

      headGroup.append(numSpan, bibTitle);
      bibSec.appendChild(headGroup);

      const bibBox = document.createElement("div");
      bibBox.className = "project-bibtex-box";

      const bibBar = document.createElement("div");
      bibBar.className = "project-bibtex-bar";

      const bibLabel = document.createElement("span");
      bibLabel.className = "project-bibtex-label";
      bibLabel.textContent = "BIBTEX CITATION";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "project-bibtex-copy";
      copyBtn.textContent = "COPY BIBTEX";

      let copyTimer = null;
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(project.bibtex);
        if (!ok) return;
        copyBtn.textContent = "✓ COPIED";
        copyBtn.dataset.copied = "true";
        if (announce) announce(`Copied ${project.shortTitle} BibTeX citation.`);
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyBtn.textContent = "COPY BIBTEX";
          delete copyBtn.dataset.copied;
        }, 2000);
      });

      bibBar.append(bibLabel, copyBtn);

      const pre = document.createElement("pre");
      pre.className = "project-bibtex-pre";
      const code = document.createElement("code");
      code.textContent = project.bibtex;
      pre.appendChild(code);

      bibBox.append(bibBar, pre);
      bibSec.appendChild(bibBox);
      bodyWrap.appendChild(bibSec);
    }

    /* 2e. Acknowledgments (if present) */
    if (project.acknowledgments) {
      sectionIdx += 1;
      const ackSec = document.createElement("section");
      ackSec.className = "project-section";
      ackSec.id = "project-sec-acknowledgments";

      const headGroup = document.createElement("div");
      headGroup.className = "project-section-head";

      const numSpan = document.createElement("span");
      numSpan.className = "section-num";
      numSpan.textContent = String(sectionIdx).padStart(2, "0");

      const ackTitle = document.createElement("h2");
      ackTitle.className = "project-section-title";
      ackTitle.textContent = "Acknowledgments";

      headGroup.append(numSpan, ackTitle);

      const ackP = document.createElement("p");
      ackP.className = "project-paragraph";
      ackP.textContent = project.acknowledgments;

      ackSec.append(headGroup, ackP);
      bodyWrap.appendChild(ackSec);
    }

    /* 2f. Other Research Projects Strip */
    const otherSlugs = PROJECT_ORDER.filter((s) => s !== slug);
    if (otherSlugs.length > 0) {
      const moreSec = document.createElement("nav");
      moreSec.className = "project-more";
      moreSec.setAttribute("aria-label", "Other archived research projects");

      const moreLabel = document.createElement("span");
      moreLabel.className = "project-more-label";
      moreLabel.textContent = "MORE PROJECT PAGES";

      const moreList = document.createElement("div");
      moreList.className = "project-more-links";

      otherSlugs.forEach((otherSlug) => {
        const other = PROJECT_PAGES[otherSlug];
        if (!other) return;
        const a = document.createElement("a");
        a.className = "action-link";
        a.href = other.route;
        a.textContent = `${other.shortTitle} (${other.venue})`;
        moreList.appendChild(a);
      });

      moreSec.append(moreLabel, moreList);
      bodyWrap.appendChild(moreSec);
    }

    sheet.appendChild(bodyWrap);
    outerWrap.appendChild(sheet);
    main.appendChild(outerWrap);
    projectView.appendChild(main);

    /* 3. Precision Engineering Footer (Zero Email) */
    const footer = document.createElement("footer");
    footer.className = "project-footer";

    const footerWrap = document.createElement("div");
    footerWrap.className = "project-container";

    const footerBar = document.createElement("div");
    footerBar.className = "footer-bar reg-frame";

    const footerLeft = document.createElement("div");
    footerLeft.className = "footer-links";

    const footerBack = document.createElement("a");
    footerBack.className = "spec-link spec-link--primary";
    footerBack.href = window.location.pathname + window.location.search;
    footerBack.textContent = "← Back to portfolio";
    footerBack.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      navigateHome({ scrollTop: true });
    });

    footerLeft.appendChild(footerBack);

    const socialEntries = [
      { label: "X", url: SITE_CONFIG.socials.x },
      { label: "GitHub", url: SITE_CONFIG.socials.github },
      { label: "Google Scholar", url: SITE_CONFIG.socials.scholar },
      { label: "LinkedIn", url: SITE_CONFIG.socials.linkedin },
    ];

    socialEntries.forEach((item) => {
      const dot = document.createElement("span");
      dot.className = "kv-dot";
      dot.setAttribute("aria-hidden", "true");
      dot.textContent = "·";

      const link = document.createElement("a");
      link.className = "spec-link";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.label;

      footerLeft.append(dot, link);
    });

    const footerCopy = document.createElement("span");
    footerCopy.className = "footer-stamp";
    footerCopy.textContent = "© 2026 SHUN IWASE";

    footerBar.append(footerLeft, footerCopy);
    footerWrap.appendChild(footerBar);
    footer.appendChild(footerWrap);
    projectView.appendChild(footer);

    observeProjectVideos();
    return h1;
  }

  function enterProjectView(slug) {
    const project = PROJECT_PAGES[slug];
    if (!project) return;

    const wasHome = projectView.hidden;
    if (wasHome) {
      savedHomeScrollY = window.scrollY || 0;
    }

    if (onEnterProject) onEnterProject();

    portfolioView.hidden = true;
    projectView.hidden = false;
    activeSlug = slug;

    const headingEl = renderProject(slug);
    document.title = `${project.shortTitle} — ${SITE_CONFIG.defaultTitle}`;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    if (headingEl) {
      headingEl.focus({ preventScroll: true });
    }
  }

  function exitProjectView({ restoreScroll = true } = {}) {
    if (projectView.hidden && activeSlug === null) return;

    disposeProjectMedia();
    projectView.hidden = true;
    projectView.innerHTML = "";
    portfolioView.hidden = false;
    activeSlug = null;
    document.title = SITE_CONFIG.defaultTitle;

    if (restoreScroll) {
      const hashTarget = window.location.hash.replace(/^#/, "");
      const anchorEl = hashTarget ? document.getElementById(hashTarget) : null;
      if (anchorEl) {
        anchorEl.scrollIntoView({ behavior: "auto" });
      } else {
        window.scrollTo({ top: savedHomeScrollY, left: 0, behavior: "auto" });
      }
    }

    if (onLeaveProject) onLeaveProject();
  }

  function syncRoute() {
    const slug = parseProjectSlug(window.location.hash);
    if (slug) {
      if (slug !== activeSlug || projectView.hidden) {
        enterProjectView(slug);
      }
    } else if (!projectView.hidden || activeSlug !== null) {
      exitProjectView({ restoreScroll: true });
    }
  }

  window.addEventListener("hashchange", syncRoute);
  window.addEventListener("popstate", syncRoute);

  // Initial route check on page load
  syncRoute();
}
