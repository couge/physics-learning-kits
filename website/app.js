const libraryGrid = document.querySelector("#document-grid");
const searchInput = document.querySelector("#search-input");
const resultCount = document.querySelector("#result-count");
const subjectFilters = document.querySelector("#subject-filters");
const allFilter = document.querySelector('[data-subject="all"]');
const uploadUrl = "https://github.com/couge/physics-learning-kits/upload/main/website/pdfs";

let documents = [];
let activeSubject = "all";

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
    && typeof value.subject === "string"
    && typeof value.description === "string"
    && typeof value.file === "string"
    && value.file.startsWith("pdfs/")
    && value.file.toLowerCase().endsWith(".pdf")
    && !value.file.split("/").includes("..");
}

function makeFilter(subject) {
  const button = document.createElement("button");
  button.className = "filter-button";
  button.type = "button";
  button.dataset.subject = subject;
  button.setAttribute("aria-pressed", "false");
  button.textContent = subject;
  button.addEventListener("click", () => {
    activeSubject = subject;
    updateFilterButtons();
    renderDocuments();
  });
  return button;
}

function updateFilterButtons() {
  for (const button of document.querySelectorAll(".filter-button")) {
    const isActive = button.dataset.subject === activeSubject;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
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

function renderEmptyState(isSearchEmpty) {
  const state = document.createElement("div");
  state.className = "empty-state";
  const mark = document.createElement("div");
  mark.className = "empty-state-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = isSearchEmpty ? "⌕" : "∑";
  const title = document.createElement("h3");
  title.textContent = isSearchEmpty ? "No matches this time." : "The first page is yours to write.";
  const description = document.createElement("p");
  description.textContent = isSearchEmpty
    ? "Try a different search or choose another subject."
    : "Add a PDF to the library through GitHub. Once it’s committed, list it in library.json and it will appear here.";
  state.append(mark, title, description);
  if (!isSearchEmpty) {
    const link = document.createElement("a");
    link.className = "button button-dark";
    link.href = uploadUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.innerHTML = `Add the first PDF ${downloadIcon}`;
    state.append(link);
  }
  libraryGrid.append(state);
}

function renderDocuments() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = documents.filter((item) => {
    const matchesSubject = activeSubject === "all" || item.subject === activeSubject;
    const searchable = `${item.title} ${item.subject} ${item.description}`.toLocaleLowerCase();
    return matchesSubject && searchable.includes(query);
  });

  libraryGrid.replaceChildren();
  resultCount.textContent = documents.length
    ? `${filtered.length} ${filtered.length === 1 ? "RESOURCE" : "RESOURCES"}`
    : "";
  if (filtered.length === 0) {
    renderEmptyState(Boolean(query) || documents.length > 0);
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
    const subjects = [...new Set(documents.map((item) => item.subject))].sort();
    subjectFilters.replaceChildren(...subjects.map(makeFilter));
    renderDocuments();
  } catch (error) {
    console.error("Unable to load the PDF library:", error);
    showLoadError();
  }
}

allFilter.addEventListener("click", () => {
  activeSubject = "all";
  updateFilterButtons();
  renderDocuments();
});

searchInput.addEventListener("input", renderDocuments);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

loadLibrary();
