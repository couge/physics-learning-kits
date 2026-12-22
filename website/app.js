const libraryGrid = document.querySelector("#category-list");
const resultCount = document.querySelector("#result-count");
const categoryLinks = document.querySelectorAll("[data-category]");
const categoryTitle = document.querySelector("#category-title");
const subcategoryFilter = document.querySelector("#subcategory-filter");
const subcategorySelect = document.querySelector("#subcategory-select");
const resourceTabs = document.querySelector("#resource-tabs");
const updateList = document.querySelector("#update-list");
const uploadUrl = "https://github.com/couge/physics-learning-kits/upload/main/website/pdfs";

let documents = [];
let activeCategory = "";
let activeSubcategory = "";
let activePage = 1;

const pageSize = 10;

const categories = ["homework", "quiz", "exam"];
const categoryLabels = {
  homework: "Homework",
  quiz: "Quiz",
  exam: "Exam",
};
const categoryPassword = "lawrence&derick";
const categoryAccessKey = "physics-library-category-access";

const subcategories = [
  { id: "chapter-0", label: "0. Introduction" },
  { id: "chapter-1", label: "1. Units, Physical Quantities, and Vectors" },
  { id: "chapter-2", label: "2. Motion Along a Straight Line" },
  { id: "chapter-3", label: "3. Motion in Two or Three Dimensions" },
  { id: "chapter-4", label: "4. Newton’s Laws of Motion" },
  { id: "chapter-5", label: "5. Applying Newton’s Laws" },
  { id: "chapter-6", label: "6. Work and Kinetic Energy" },
  { id: "chapter-7", label: "7. Potential Energy and Energy Conservation" },
  { id: "chapter-8", label: "8. Momentum, Impulse, and Collisions" },
  { id: "chapter-9", label: "9. Rotation of Rigid Bodies" },
  { id: "chapter-10", label: "10. Dynamics of Rotational Motion" },
  { id: "chapter-11", label: "11. Equilibrium and Elasticity" },
  { id: "chapter-12", label: "12. Fluid Mechanics" },
  { id: "chapter-13", label: "13. Gravitation" },
  { id: "chapter-14", label: "14. Periodic Motion" },
  { id: "chapter-15", label: "15. Mechanical Waves" },
  { id: "chapter-16", label: "16. Sound and Hearing" },
  { id: "chapter-17", label: "17. Temperature and Heat" },
  { id: "chapter-18", label: "18. Thermal Properties of Matter" },
  { id: "chapter-19", label: "19. The First Law of Thermodynamics" },
  { id: "chapter-20", label: "20. The Second Law of Thermodynamics" },
  { id: "chapter-21", label: "21. Electric Charge and Electric Field" },
  { id: "chapter-22", label: "22. Gauss’s Law" },
  { id: "chapter-23", label: "23. Electric Potential" },
  { id: "chapter-24", label: "24. Capacitance and Dielectrics" },
  { id: "chapter-25", label: "25. Current, Resistance, and Electromotive Force" },
  { id: "chapter-26", label: "26. Direct-Current Circuits" },
  { id: "chapter-27", label: "27. Magnetic Field and Magnetic Forces" },
  { id: "chapter-28", label: "28. Sources of Magnetic Field" },
  { id: "chapter-29", label: "29. Electromagnetic Induction" },
  { id: "chapter-30", label: "30. Inductance" },
  { id: "chapter-31", label: "31. Alternating Current" },
  { id: "chapter-32", label: "32. Electromagnetic Waves" },
  { id: "chapter-33", label: "33. The Nature and Propagation of Light" },
  { id: "chapter-34", label: "34. Geometric Optics" },
  { id: "chapter-35", label: "35. Interference" },
  { id: "chapter-36", label: "36. Diffraction" },
  { id: "chapter-37", label: "37. Relativity" },
  { id: "chapter-38", label: "38. Photons: Light Waves Behaving as Particles" },
  { id: "chapter-39", label: "39. Particles Behaving as Waves" },
  { id: "chapter-40", label: "40. Quantum Mechanics" },
  { id: "chapter-41", label: "41. Atomic Structure" },
  { id: "chapter-42", label: "42. Molecules and Condensed Matter" },
  { id: "chapter-43", label: "43. Nuclear Physics" },
  { id: "chapter-44", label: "44. Particle Physics and Cosmology" },
];
const subcategoryIds = new Set(subcategories.map((item) => item.id));

const pdfIcon = `
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 2.5h6l4 4v11H5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M11 2.8v4h3.8M6.5 12.2h7M6.5 14.8h5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
  </svg>
`;

const openIcon = `
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M11.5 3H17v5.5M16.5 3.5 9 11m4.5-4v7.5a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1H12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

const downloadIcon = `
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 3v9m0 0 3.3-3.3M10 12 6.7 8.7M4 13v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

function isDocument(value) {
  return value
    && typeof value.title === "string"
    && typeof value.category === "string"
    && categories.includes(value.category)
    && typeof value.subcategory === "string"
    && subcategoryIds.has(value.subcategory)
    && typeof value.subject === "string"
    && typeof value.description === "string"
    && (value.updated === undefined || (typeof value.updated === "string" && !Number.isNaN(Date.parse(value.updated))))
    && typeof value.file === "string"
    && value.file.startsWith("pdfs/")
    && value.file.toLowerCase().endsWith(".pdf")
    && !value.file.split("/").includes("..");
}

function updateCategoryLinks() {
  for (const link of categoryLinks) {
    const isActive = link.dataset.category === activeCategory;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function populateSubcategories() {
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a chapter";
  placeholder.disabled = true;
  placeholder.selected = true;

  const options = subcategories.map((subcategory) => {
    const option = document.createElement("option");
    option.value = subcategory.id;
    option.textContent = subcategory.label;
    return option;
  });
  subcategorySelect.replaceChildren(
    placeholder,
    ...options,
  );
}

function makeDocumentCard(item) {
  const card = document.createElement("article");
  card.className = "document-card";

  const topline = document.createElement("div");
  topline.className = "card-topline";
  const subject = document.createElement("span");
  subject.className = "subject-tag";
  subject.textContent = item.subject;
  const type = document.createElement("span");
  type.className = "file-type";
  type.innerHTML = pdfIcon;
  type.append("PDF");
  topline.append(subject, type);

  const title = document.createElement("h3");
  title.textContent = item.title;
  const description = document.createElement("p");
  description.textContent = item.description;

  const footer = document.createElement("div");
  footer.className = "card-footer";
  const fileSize = document.createElement("span");
  fileSize.className = "file-size";
  fileSize.textContent = typeof item.size === "string" ? item.size : "PDF document";
  const actions = document.createElement("div");
  actions.className = "card-actions";

  const fileUrl = new URL(item.file, document.baseURI).href;
  const preview = document.createElement("a");
  preview.href = fileUrl;
  preview.target = "_blank";
  preview.rel = "noreferrer";
  preview.setAttribute("aria-label", `Open ${item.title}`);
  preview.innerHTML = `${openIcon} Open`;

  const download = document.createElement("a");
  download.href = fileUrl;
  download.download = "";
  download.setAttribute("aria-label", `Download ${item.title}`);
  download.innerHTML = `${downloadIcon} Download`;
  actions.append(preview, download);
  footer.append(fileSize, actions);
  card.append(topline, title, description, footer);
  return card;
}

function renderEmptyState() {
  const state = document.createElement("div");
  state.className = "empty-state";
  const mark = document.createElement("div");
  mark.className = "empty-state-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = "∑";
  const title = document.createElement("h3");
  title.textContent = "No PDFs in this category yet.";
  const description = document.createElement("p");
  description.textContent = "Add a PDF to the library through GitHub, then list it under this category in library.json.";
  state.append(mark, title, description);
  const link = document.createElement("a");
  link.className = "button button-dark";
  link.href = uploadUrl;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.innerHTML = `Add the first PDF ${downloadIcon}`;
  state.append(link);
  libraryGrid.append(state);
}

function renderChapterPrompt() {
  const state = document.createElement("div");
  state.className = "empty-state";
  const mark = document.createElement("div");
  mark.className = "empty-state-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = "0";
  const title = document.createElement("h3");
  title.textContent = "Select a chapter first.";
  const description = document.createElement("p");
  description.textContent = "Choose any chapter above to view its resources.";
  state.append(mark, title, description);
  libraryGrid.append(state);
}

function renderDocuments() {
  if (!activeCategory) {
    libraryGrid.replaceChildren();
    resourceTabs.replaceChildren();
    resourceTabs.hidden = true;
    resultCount.textContent = "";
    return;
  }

  const filtered = documents.filter((item) => {
    return item.category === activeCategory
      && (!activeSubcategory || item.subcategory === activeSubcategory);
  });

  libraryGrid.replaceChildren();
  resourceTabs.replaceChildren();
  resourceTabs.hidden = true;
  resultCount.textContent = "";
  if (!activeSubcategory) {
    renderChapterPrompt();
    return;
  }

  resultCount.textContent = filtered.length
    ? `${filtered.length} ${filtered.length === 1 ? "RESOURCE" : "RESOURCES"}`
    : "";
  if (filtered.length === 0) {
    renderEmptyState();
    return;
  }

  const pageCount = Math.ceil(filtered.length / pageSize);
  activePage = Math.min(activePage, pageCount);
  const start = (activePage - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  for (const item of pageItems) {
    libraryGrid.append(makeDocumentCard(item));
  }

  if (pageCount > 1) {
    renderResourceTabs(pageCount);
  }
}

function renderResourceTabs(pageCount) {
  resourceTabs.hidden = false;
  for (let page = 1; page <= pageCount; page += 1) {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "resource-tab";
    tab.textContent = String(page);
    tab.setAttribute("aria-label", `Resource page ${page}`);
    tab.setAttribute("aria-selected", String(page === activePage));
    tab.classList.toggle("is-active", page === activePage);
    tab.addEventListener("click", () => {
      activePage = page;
      renderDocuments();
      resourceTabs.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    resourceTabs.append(tab);
  }
}

function showLoadError() {
  libraryGrid.replaceChildren();
  resourceTabs.replaceChildren();
  resourceTabs.hidden = true;
  resultCount.textContent = "";
  const error = document.createElement("p");
  error.className = "empty-state";
  error.textContent = "The library could not be loaded. Please refresh the page or try again later.";
  libraryGrid.append(error);
}

function selectCategory(category) {
  activeCategory = category;
  activeSubcategory = "";
  activePage = 1;
  categoryTitle.textContent = `${categoryLabels[category]} PDFs`;
  subcategorySelect.value = "";
  subcategoryFilter.hidden = false;
  updateCategoryLinks();
  renderDocuments();
}

function selectSubcategory(event) {
  activeSubcategory = event.currentTarget.value;
  activePage = 1;
  renderDocuments();
}

function hasCategoryAccess() {
  return window.sessionStorage.getItem(categoryAccessKey) === "true";
}

function requestCategory(event) {
  event.preventDefault();
  const category = event.currentTarget.dataset.category;
  if (!hasCategoryAccess()) {
    const enteredPassword = window.prompt(`Enter the password to open ${categoryLabels[category]}.`);
    if (enteredPassword === null) {
      return;
    }
    if (enteredPassword !== categoryPassword) {
      window.alert("Incorrect password.");
      return;
    }
    window.sessionStorage.setItem(categoryAccessKey, "true");
  }
  selectCategory(category);
  document.querySelector("#category-list").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateCategoryCounts() {
  for (const category of categories) {
    const count = documents.filter((item) => item.category === category).length;
    const countLabel = document.querySelector(`[data-category-count="${category}"]`);
    countLabel.textContent = `${count} ${count === 1 ? "resource" : "resources"}`;
  }
}

function formatUpdateTime(value) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function renderRecentUpdates() {
  const grouped = new Map();
  documents
    .filter((item) => typeof item.updated === "string")
    .forEach((item) => {
      const key = `${item.category}:${item.updated}`;
      const current = grouped.get(key);
      grouped.set(key, {
        category: item.category,
        updated: item.updated,
        count: current ? current.count + 1 : 1,
      });
    });

  const recent = [...grouped.values()]
    .sort((first, second) => Date.parse(second.updated) - Date.parse(first.updated))
    .slice(0, 3);

  updateList.replaceChildren();
  if (recent.length === 0) {
    const empty = document.createElement("p");
    empty.className = "update-empty";
    empty.textContent = "No recent updates yet.";
    updateList.append(empty);
    return;
  }

  for (const item of recent) {
    const update = document.createElement("article");
    update.className = "update-item";

    const meta = document.createElement("div");
    meta.className = "update-meta";
    const message = document.createElement("span");
    message.textContent = `${item.count} ${item.count === 1 ? "file" : "files"} added to ${categoryLabels[item.category]}`;
    const date = document.createElement("time");
    date.dateTime = item.updated;
    date.textContent = formatUpdateTime(item.updated);
    meta.append(message, date);
    update.append(meta);
    updateList.append(update);
  }
}

async function loadLibrary() {
  try {
    const response = await fetch("library.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load library.json (${response.status})`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("library.json must contain a list of PDF entries");
    }

    if (!data.every(isDocument)) {
      throw new Error("Every library entry must include a title, subject, description, and PDF path inside pdfs/");
    }

    documents = data;
    updateCategoryCounts();
    renderRecentUpdates();
    renderDocuments();
  } catch (error) {
    console.error("Unable to load the PDF library:", error);
    showLoadError();
  }
}

for (const link of categoryLinks) {
  link.addEventListener("click", requestCategory);
}

subcategorySelect.addEventListener("change", selectSubcategory);
populateSubcategories();
loadLibrary();
