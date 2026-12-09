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

// Draw the saved badge and dialog list on every page
updateSavedUI();
