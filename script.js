const STORAGE_KEY = "todo-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("input");
const list = document.getElementById("task-list");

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
    text: li.querySelector(".task-text").textContent,
    done: li.classList.contains("done"),
  }));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // storage full or disabled (e.g. private mode): the list still works, it just isn't kept
  }
}

// ---------- rendering ----------

function setDone(li, done) {
  li.classList.toggle("done", done);
  const text = li.querySelector(".task-text");
  text.classList.toggle("line-through", done);
  text.classList.toggle("text-gray-400", done);
  text.setAttribute("aria-pressed", String(done));
}

function createTaskElement(text, done = false) {
  const li = document.createElement("li");
  li.className = "flex items-center justify-between bg-gray-100 p-2 rounded shadow";

  // a button so the task can also be toggled with the keyboard
  const textButton = document.createElement("button");
  textButton.type = "button";
  textButton.className = "task-text flex-1 cursor-pointer text-left";
  textButton.textContent = text; // textContent, never innerHTML: shows the text exactly as typed

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete text-red-500 hover:text-red-700 ml-4";
  deleteButton.setAttribute("aria-label", `Delete "${text}"`);
  deleteButton.textContent = "×"; // ×

  li.append(textButton, deleteButton);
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
});

list.addEventListener("click", event => {
  const li = event.target.closest("li");
  if (!li) return;
  if (event.target.closest(".delete")) {
    li.remove();
  } else if (event.target.closest(".task-text")) {
    setDone(li, !li.classList.contains("done"));
  } else {
    return;
  }
  saveTasks();
});

for (const task of loadTasks()) {
  if (typeof task?.text === "string") list.appendChild(createTaskElement(task.text, Boolean(task.done)));
}
