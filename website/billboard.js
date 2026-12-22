const scoreTableBody = document.querySelector("#score-table-body");
const scoreStatus = document.querySelector("#score-status");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let insideQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    const next = text[index + 1];

    if (character === '"' && insideQuotes && next === '"') {
      value += '"';
      index += 1;
    } else if (character === '"') {
      insideQuotes = !insideQuotes;
    } else if (character === "," && !insideQuotes) {
      row.push(value);
      value = "";
    } else if ((character === "\n" || character === "\r") && !insideQuotes) {
      if (character === "\r" && next === "\n") {
        index += 1;
      }
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
    } else {
      value += character;
    }
  }

  if (value.length > 0 || row.length > 0) {
    row.push(value);
    rows.push(row);
  }

  return rows.filter((entry) => entry.some((cell) => cell.trim().length > 0));
}

function csvRowsToObjects(rows) {
  if (rows.length < 2) {
    throw new Error("scores.csv does not contain any user rows.");
  }

  const headers = rows[0].map((header) => header.trim());
  return rows.slice(1).map((row) => {
    return Object.fromEntries(headers.map((header, index) => [header, (row[index] || "").trim()]));
  });
}

function renderScores(users) {
  scoreTableBody.replaceChildren();

  const fragment = document.createDocumentFragment();
  users.forEach((user, index) => {
    const row = document.createElement("tr");
    const rank = document.createElement("td");
    const name = document.createElement("td");
    const score = document.createElement("td");

    rank.textContent = String(index + 1);
    name.textContent = user.name;
    score.textContent = new Intl.NumberFormat("en-US").format(user.score);
    row.append(rank, name, score);
    fragment.append(row);
  });

  scoreTableBody.append(fragment);
  scoreStatus.textContent = `${users.length} active ${users.length === 1 ? "user" : "users"}`;
}

async function loadScores() {
  try {
    const response = await fetch("scores.csv", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load scores.csv (${response.status})`);
    }

    const rows = parseCsv(await response.text());
    const users = csvRowsToObjects(rows)
      .filter((user) => user.status.toLowerCase() === "active")
      .map((user) => {
        const score = Number(user.score);
        if (!user.name || !Number.isFinite(score)) {
          throw new Error("scores.csv contains an invalid active user.");
        }
        return { name: user.name, score };
      })
      .sort((first, second) => second.score - first.score || first.name.localeCompare(second.name));

    renderScores(users);
  } catch (error) {
    console.error("Unable to load the Billboard:", error);
    scoreTableBody.replaceChildren();
    scoreStatus.textContent = "Scores could not be loaded.";
  }
}

loadScores();
