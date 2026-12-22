const libraryGrid = document.querySelector("#category-list");
const resultCount = document.querySelector("#result-count");
const categoryLinks = document.querySelectorAll("[data-category]");
const categoryTitle = document.querySelector("#category-title");
const updateList = document.querySelector("#update-list");
const uploadUrl = "https://github.com/couge/physics-learning-kits/upload/main/website/pdfs";

let documents = [];
let activeCategory = "";

const categories = ["homework", "quiz", "exam"];
const categoryLabels = {
  homework: "Homework",
  quiz: "Quiz",
  exam: "Exam",
};
const categoryPassword = "lawrence&derick";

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

function renderDocuments() {
  if (!activeCategory) {
    libraryGrid.replaceChildren();
    resultCount.textContent = "";
    return;
  }

  const filtered = documents.filter((item) => {
    return item.category === activeCategory;
  });

  libraryGrid.replaceChildren();
  resultCount.textContent = filtered.length
    ? `${filtered.length} ${filtered.length === 1 ? "RESOURCE" : "RESOURCES"}`
    : "";
  if (filtered.length === 0) {
    renderEmptyState();
    return;
  }

  for (const item of filtered) {
    libraryGrid.append(makeDocumentCard(item));
  }
}

function showLoadError() {
  libraryGrid.replaceChildren();
  resultCount.textContent = "";
  const error = document.createElement("p");
  error.className = "empty-state";
  error.textContent = "The library could not be loaded. Please refresh the page or try again later.";
  libraryGrid.append(error);
}

function selectCategory(category) {
  activeCategory = category;
  categoryTitle.textContent = `${categoryLabels[category]} PDFs`;
  updateCategoryLinks();
  renderDocuments();
}

function requestCategory(event) {
  event.preventDefault();
  const category = event.currentTarget.dataset.category;
  const enteredPassword = window.prompt(`Enter the password to open ${categoryLabels[category]}.`);
  if (enteredPassword === null) {
    return;
  }
  if (enteredPassword !== categoryPassword) {
    window.alert("Incorrect password.");
    return;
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

function formatUpdateDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function renderRecentUpdates() {
  const recent = documents
    .filter((item) => typeof item.updated === "string")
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
    const category = document.createElement("span");
    category.textContent = categoryLabels[item.category];
    const date = document.createElement("time");
    date.dateTime = item.updated;
    date.textContent = formatUpdateDate(item.updated);
    meta.append(category, date);

    const title = document.createElement("h3");
    title.textContent = item.title;
    const description = document.createElement("p");
    description.textContent = item.description;
    update.append(meta, title, description);
    updateList.append(update);
  }
}

async function loadLibrary() {
  try {
    const response = await fetch("library.json");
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

loadLibrary();
