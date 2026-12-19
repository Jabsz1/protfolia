import { categories } from "./categories.js";

const publicPreview = document.documentElement.hasAttribute("data-public-preview");
const byId = (id) => document.getElementById(id);
const element = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

async function api(path, options) {
  const response = await fetch(new URL("./api/" + path, document.baseURI), options);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.error || "The portfolio service is unavailable. Please try again.");
    error.status = response.status;
    throw error;
  }
  return response.json();
}

const menu = byId("mobile-navigation");
const menuToggle = document.querySelector('[aria-controls="mobile-navigation"]');
function setMenu(open) {
  menu.classList.toggle("invisible", !open);
  menu.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  menu.querySelectorAll("a").forEach((link) => { link.tabIndex = open ? 0 : -1; });
}
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") === "false"));
menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
matchMedia("(min-width: 1024px)").addEventListener("change", () => setMenu(false));

const topButton = document.querySelector('[aria-label="Back to top"]');
function updateTopButton() {
  const hide = scrollY < 440;
  for (const name of ["invisible", "translate-y-3", "opacity-0"]) topButton.classList.toggle(name, hide);
  topButton.tabIndex = hide ? -1 : 0;
}
window.addEventListener("scroll", updateTopButton, { passive: true });
topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
updateTopButton();

const worksDialog = byId("works-dialog");
const worksList = byId("works-list");
const adminDialog = byId("admin-dialog");
for (const dialog of [worksDialog, adminDialog]) {
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
}

function publicCard(work) {
  const card = element("article", "", "work-card");
  card.append(element("h3", work.title));
  if (work.description) card.append(element("p", work.description));
  const fileUrl = "./api/works/" + work.id + "/file";
  if (work.file?.preview) {
    const image = element("img");
    image.src = fileUrl;
    image.alt = work.title;
    image.loading = "lazy";
    card.append(image);
  }
  if (work.file) {
    const download = element("a", "Download " + work.file.name);
    download.href = fileUrl + "?download=1";
    card.append(download);
  }
  if (work.link) {
    const link = element("a", "Open project ↗");
    link.href = work.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    card.append(link);
  }
  return card;
}

let renderedCategory;
async function showCategory() {
  const category = location.hash.slice(1).replace(/^works-/, "");
  if (!location.hash.startsWith("#works-") || !Object.hasOwn(categories, category)) {
    if (worksDialog.open) worksDialog.close();
    return;
  }
  renderedCategory = category;
  byId("works-heading").textContent = categories[category];
  worksList.replaceChildren(element("p", "Loading works…"));
  if (!worksDialog.open) worksDialog.showModal();
  try {
    const works = publicPreview ? [] : await api("works?category=" + category);
    if (renderedCategory !== category || !worksDialog.open) return;
    worksList.replaceChildren(...(works.length ? works.map(publicCard) : [element("p", "No works published in this category yet.")]));
  } catch (error) {
    if (renderedCategory === category && worksDialog.open) worksList.replaceChildren(element("p", error.message));
  }
}

worksDialog.addEventListener("close", () => {
  const closingHash = "#works-" + renderedCategory;
  renderedCategory = undefined;
  if (location.hash === closingHash) history.replaceState(null, "", "#skills");
});
window.addEventListener("hashchange", showCategory);
showCategory();

const loginForm = byId("login-form");
const workForm = byId("work-form");
const adminContent = byId("admin-content");
const status = byId("admin-status");
const adminList = byId("admin-list");
const workFields = workForm.elements;
const publish = workForm.querySelector('[type="submit"]');
const cancel = byId("cancel-edit");
const removeFile = byId("remove-file-label");
const fileHelp = byId("file-help");
const defaultFileHelp = fileHelp.textContent;
let editing;
let busy = false;

for (const [id, label] of Object.entries(categories)) {
  const option = element("option", label);
  option.value = id;
  workFields.category.append(option);
}

function setStatus(message = "", error = false) {
  status.textContent = message;
  status.toggleAttribute("data-error", error);
}
function resetEditor() {
  workForm.reset();
  editing = undefined;
  publish.textContent = "Publish work";
  cancel.hidden = true;
  removeFile.hidden = true;
  fileHelp.textContent = defaultFileHelp;
}
function showLogin() {
  adminContent.hidden = true;
  loginForm.hidden = false;
  resetEditor();
  loginForm.elements.password.focus();
}
function startEdit(work) {
  resetEditor();
  editing = work.id;
  for (const key of ["category", "title", "description", "link"]) workFields[key].value = work[key] || "";
  if (work.file) fileHelp.textContent = "Current file: " + work.file.name + ". Choose a new file to replace it.";
  removeFile.hidden = !work.file;
  cancel.hidden = false;
  publish.textContent = "Save changes";
  setStatus();
  workFields.title.focus();
}

async function refreshAdminList() {
  const works = await api("works");
  adminList.replaceChildren(...works.map((work) => {
    const item = element("li");
    const edit = element("button", "Edit", "quiet-button");
    const remove = element("button", "Delete", "quiet-button");
    edit.type = remove.type = "button";
    edit.setAttribute("aria-label", "Edit " + work.title);
    remove.setAttribute("aria-label", "Delete " + work.title);
    edit.addEventListener("click", () => { if (!busy) startEdit(work); });
    remove.addEventListener("click", () => {
      if (busy || !window.confirm("Delete “" + work.title + "” from the public portfolio?")) return;
      runAdmin(async () => {
        await api("works/" + work.id, { method: "DELETE" });
        if (editing === work.id) resetEditor();
        await refreshAdminList();
        setStatus("Work deleted.");
      });
    });
    item.append(element("strong", work.title), element("p", categories[work.category], "field-help"), edit, remove);
    return item;
  }));
}

async function showEditor() {
  loginForm.hidden = true;
  adminContent.hidden = false;
  await refreshAdminList();
  if (adminDialog.open) workFields.category.focus();
}

async function runAdmin(task, button) {
  if (busy) return;
  busy = true;
  if (button) button.disabled = true;
  setStatus();
  try {
    await task();
  } catch (error) {
    if (error.status === 401 && !adminContent.hidden) showLogin();
    setStatus(error.message, true);
  } finally {
    if (button) button.disabled = false;
    busy = false;
  }
}

byId("admin-trigger").addEventListener("click", () => {
  adminDialog.showModal();
  if (publicPreview) {
    loginForm.hidden = true;
    setStatus("Online publishing will be available when the portfolio server is connected.");
    return;
  }
  runAdmin(async () => {
    const session = await api("session");
    if (session.authenticated) await showEditor();
    else showLogin();
  });
});
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runAdmin(async () => {
    await api("login", { method: "POST", body: new URLSearchParams(new FormData(loginForm)) });
    loginForm.reset();
    await showEditor();
  }, event.submitter);
});

byId("sign-out").addEventListener("click", (event) => {
  runAdmin(async () => {
    await api("logout", { method: "POST" });
    showLogin();
    setStatus("Signed out.");
  }, event.currentTarget);
});
cancel.addEventListener("click", () => { if (!busy) resetEditor(); });
workForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runAdmin(async () => {
    const file = workFields.file.files[0];
    if (file?.size > 10 * 1024 * 1024) throw new Error("Choose a file smaller than 10 MB.");
    const data = new FormData(workForm);
    if (!file) data.delete("file");
    await api(editing ? "works/" + editing : "works", { method: editing ? "PUT" : "POST", body: data });
    const message = editing ? "Changes saved." : "Work published.";
    resetEditor();
    await refreshAdminList();
    setStatus(message);
  }, publish);
});
