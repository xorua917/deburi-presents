"use strict";

const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const themeKey = "deburi-theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const wideScreen = window.matchMedia("(min-width: 768px)");
const githubOwner = "xorua917";
const projectLimit = 6;
const requestTimeoutMs = 12000;
const unspecifiedLanguage = "언어 미지정";
const api = `https://api.github.com/users/${githubOwner}/repos?type=owner&sort=updated&direction=desc&per_page=${projectLimit}`;

function savedTheme() {
  try {
    const saved = localStorage.getItem(themeKey);
    return ["light", "dark"].includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

const preference = savedTheme();
const state = {
  theme: preference || (systemDark.matches ? "dark" : "light"),
  themeChosen: Boolean(preference),
  menuOpen: false,
  projects: {status: "idle", data: [], language: "", error: ""},
  form: {values: {name: "", email: "", message: ""}, errors: {}, submitted: false},
};

function renderTheme() {
  root.dataset.theme = state.theme;
  $("#theme-toggle").setAttribute("aria-pressed", String(state.theme === "dark"));
  $('meta[name="theme-color"]').content = state.theme === "dark" ? "#1f1322" : "#520718";
}

function setMenu(open) {
  state.menuOpen = open;
  const toggle = $("#menu-toggle");
  toggle.classList.toggle("active", open);
  $("#navigation").classList.toggle("active", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}

function setupTheme() {
  renderTheme();
  $("#theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    state.themeChosen = true;
    renderTheme();
    try { localStorage.setItem(themeKey, state.theme); } catch { /* Keep this tab's choice. */ }
  });
  systemDark.addEventListener("change", () => {
    if (state.themeChosen) return;
    state.theme = systemDark.matches ? "dark" : "light";
    renderTheme();
  });
}

function setupNavigation() {
  $("#menu-toggle").addEventListener("click", () => setMenu(!state.menuOpen));
  $("#navigation").addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.menuOpen) {
      setMenu(false);
      $("#menu-toggle").focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (state.menuOpen && !event.target.closest(".site-header")) setMenu(false);
  });
  wideScreen.addEventListener("change", () => setMenu(false));
  root.classList.add("js");
}

function setupScroll() {
  const header = $("#site-header");
  const back = $("#back-top");
  const sections = Array.from(document.querySelectorAll("#navigation a"), (link) => ({
    link, section: document.getElementById(link.hash.slice(1)),
  }));
  let currentLink = null;
  let scheduled = false;
  const updateScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY >= 60);
    back.hidden = window.scrollY < 300;
    const readingLine = header.offsetHeight + Math.min(140, window.innerHeight * 0.16);
    const current = sections.find(({section}) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= readingLine && bounds.bottom > readingLine;
    })?.link || null;
    if (current !== currentLink) {
      currentLink?.removeAttribute("aria-current");
      current?.setAttribute("aria-current", "location");
      currentLink = current;
    }
    scheduled = false;
  };
  const scheduleScroll = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateScroll);
    }
  };
  window.addEventListener("scroll", scheduleScroll, {passive: true});
  window.addEventListener("resize", scheduleScroll);
  if ("ResizeObserver" in window) new ResizeObserver(scheduleScroll).observe($("#main"));
  back.addEventListener("click", () => {
    $(".brand").focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: reducedMotion.matches ? "instant" : "smooth"});
  });
  updateScroll();
}

function setupMotion() {
  if (reducedMotion.matches) return;
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.2});
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  }
  const greeting = $("#typed-greeting");
  const message = greeting.textContent;
  let cursor = 0;
  greeting.textContent = "";
  const timer = window.setInterval(() => {
    cursor = reducedMotion.matches ? message.length : cursor + 1;
    greeting.textContent = message.slice(0, cursor);
    if (cursor >= message.length) window.clearInterval(timer);
  }, 72);
}

function optionalText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeRepo(raw) {
  if (!raw || raw.private) return null;
  const name = optionalText(raw.name);
  if (!/^[\w.-]+$/.test(name) || name === "." || name === "..") return null;
  // Only link to the canonical public repository, never an arbitrary response URL.
  const href = `https://github.com/${githubOwner}/${name}`;
  if (raw.html_url !== href) return null;
  return {
    name, href,
    description: optionalText(raw.description),
    language: optionalText(raw.language) || unspecifiedLanguage,
    updated: optionalText(raw.updated_at).slice(0, 10),
  };
}

function repoDetails(repo) {
  const details = document.createElement("div");
  details.className = "card-details";
  const language = document.createElement("span");
  language.className = repo.language === unspecifiedLanguage ? "sr-only" : "card-language";
  language.textContent = repo.language;
  details.append(language);
  if (/^\d{4}-\d{2}-\d{2}$/.test(repo.updated)) {
    const date = document.createElement("time");
    date.dateTime = repo.updated;
    date.textContent = repo.updated.replaceAll("-", ".");
    date.title = "최근 수정일 (UTC)";
    details.append(date);
  }
  return details;
}

function repoCard(repo) {
  const card = document.createElement("article");
  card.className = "repo-card";
  const heading = document.createElement("h4");
  const link = document.createElement("a");
  link.href = repo.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `${repo.name} GitHub 저장소 (새 탭)`);
  const name = document.createElement("span");
  name.textContent = repo.name;
  const arrow = document.createElement("span");
  arrow.className = "card-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(name, arrow);
  heading.append(link);
  card.append(heading);
  if (repo.description) {
    const description = document.createElement("p");
    description.className = "card-desc";
    description.textContent = repo.description;
    card.append(description);
  }
  card.append(repoDetails(repo));
  return card;
}

function renderFilters({status, data, language}) {
  const filters = $("#repo-filters");
  filters.hidden = status !== "success";
  if (filters.hidden) {
    filters.replaceChildren();
    return;
  }
  // Keep the same buttons while filtering so keyboard focus stays on the selection.
  if (!filters.childElementCount) {
    const languages = ["", ...new Set(data.map((repo) => repo.language))];
    filters.replaceChildren(...languages.map((label) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter";
      button.dataset.language = label;
      button.textContent = label || "전체";
      return button;
    }));
  }
  filters.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

function renderProjects() {
  const {status, data, language, error} = state.projects;
  const list = $("#repo-list");
  const shown = language ? data.filter((repo) => repo.language === language) : data;
  const messages = {
    loading: "공개 저장소를 불러오는 중입니다.",
    empty: "표시할 공개 저장소가 없습니다.",
    error,
    success: `${language || "전체"} · 저장소 ${shown.length}개`,
  };
  list.setAttribute("aria-busy", String(status === "loading"));
  list.replaceChildren(...shown.map(repoCard));
  renderFilters(state.projects);
  $("#repo-status").textContent = messages[status];
  $("#repo-retry").hidden = status !== "error";
}

async function loadProjects() {
  if (state.projects.status === "loading") return;
  state.projects = {status: "loading", data: [], language: "", error: ""};
  renderProjects();
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), requestTimeoutMs);
  let response;
  try {
    response = await fetch(api, {signal: controller.signal, credentials: "omit"});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const records = await response.json();
    if (!Array.isArray(records)) throw new TypeError();
    const data = records.map(normalizeRepo).filter(Boolean).slice(0, projectLimit);
    state.projects.data = data;
    state.projects.status = data.length ? "success" : "empty";
  } catch {
    state.projects.status = "error";
    if (controller.signal.aborted) {
      state.projects.error = "GitHub 응답 시간이 초과되었습니다. 다시 시도해 주세요.";
    } else if ([403, 429].includes(response?.status)) {
      state.projects.error = "GitHub API 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요.";
    } else {
      state.projects.error = "공개 저장소를 불러올 수 없습니다. 연결을 확인한 뒤 다시 시도해 주세요.";
    }
  } finally {
    window.clearTimeout(timeout);
    renderProjects();
  }
}

const requiredMessages = {name: "이름을 입력해 주세요.", email: "이메일을 입력해 주세요.", message: "메시지를 입력해 주세요."};

function fieldError(name, value) {
  if (!value.trim()) return requiredMessages[name];
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "이메일 형식을 확인해 주세요.";
  return "";
}

function setupForm() {
  const form = $("#contact-form");
  const fields = Array.from(form.querySelectorAll("input, textarea"));
  function check(field) {
    const {name, value} = field;
    state.form.values[name] = value.trim();
    const error = fieldError(name, state.form.values[name]);
    state.form.errors[name] = error;
    field.setAttribute("aria-invalid", String(Boolean(error)));
    document.getElementById(`${name}-error`).textContent = error;
  }
  form.addEventListener("input", (event) => {
    if (!fields.includes(event.target)) return;
    state.form.submitted = false;
    $("#form-status").textContent = "";
    check(event.target);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    fields.forEach(check);
    const invalid = fields.find((field) => state.form.errors[field.name]);
    state.form.submitted = !invalid;
    $("#form-status").textContent = invalid ? "표시된 입력 항목을 확인해 주세요." : "입력 내용을 확인했습니다. 실제 메시지는 전송되지 않습니다.";
    if (invalid) invalid.focus();
  });
  $("#letter-fields").disabled = false;
}

function setupImageViewer() {
  const dialog = $("#image-viewer");
  if (typeof dialog.showModal !== "function") return;
  const image = $("#viewer-image");
  const size = $("#viewer-size");
  const close = $("#viewer-close");
  const canvas = dialog.querySelector(".viewer-canvas");
  let opener = null;

  function setNaturalSize(natural) {
    canvas.classList.toggle("natural-size", natural);
    size.setAttribute("aria-pressed", String(natural));
    size.textContent = natural ? "화면에 맞춤" : "실제 크기";
    canvas.scrollTo(0, 0);
  }

  document.querySelectorAll("a[data-zoom]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const figure = link.closest("figure");
      opener = link;
      $("#viewer-title").textContent = figure.querySelector("figcaption > span").textContent;
      image.alt = figure.querySelector("img").alt;
      image.src = link.href;
      setNaturalSize(false);
      dialog.showModal();
      root.classList.add("viewer-open");
      close.focus({preventScroll: true});
    });
  });
  size.addEventListener("click", () => setNaturalSize(!canvas.classList.contains("natural-size")));
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    if (event.shiftKey && document.activeElement === size) {
      event.preventDefault();
      canvas.focus();
    } else if (!event.shiftKey && document.activeElement === canvas) {
      event.preventDefault();
      size.focus();
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    root.classList.remove("viewer-open");
    image.removeAttribute("src");
    opener?.focus({preventScroll: true});
  });
}

setupTheme();
setupNavigation();
setupScroll();
setupImageViewer();
setupMotion();
setupForm();
$("#repo-retry").addEventListener("click", loadProjects);
$("#repo-filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-language]");
  if (!button) return;
  state.projects.language = button.dataset.language;
  renderProjects();
});
loadProjects();
