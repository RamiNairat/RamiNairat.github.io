// Main script

import { Dialog } from "./bootstrap.bundle.min.js";
import { projects } from "./data.js";

// Helpers

// Read storage
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

// Write storage
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Ignore
  }
}

// Find project
function findProject(id) {
  return projects.find((project) => project.id === id);
}

// Dark mode

const html = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const THEME_KEY = "rn-theme";

// Apply theme
function applyTheme(theme) {
  const isDark = theme === "dark";
  html.setAttribute("data-bs-theme", theme);
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

// Toggle theme
function toggleTheme() {
  const nextTheme = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  writeStorage(THEME_KEY, nextTheme);
}

if (themeToggle) {
  applyTheme(readStorage(THEME_KEY, "light"));
  themeToggle.addEventListener("click", toggleTheme);
}

// Saved items

const SAVED_KEY = "rn-saved";
const savedCount = document.querySelector("#savedCount");
const savedList = document.querySelector("#savedList");
const clearSavedBtn = document.querySelector("#clearSaved");

// Valid ids
let savedIds = readStorage(SAVED_KEY, []).filter((id) => findProject(id));

// Is saved
function isSaved(id) {
  return savedIds.includes(id);
}

// Update button
function updateSaveButton(button) {
  const saved = isSaved(button.dataset.id);
  button.classList.toggle("is-saved", saved);
  button.setAttribute("aria-pressed", String(saved));
  button.textContent = saved ? "Saved" : "Save";
}

// Saved list
function renderSavedList() {
  if (!savedList) {
    return;
  }
  if (savedIds.length === 0) {
    savedList.innerHTML = "<li>Nothing saved yet. Hit Save on any project.</li>";
    return;
  }
  savedList.innerHTML = savedIds
    .map((id) => {
      const project = findProject(id);
      return `<li class="mb-2"><a href="detail.html?id=${project.id}">${project.title}</a> <span class="fs-sm">(${project.category})</span></li>`;
    })
    .join("");
}

// Refresh saved
function updateSavedUI() {
  savedCount.textContent = savedIds.length;
  document.querySelectorAll(".save-btn").forEach(updateSaveButton);
  renderSavedList();
}

// Toggle saved
function toggleSaved(id) {
  if (isSaved(id)) {
    savedIds = savedIds.filter((savedId) => savedId !== id);
  } else {
    savedIds.push(id);
  }
  writeStorage(SAVED_KEY, savedIds);
  updateSavedUI();
}

if (clearSavedBtn) {
  // Clear all
  clearSavedBtn.addEventListener("click", () => {
    savedIds = [];
    writeStorage(SAVED_KEY, savedIds);
    updateSavedUI();
  });
}

// Cards

const projectGrid = document.querySelector("#projectGrid");
const resultCount = document.querySelector("#resultCount");

// Card HTML
function cardHTML(project) {
  const number = String(projects.indexOf(project) + 1).padStart(2, "0");
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card project-card h-100">
        <img src="${project.image}" class="card-img-top" alt="${project.alt}">
        <div class="card-body d-flex flex-column">
          <div class="card-meta">
            <span class="card-number">${number}</span>
            <span class="card-category">${project.category}</span>
            <span class="card-year">${project.year}</span>
          </div>
          <h3 class="fs-xl">${project.title}</h3>
          <p>${project.description}</p>
          <div class="card-actions">
            <a class="card-link" href="detail.html?id=${project.id}">View project<span class="visually-hidden">: ${project.title}</span></a>
            <button type="button" class="btn-outline theme-primary btn-sm save-btn" data-id="${project.id}" aria-pressed="false" aria-label="Save ${project.title}">Save</button>
          </div>
        </div>
      </article>
    </div>
  `;
}

// Draw cards
function renderCards(list) {
  projectGrid.innerHTML = list.map(cardHTML).join("");
  resultCount.textContent = `Showing ${list.length} of ${projects.length} projects.`;
  updateSavedUI();
}

if (projectGrid) {
  // Save clicks
  projectGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".save-btn");
    if (button) {
      toggleSaved(button.dataset.id);
    }
  });
  renderCards(projects);
}

// Filters

const filterButtons = document.querySelector("#filterButtons");

// Filter cards
function filterProjects(category) {
  const list = category === "All"
    ? projects
    : projects.filter((project) => project.category === category);
  renderCards(list);
  filterButtons.querySelectorAll(".filter-btn").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.category === category));
  });
}

if (filterButtons) {
  // Filter clicks
  filterButtons.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (button) {
      filterProjects(button.dataset.category);
    }
  });
}

// Detail page

const projectTitle = document.querySelector("#projectTitle");

// URL project
function getProjectFromUrl() {
  const id = new URLSearchParams(window.location.search).get("id");
  return findProject(id) || projects[0];
}

// FAQ HTML
function faqHTML(item, index) {
  const openAttr = index === 0 ? " open" : "";
  return `
    <details class="accordion-item" name="faq"${openAttr}>
      <summary class="accordion-header">
        ${item.q}
        <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 5 6 6 6-6"/></svg>
      </summary>
      <div class="accordion-body">${item.a}</div>
    </details>
  `;
}

// Fill detail
function renderDetail(project) {
  const index = projects.indexOf(project);
  const nextProject = projects[(index + 1) % projects.length];

  document.title = `${project.title} | Rami Nairatt`;
  document.querySelector("#projectCategory").textContent = `${project.category} case study`;
  projectTitle.textContent = project.title;
  document.querySelector("#projectLead").textContent = project.lead;

  const image = document.querySelector("#projectImage");
  image.src = project.image;
  image.alt = project.alt;

  document.querySelector("#projectChallenge").textContent = project.challenge;
  document.querySelector("#projectSolution").textContent = project.solution;
  document.querySelector("#projectMore").textContent = project.more;
  document.querySelector("#keyPoints").innerHTML = project.keyPoints.map((point) => `<li>${point}</li>`).join("");
  document.querySelector("#faqAccordion").innerHTML = project.faq.map(faqHTML).join("");

  document.querySelector("#metaCategory").textContent = project.category;
  document.querySelector("#metaRole").textContent = project.role;
  document.querySelector("#metaTools").textContent = project.tools.join(", ");
  document.querySelector("#statYear").textContent = project.year;
  document.querySelector("#statTools").textContent = project.tools.length;
  document.querySelector("#statStatus").textContent = project.status;

  const nextLink = document.querySelector("#nextProject");
  nextLink.href = `detail.html?id=${nextProject.id}`;
  nextLink.textContent = `Next: ${nextProject.title}`;

  const detailSaveBtn = document.querySelector("#detailSaveBtn");
  detailSaveBtn.dataset.id = project.id;
  detailSaveBtn.setAttribute("aria-label", `Save ${project.title}`);
  // Save click
  detailSaveBtn.addEventListener("click", () => toggleSaved(project.id));
}

if (projectTitle) {
  renderDetail(getProjectFromUrl());
}

// Read more

const readMoreBtn = document.querySelector("#readMoreBtn");
const moreText = document.querySelector("#moreText");

// Toggle text
function toggleReadMore() {
  const isHidden = moreText.classList.toggle("d-none");
  readMoreBtn.textContent = isHidden ? "Read more" : "Show less";
  readMoreBtn.setAttribute("aria-expanded", String(!isHidden));
}

if (readMoreBtn && moreText) {
  readMoreBtn.addEventListener("click", toggleReadMore);
}

// Char counter

const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

// Count chars
function updateCharCount() {
  const max = Number(message.getAttribute("maxlength"));
  const used = message.value.length;
  charCount.textContent = `${used} / ${max} characters`;
  charCount.classList.toggle("is-near-limit", max - used <= 50);
}

if (message && charCount) {
  message.addEventListener("input", updateCharCount);
  updateCharCount();
}

// Open status

const statusText = document.querySelector("#statusText");
const statusDot = document.querySelector("#statusDot");

// Toronto time
function getTorontoTime(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23"
  }).formatToParts(date);
  const weekdayName = parts.find((part) => part.type === "weekday").value;
  const hour = Number(parts.find((part) => part.type === "hour").value);
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekdayName);
  return { weekday, hour };
}

// Update status
function updateAvailability() {
  const { weekday, hour } = getTorontoTime(new Date());
  const isOpen = weekday >= 1 && weekday <= 5 && hour >= 9 && hour < 17;
  statusText.textContent = isOpen
    ? "Open now. You'll probably hear back in a few hours."
    : "Closed right now. I'll reply on the next weekday.";
  statusDot.classList.toggle("is-open", isOpen);
}

if (statusText && statusDot) {
  updateAvailability();
  // Every minute
  setInterval(updateAvailability, 60000);
}

// Contact form

const contactForm = document.querySelector("#contactForm");
const formError = document.querySelector("#formError");

// Submit form
function handleSubmit(event) {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    formError.textContent = "A few fields still need filling in.";
    contactForm.reportValidity();
    return;
  }
  formError.textContent = "";
  const firstName = document.querySelector("#firstName").value.trim();
  document.querySelector("#thanksText").textContent =
    `Thanks ${firstName}! Heads up: this site has no backend, so the form doesn't actually send anything. Email me at rami.nairatt@gmail.com and I'll get back to you.`;
  Dialog.getOrCreateInstance(document.querySelector("#thanksDialog")).show();
  contactForm.reset();
  updateCharCount();
}

if (contactForm) {
  contactForm.addEventListener("submit", handleSubmit);
}

// Start
updateSavedUI();
