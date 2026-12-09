"use strict";

// Add the team's media, credits, and public URLs here when they are available.
const SITE_CONFIG = {
  // Add each original citation to source before publishing its statistic. A public HTTPS URL is optional.
  developmentStats: [
    { value: "$1.3B", description: "Estimated average R&D cost per approved drug.", source: "", url: "" }, // SOURCE NEEDED: R&D cost.
    { value: "10–15 years", description: "Typical timeline from drug discovery to approval.", source: "", url: "" }, // SOURCE NEEDED: development timeline.
    { value: "14%", description: "Estimated share of Phase I candidates that ultimately reach approval.", source: "", url: "" }, // SOURCE NEEDED: Phase I approval rate.
  ],
  demo: {
    mp4Path: "assets/Virtual_Cell_Demo.mp4", // Set to a local MP4 path in assets/.
    captionsPath: "", // Optional English WebVTT captions for the MP4, e.g. "assets/demo.en.vtt".
    youtubeEmbedUrl: "", // e.g. "https://www.youtube-nocookie.com/embed/VIDEO_ID". Used if the MP4 is absent or fails to load.
  },
  heldOutPlot: { src: "", alt: "" }, // Original plot file and a description of the figure.
  teamPhotos: {
    rebecca: "assets/Rebecca.webp",
    kevin: "assets/Kevin.webp",
    drashti: "assets/Drashti.webp",
    raymond: "assets/Raymond.webp",
    ryan: "assets/Ryan.webp",
  },
  resources: {
    slides: "assets/final-presentation.pdf", // The link appears when the site serves this PDF.
    berkeley: "https://www.ischool.berkeley.edu/programs/mids/capstone/2026c-fall/virtual-cell-drug-prioritization",
    github: "", // Leave blank while the repository is private. Enter its public HTTPS URL to show the link.
  },
  credits: {
    references: [], // Each entry has a label and an optional public HTTPS url.
    acknowledgements: [],
  },
};

const nav = document.querySelector("#site-nav");
const menuButton = document.querySelector(".menu-button");
const mobileLayout = window.matchMedia("(max-width: 48rem)");
const navLinks = [...nav.querySelectorAll("a")];
const navSections = navLinks.map((link) => document.querySelector(link.hash));
const header = document.querySelector(".site-header");

function syncHeaderOffset() {
  document.documentElement.style.setProperty(
    "--sticky-header-height",
    `${header.getBoundingClientRect().height}px`,
  );
}

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  nav.hidden = mobileLayout.matches && !open;
  syncHeaderOffset();
}

function syncMenu() {
  const focusedLink = nav.contains(document.activeElement);
  const focusedButton = document.activeElement === menuButton;
  menuButton.hidden = !mobileLayout.matches;
  setMenuOpen(false);
  if (mobileLayout.matches && focusedLink) menuButton.focus();
  if (!mobileLayout.matches && focusedButton) navLinks[0].focus();
}

nav.dataset.collapsible = "";
syncMenu();
mobileLayout.addEventListener("change", syncMenu);
new ResizeObserver(syncHeaderOffset).observe(header);

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
});

header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener("click", (event) => {
  if (menuButton.getAttribute("aria-expanded") !== "true") return;
  if (!event.target.closest("a[href^='#']")) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  setMenuOpen(false);
});

let navUpdatePending = false;

function updateCurrentSection() {
  navUpdatePending = false;
  const marker = header.offsetHeight + Math.min(window.innerHeight * 0.24, 180);
  let current = 0;
  navSections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= marker) current = index;
  });
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleNavUpdate() {
  if (navUpdatePending) return;
  navUpdatePending = true;
  window.requestAnimationFrame(updateCurrentSection);
}

window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
window.addEventListener("resize", scheduleNavUpdate);
window.addEventListener("load", scheduleNavUpdate);
scheduleNavUpdate();

function publicUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

const developmentContext = document.querySelector("#development-context");
const developmentStats = developmentContext.querySelector("ul");
SITE_CONFIG.developmentStats.forEach(({ value, description, source, url }) => {
  if (!source.trim()) return;

  const card = document.createElement("li");
  const statistic = document.createElement("strong");
  statistic.className = "stat-value";
  statistic.textContent = value;
  const detail = document.createElement("p");
  detail.textContent = description;
  const citation = document.createElement("small");
  const destination = publicUrl(url);
  if (destination) {
    const link = document.createElement("a");
    link.href = destination.href;
    link.textContent = source;
    citation.append(link);
  } else {
    citation.textContent = source;
  }
  card.append(statistic, detail, citation);
  developmentStats.append(card);
});
if (developmentStats.children.length) developmentContext.hidden = false;

function addConfiguredImage(container, src, alt, onLoad) {
  if (!src) return;
  const image = document.createElement("img");
  image.alt = alt;
  image.decoding = "async";
  image.addEventListener("load", () => {
    onLoad();
    container.append(image);
    scheduleNavUpdate();
  }, { once: true });
  image.src = src;
}

const plotFigure = document.querySelector("#held-out-plot");
const { src: plotSrc, alt: plotAlt } = SITE_CONFIG.heldOutPlot;
if (plotAlt.trim()) {
  addConfiguredImage(plotFigure, plotSrc, plotAlt, () => { plotFigure.hidden = false; });
}

document.querySelectorAll("[data-person]").forEach((card) => {
  const avatar = card.querySelector(".avatar");
  const name = card.querySelector("h3").textContent;
  addConfiguredImage(avatar, SITE_CONFIG.teamPhotos[card.dataset.person], `Portrait of ${name}`, () => {
    avatar.textContent = "";
    avatar.removeAttribute("aria-hidden");
  });
});

function localAssetUrl(path, extension) {
  if (!path.startsWith("assets/") || !path.toLowerCase().endsWith(extension)) return null;
  return new URL(path, document.baseURI);
}

const videoFrame = document.querySelector("#video-frame");
const videoPlaceholder = videoFrame.querySelector(".video-placeholder");
const demoTitle = "Virtual Cell recorded product demonstration";

function showYouTubeDemo() {
  const embed = publicUrl(SITE_CONFIG.demo.youtubeEmbedUrl);
  const youtubeHosts = ["www.youtube.com", "www.youtube-nocookie.com"];
  if (!embed || !youtubeHosts.includes(embed.hostname)
      || !/^\/embed\/[A-Za-z0-9_-]{11}\/?$/.test(embed.pathname)) {
    videoPlaceholder.hidden = false;
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.src = embed.href;
  iframe.title = demoTitle;
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allow = "encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  videoPlaceholder.hidden = true;
  videoFrame.append(iframe);
}

function setupDemo() {
  const source = localAssetUrl(SITE_CONFIG.demo.mp4Path, ".mp4");
  if (!source) {
    showYouTubeDemo();
    return;
  }

  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.hidden = true;
  video.setAttribute("aria-label", demoTitle);
  video.addEventListener("loadedmetadata", () => {
    videoPlaceholder.hidden = true;
    video.hidden = false;
  }, { once: true });
  video.addEventListener("error", () => {
    video.remove();
    showYouTubeDemo();
  }, { once: true });

  const captions = localAssetUrl(SITE_CONFIG.demo.captionsPath, ".vtt");
  if (captions) {
    const track = document.createElement("track");
    track.kind = "captions";
    track.srclang = "en";
    track.label = "English";
    track.src = captions.href;
    video.append(track);
  }

  video.src = source.href;
  videoFrame.append(video);
}

setupDemo();

function showResource(key, url, newTab = false) {
  if (!url) return;
  const item = document.querySelector(`#resource-${key}`);
  const link = document.createElement("a");
  link.href = url.href;
  link.textContent = item.textContent;
  if (newTab) {
    link.target = "_blank";
    link.rel = "noopener";
    const notice = document.createElement("span");
    notice.className = "sr-only";
    notice.textContent = " (opens in a new tab)";
    link.append(notice);
  }
  item.replaceChildren(link);
  item.hidden = false;
}

async function showSlidesIfAvailable() {
  const slides = localAssetUrl(SITE_CONFIG.resources.slides, ".pdf");
  if (!slides || slides.protocol === "file:") return;
  try {
    const response = await fetch(slides.href, { method: "HEAD" });
    const contentType = response.headers.get("content-type");
    if (response.ok && /^application\/pdf\b/i.test(contentType || "")) {
      showResource("slides", slides, true);
    }
  } catch {
    // Keep the link hidden when the PDF cannot be reached.
  }
}

showResource("berkeley", publicUrl(SITE_CONFIG.resources.berkeley), true);
showResource("github", publicUrl(SITE_CONFIG.resources.github));
showSlidesIfAvailable();

const creditsSection = document.querySelector("#project-credits");
Object.entries(SITE_CONFIG.credits).forEach(([key, entries]) => {
  const group = document.querySelector(`#project-${key}`);
  const list = group.querySelector("ul");
  entries.forEach(({ label, url }) => {
    if (!label?.trim()) return;
    const item = document.createElement("li");
    const destination = publicUrl(url);
    if (destination) {
      const link = document.createElement("a");
      link.href = destination.href;
      link.textContent = label;
      item.append(link);
    } else {
      item.textContent = label;
    }
    list.append(item);
  });
  if (list.children.length) {
    group.hidden = false;
    creditsSection.hidden = false;
  }
});
