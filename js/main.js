"use strict";

const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const themeKey = "deburi-theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const wideScreen = window.matchMedia("(min-width: 768px)");
const api = "https://api.github.com/users/xorua917/repos?type=owner&sort=updated&direction=desc&per_page=6";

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
  $("#menu-toggle").classList.toggle("active", open);
  $("#navigation").classList.toggle("active", open);
  $("#menu-toggle").setAttribute("aria-expanded", String(open));
  $("#menu-toggle").setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}

function setupNavigation() {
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
  const header = $("#site-header");
  const back = $("#back-top");
  let scheduled = false;
  const updateScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY >= 60);
    back.hidden = window.scrollY < 300;
    scheduled = false;
  };
  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateScroll);
    }
  }, {passive: true});
  back.addEventListener("click", () => {
    $(".brand").focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: reducedMotion.matches ? "instant" : "smooth"});
  });
  updateScroll();
  root.classList.add("js");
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

function normalizeRepo(raw) {
  if (!raw || raw.private || typeof raw.name !== "string" || !/^[\w.-]+$/.test(raw.name)) return null;
  let url;
  try { url = new URL(raw.html_url); } catch { return null; }
  if (url.origin !== "https://github.com" || url.pathname !== `/xorua917/${raw.name}`) return null;
  return {
    name: raw.name, href: url.href,
    description: typeof raw.description === "string" && raw.description.trim() ? raw.description : "등록된 설명이 없습니다.",
    language: typeof raw.language === "string" && raw.language.trim() ? raw.language : "언어 미지정",
  };
}

function repoCard(repo) {
  const card = document.createElement("article");
  card.className = "repo-card";
  const heading = document.createElement("h4");
  const link = document.createElement("a");
  link.href = repo.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = `${repo.name} ↗`;
  heading.append(link);
  const description = document.createElement("p");
  description.className = "card-desc";
  description.textContent = repo.description;
  const language = document.createElement("span");
  language.className = "card-language";
  language.textContent = repo.language;
  card.append(heading, description, language);
  return card;
}

function renderProjects() {
  const {status, data, language, error} = state.projects;
  const list = $("#repo-list");
  const filters = $("#repo-filters");
  const shown = language ? data.filter((repo) => repo.language === language) : data;
  const messages = {
    loading: "프로젝트를 불러오는 중입니다.",
    empty: "표시할 프로젝트가 없습니다.",
    error,
    success: `${language || "전체"} · 저장소 ${shown.length}개`,
  };
  list.setAttribute("aria-busy", String(status === "loading"));
  list.replaceChildren(...shown.map(repoCard));
  filters.hidden = status !== "success";
  if (status === "success") {
    const languages = ["", ...new Set(data.map((repo) => repo.language))];
    // Preserve the focused filter across selection changes.
    if (!filters.childElementCount) {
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
  } else {
    filters.replaceChildren();
  }
  $("#repo-status").textContent = messages[status];
  $("#repo-retry").hidden = status !== "error";
}

async function loadProjects() {
  if (state.projects.status === "loading") return;
  state.projects = {status: "loading", data: [], language: "", error: ""};
  renderProjects();
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(api, {signal: controller.signal, credentials: "omit"});
    if (response.status === 403 || response.status === 429) {
      throw new Error("GitHub API 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요.");
    }
    if (!response.ok) throw new Error("프로젝트를 불러올 수 없습니다. 연결을 확인한 뒤 다시 시도해 주세요.");
    const records = await response.json();
    if (!Array.isArray(records)) throw new TypeError();
    const data = records.map(normalizeRepo).filter(Boolean).slice(0, 6);
    state.projects.data = data;
    state.projects.status = data.length ? "success" : "empty";
  } catch (error) {
    state.projects.status = "error";
    state.projects.error = error instanceof Error && error.message.startsWith("GitHub API") ?
      error.message : "프로젝트를 불러올 수 없습니다. 연결을 확인한 뒤 다시 시도해 주세요.";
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
    $("#form-status").textContent = invalid ? "표시된 입력 항목을 확인해 주세요." : "입력 내용을 확인했습니다!";
    if (invalid) invalid.focus();
  });
  $("#letter-fields").disabled = false;
}

setupNavigation();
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
