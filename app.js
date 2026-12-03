const books = [
  { title: "The Quiet Atlas", author: "Noah Bell", cover: "#df7458", accent: "JOURNAL" },
  { title: "A Map of Evening", author: "June Aster", cover: "#d8ae55", accent: "FICTION" },
  { title: "Small Wonders", author: "Mina Hart", cover: "#e58b78", accent: "ESSAYS" },
  { title: "The Long Current", author: "Elias Reed", cover: "#4d7d99", accent: "NOVEL" },
  { title: "An Honest Hour", author: "Rose Kim", cover: "#5f8a75", accent: "MEMOIR" },
  { title: "The Open Field", author: "David Wynn", cover: "#7d72a2", accent: "POETRY" }
];

const coming = [
  { title: "The Memory Garden", author: "Ada Mercer", date: "May 18", cover: "#a4a78f" },
  { title: "Letters from Nowhere", author: "Theo Lane", date: "June 02", cover: "#7f9892" },
  { title: "A Life in Chapters", author: "Nora Vale", date: "June 27", cover: "#b3a58e" }
];

const readerTypes = [
  { icon: "S", title: "Students", books: ["Study Smart", "The History of Ideas"], line: "Build knowledge at your own pace." },
  { icon: "C", title: "Children", books: ["Cloud Adventures", "The Little Observatory"], line: "Grow curiosity through play." },
  { icon: "R", title: "Researchers", books: ["Open Systems", "Methods of Discovery"], line: "Find trusted sources and insight." },
  { icon: "G", title: "General readers", books: ["The Everyday Novel", "Notes on Wonder"], line: "Read for discovery and delight." }
];

const videos = [
  { title: "The practice of patient reading", author: "Dr. Miriam Lowe · 22 min", color: "#73877c" },
  { title: "Why stories change us", author: "Prof. Elias Grant · 31 min", color: "#aaa0a8" },
  { title: "Reading a changing world", author: "Leah Singh · 18 min", color: "#9da58a" },
  { title: "The architecture of attention", author: "Marcus Bell · 26 min", color: "#8f9b96" }
];

const history = [
  { title: "The Art of Attention", author: "Claire West", page: "Page 42", cover: "#5f8a75" },
  { title: "The Shape of Silence", author: "Mara Elan", page: "Page 118", cover: "#7d72a2" },
  { title: "Notes on Wonder", author: "Liam Orr", page: "Page 73", cover: "#4d7d99" }
];

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

document.querySelector("#trending-row").innerHTML = books.map(book => `
  <article class="book-card" data-open-reader>
    <div class="book-card-cover" style="background:${book.cover}">
      <span>${book.accent}</span><strong>${escapeHtml(book.title)}</strong><small>${escapeHtml(book.author).toUpperCase()}</small>
    </div>
    <h3>${escapeHtml(book.title)}</h3><p>${escapeHtml(book.author)}</p>
  </article>
`).join("");

document.querySelector("#coming-grid").innerHTML = coming.map(book => `
  <article class="coming-card">
    <div class="book-card-cover coming-cover" style="background:${book.cover}">
      <span>A NEW RELEASE</span><strong>${escapeHtml(book.title)}</strong><small>${escapeHtml(book.author).toUpperCase()}</small>
    </div>
    <div class="coming-info"><span class="coming-date">Release · ${escapeHtml(book.date)}</span><h3>${escapeHtml(book.title)}</h3><p>${escapeHtml(book.author)}</p><button class="notify-button" type="button">Notify me</button></div>
  </article>
`).join("");

document.querySelector("#reader-grid").innerHTML = readerTypes.map(reader => `
  <article class="reader-card">
    <div class="reader-icon">${reader.icon}</div><h3>${reader.title}</h3>
    <ul>${reader.books.map(book => `<li>${escapeHtml(book)}</li>`).join("")}</ul>
    <p>${reader.line}</p>
  </article>
`).join("");

document.querySelector("#video-row").innerHTML = videos.map(video => `
  <article class="video-card">
    <div class="video-thumbnail" style="background:${video.color}"><span class="play-button">▶</span></div>
    <h3>${escapeHtml(video.title)}</h3><p>${escapeHtml(video.author)}</p>
  </article>
`).join("");

document.querySelector("#history-list").innerHTML = history.map((book, index) => `
  <article class="history-item">
    <div class="history-thumb" style="background:${book.cover}"></div>
    <div><h3>${escapeHtml(book.title)}</h3><p>${escapeHtml(book.author)}</p></div>
    <span class="history-progress">${escapeHtml(book.page)} read</span>
    <button class="history-open" type="button" data-open-reader data-history-index="${index}">Open →</button>
  </article>
`).join("");

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => document.querySelector(button.dataset.scroll)?.scrollIntoView());
});

document.querySelectorAll("[data-scroll-row]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#trending-row").scrollBy({ left: button.dataset.scrollRow === "+" ? 360 : -360, behavior: "smooth" });
  });
});

document.querySelectorAll(".notify-button").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("notified");
    button.textContent = button.classList.contains("notified") ? "You're notified" : "Notify me";
    showToast(button.classList.contains("notified") ? "Release reminder added" : "Release reminder removed");
  });
});

const readerModal = document.querySelector("#reader-modal");
let currentPage = Number(localStorage.getItem("leaf-line-page")) || 42;
let zoom = 100;

function openReader() {
  readerModal.classList.add("open");
  readerModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  updateReader();
}

function closeReader() {
  readerModal.classList.remove("open");
  readerModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateReader() {
  document.querySelector("#reader-page-label").textContent = `Page ${currentPage} / 310`;
  document.querySelector("#page-input").value = currentPage;
  document.querySelector("#continue-page").textContent = `Page ${currentPage} of 310`;
  const percent = Math.round((currentPage / 310) * 100);
  document.querySelector("#progress-percent").textContent = `${percent}%`;
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  localStorage.setItem("leaf-line-page", currentPage);
}

document.querySelectorAll("[data-open-reader]").forEach(button => button.addEventListener("click", openReader));
document.querySelector("[data-close-reader]").addEventListener("click", closeReader);
readerModal.addEventListener("click", event => { if (event.target === readerModal) closeReader(); });

document.querySelector("#previous-page").addEventListener("click", () => {
  currentPage = Math.max(1, currentPage - 1);
  updateReader();
});
document.querySelector("#next-page").addEventListener("click", () => {
  currentPage = Math.min(310, currentPage + 1);
  updateReader();
});
document.querySelector("#page-input").addEventListener("change", event => {
  currentPage = Math.max(1, Math.min(310, Number(event.target.value) || 1));
  updateReader();
});

function setZoom(nextZoom) {
  zoom = Math.max(80, Math.min(130, nextZoom));
  document.querySelector("#zoom-label").textContent = `${zoom}%`;
  document.querySelector("#book-page").style.transform = `scale(${zoom / 100})`;
}
document.querySelector("#zoom-in").addEventListener("click", () => setZoom(zoom + 10));
document.querySelector("#zoom-out").addEventListener("click", () => setZoom(zoom - 10));

const uploadModal = document.querySelector("#upload-modal");
document.querySelector("#upload-video-button").addEventListener("click", () => uploadModal.classList.add("open"));
document.querySelector("[data-close-upload]").addEventListener("click", () => uploadModal.classList.remove("open"));
uploadModal.addEventListener("click", event => { if (event.target === uploadModal) uploadModal.classList.remove("open"); });
document.querySelector("#upload-form").addEventListener("submit", event => {
  event.preventDefault();
  uploadModal.classList.remove("open");
  event.target.reset();
  showToast("Video submitted for admin approval");
});

const accountModal = document.querySelector("#account-modal");
const profileButton = document.querySelector("#profile-button");

profileButton.addEventListener("click", () => accountModal.classList.add("open"));
document.querySelector("[data-close-account]").addEventListener("click", () => accountModal.classList.remove("open"));
accountModal.addEventListener("click", event => {
  if (event.target === accountModal) accountModal.classList.remove("open");
});

document.querySelector("#login-form").addEventListener("submit", event => {
  event.preventDefault();
  accountModal.classList.remove("open");
  document.querySelector("#profile-initials").textContent = "JL";
  showToast("Welcome back, Jordan");
});

document.querySelector("#logout-button").addEventListener("click", () => {
  accountModal.classList.remove("open");
  document.querySelector("#profile-initials").textContent = "L";
  showToast("You have been logged out");
});

document.querySelector("#global-search").addEventListener("input", event => {
  const term = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".book-card").forEach(card => {
    card.style.display = term && !card.textContent.toLowerCase().includes(term) ? "none" : "";
  });
  if (term) document.querySelector("#trending").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  readerModal.classList.remove("open");
  uploadModal.classList.remove("open");
  accountModal.classList.remove("open");
  document.body.style.overflow = "";
});

const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("leaf-line-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function setTheme(theme) {
  const dark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("leaf-line-theme", theme);
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.querySelector(".theme-moon").style.display = dark ? "none" : "block";
  themeToggle.querySelector(".theme-sun").style.display = dark ? "block" : "none";
}

setTheme(savedTheme || (prefersDark ? "dark" : "light"));
themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
