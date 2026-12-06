const STORAGE_KEY = "todo-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const progressBar = document.getElementById("progress-bar");
const emptyState = document.getElementById("empty-state");
const listFooter = document.getElementById("list-footer");
const remaining = document.getElementById("remaining");
const clearCompleted = document.getElementById("clear-completed");

const CHECK_ICON =
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" class="h-3.5 w-3.5"><path d="M4 10.5l4 4 8-9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TRASH_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12M9 7V4h6v3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// ---------- storage ----------

function loadTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(tasks) ? tasks : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  const tasks = [...list.children].map(li => ({
    text: li.querySelector(".task-label").textContent,
    done: li.classList.contains("done"),
  }));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // storage full or disabled (e.g. private mode): the list still works, it just isn't kept
  }
}

// ---------- rendering ----------

function updateSummary() {
  const total = list.children.length;
  const done = list.querySelectorAll("li.done").length;
  counter.textContent = total === 0 ? "No tasks yet" : `${done} of ${total} done`;
  progressBar.style.width = total === 0 ? "0%" : `${(done / total) * 100}%`;
  emptyState.hidden = total > 0;
  listFooter.classList.toggle("hidden", total === 0);
  listFooter.classList.toggle("flex", total > 0);
  const left = total - done;
  remaining.textContent = `${left} task${left === 1 ? "" : "s"} left`;
  clearCompleted.disabled = done === 0;
}

function setDone(li, done) {
  li.classList.toggle("done", done);
  li.querySelector(".task-toggle").setAttribute("aria-pressed", String(done));
  li.querySelector(".task-label").classList.toggle("line-through", done);
  li.querySelector(".task-label").classList.toggle("text-slate-400", done);
  const check = li.querySelector(".check");
  check.classList.toggle("bg-blue-600", done);
  check.classList.toggle("border-blue-600", done);
  check.classList.toggle("text-white", done);
  check.classList.toggle("text-transparent", !done);
}

function createTaskElement(text, done = false) {
  const li = document.createElement("li");
  li.className =
    "task group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 transition hover:border-blue-200 hover:bg-blue-50";

  // the circle and the text form one button, so a task can be toggled with the keyboard too
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "task-toggle flex flex-1 items-center gap-3 py-1 text-left";

  const check = document.createElement("span");
  check.className =
    "check flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 transition";
  check.innerHTML = CHECK_ICON; // static icon markup, no user text

  const label = document.createElement("span");
  label.className = "task-label break-words transition";
  label.textContent = text; // textContent, never innerHTML: shows the text exactly as typed

  toggle.append(check, label);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className =
    "delete rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100";
  deleteButton.setAttribute("aria-label", `Delete "${text}"`);
  deleteButton.innerHTML = TRASH_ICON;

  li.append(toggle, deleteButton);
  setDone(li, done);
  return li;
}

// ---------- events ----------

form.addEventListener("submit", event => {
  event.preventDefault(); // handles both the Add button and the Enter key
  const text = input.value.trim();
  if (!text) return;
  list.appendChild(createTaskElement(text));
  input.value = "";
  input.focus();
  saveTasks();
  updateSummary();
});

list.addEventListener("click", event => {
  const li = event.target.closest("li");
  if (!li) return;
  if (event.target.closest(".delete")) {
    li.remove();
  } else if (event.target.closest(".task-toggle")) {
    setDone(li, !li.classList.contains("done"));
  } else {
    return;
  }
  saveTasks();
  updateSummary();
});

clearCompleted.addEventListener("click", () => {
  list.querySelectorAll("li.done").forEach(li => li.remove());
  saveTasks();
  updateSummary();
});

for (const task of loadTasks()) {
  if (typeof task?.text === "string") list.appendChild(createTaskElement(task.text, Boolean(task.done)));
}
updateSummary();
