// CCT360 Project 2 - main.js
// One file for all three pages. Each part checks its elements exist first.

import { Dialog } from "./bootstrap.bundle.min.js";
import { projects } from "./data.js";

// ---------- Shared helpers ----------

// Read a value from localStorage (returns the fallback if storage is blocked)
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

// Write a value to localStorage (ignored if storage is blocked)
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage is optional, the page still works without it
  }
}

// Find one project by its id
function findProject(id) {
  return projects.find((project) => project.id === id);
}

// ---------- Dark mode toggle (all pages) ----------

const html = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const THEME_KEY = "rn-theme";

// Set the theme on <html> and update the button text and aria-pressed
function applyTheme(theme) {
  const isDark = theme === "dark";
  html.setAttribute("data-bs-theme", theme);
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

// Switch between light and dark, and remember the choice
function toggleTheme() {
  const nextTheme = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  writeStorage(THEME_KEY, nextTheme);
}

if (themeToggle) {
  applyTheme(readStorage(THEME_KEY, "light"));
  themeToggle.addEventListener("click", toggleTheme);
}

// ---------- Saved items counter (all pages) ----------

const SAVED_KEY = "rn-saved";
const savedCount = document.querySelector("#savedCount");
const savedList = document.querySelector("#savedList");
const clearSavedBtn = document.querySelector("#clearSaved");

// Only keep ids that still exist in data.js
let savedIds = readStorage(SAVED_KEY, []).filter((id) => findProject(id));

// Check if a project is saved
function isSaved(id) {
  return savedIds.includes(id);
}

// Update one Save button's text, style and aria-pressed
function updateSaveButton(button) {
  const saved = isSaved(button.dataset.id);
  button.classList.toggle("is-saved", saved);
  button.setAttribute("aria-pressed", String(saved));
  button.textContent = saved ? "Saved" : "Save";
}

// Build the list inside the Saved dialog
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

// Refresh the navbar badge, every Save button and the dialog list
function updateSavedUI() {
  savedCount.textContent = savedIds.length;
  document.querySelectorAll(".save-btn").forEach(updateSaveButton);
  renderSavedList();
}

// Add or remove a project from the saved list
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
  clearSavedBtn.addEventListener("click", () => {
    savedIds = [];
    writeStorage(SAVED_KEY, savedIds);
    updateSavedUI();
  });
}

// ---------- Project cards from data.js (index.html) ----------

const projectGrid = document.querySelector("#projectGrid");
const resultCount = document.querySelector("#resultCount");

// HTML for one project card
function cardHTML(project) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card project-card h-100">
        <img src="${project.image}" class="card-img-top" alt="${project.alt}">
        <div class="card-body d-flex flex-column">
          <div class="card-meta">
            <span class="category-tag">${project.category}</span>
            <span>${project.year} &middot; ${project.status}</span>
          </div>
          <h3 class="fs-xl">${project.title}</h3>
          <p>${project.description}</p>
          <div class="card-actions">
            <a class="btn-outline theme-primary btn-sm" href="detail.html?id=${project.id}">Details<span class="visually-hidden"> about ${project.title}</span></a>
            <button type="button" class="btn-solid theme-primary btn-sm save-btn" data-id="${project.id}" aria-pressed="false" aria-label="Save ${project.title}">Save</button>
          </div>
        </div>
      </article>
    </div>
  `;
}

// Draw a list of projects into the grid
function renderCards(list) {
  projectGrid.innerHTML = list.map(cardHTML).join("");
  resultCount.textContent = `Showing ${list.length} of ${projects.length} projects.`;
  updateSavedUI();
}

if (projectGrid) {
  // One listener on the grid handles every Save button (event delegation)
  projectGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".save-btn");
    if (button) {
      toggleSaved(button.dataset.id);
    }
  });
  renderCards(projects);
}

// ---------- Category filter buttons (index.html) ----------

const filterButtons = document.querySelector("#filterButtons");

// Show only the projects in the chosen category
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
  filterButtons.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (button) {
      filterProjects(button.dataset.category);
    }
  });
}

// ---------- Detail page, filled in using ?id= (detail.html) ----------

const projectTitle = document.querySelector("#projectTitle");

// Get the project named in the URL, or the first project
function getProjectFromUrl() {
  const id = new URLSearchParams(window.location.search).get("id");
  return findProject(id) || projects[0];
}

// HTML for one FAQ accordion item (native details element)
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

// Put the project's text and data into the detail page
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
  detailSaveBtn.addEventListener("click", () => toggleSaved(project.id));
}

if (projectTitle) {
  renderDetail(getProjectFromUrl());
}

// ---------- Read more / Show less (detail.html) ----------

const readMoreBtn = document.querySelector("#readMoreBtn");
const moreText = document.querySelector("#moreText");

// Show or hide the extra paragraph and update the button
function toggleReadMore() {
  const isHidden = moreText.classList.toggle("d-none");
  readMoreBtn.textContent = isHidden ? "Read more" : "Show less";
  readMoreBtn.setAttribute("aria-expanded", String(!isHidden));
}

if (readMoreBtn && moreText) {
  readMoreBtn.addEventListener("click", toggleReadMore);
}

// ---------- Live character counter (contact.html) ----------

const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

// Show how many characters are used and warn near the limit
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

// ---------- Around / Away status using Date (contact.html) ----------

const statusText = document.querySelector("#statusText");
const statusDot = document.querySelector("#statusDot");

// Get the weekday (0 = Sunday) and hour in Toronto time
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

// Available Monday to Friday, 9 AM to 5 PM Toronto time
function updateAvailability() {
  const { weekday, hour } = getTorontoTime(new Date());
  const isOpen = weekday >= 1 && weekday <= 5 && hour >= 9 && hour < 17;
  statusText.textContent = isOpen
    ? "Around right now, so you'll probably hear back in a few hours."
    : "Away right now. I'll reply on the next weekday.";
  statusDot.classList.toggle("is-open", isOpen);
}

if (statusText && statusDot) {
  updateAvailability();
  // Re-check every minute in case the page stays open
  setInterval(updateAvailability, 60000);
}

// ---------- Contact form check + thank-you dialog (contact.html) ----------

const contactForm = document.querySelector("#contactForm");
const formError = document.querySelector("#formError");

// Validate the form, then open the thank-you dialog (nothing is sent)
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

// Draw the saved badge and dialog list on every page
updateSavedUI();
