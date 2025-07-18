function addNewElement() {
  const input = document.getElementById("input");
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.className = "flex items-center justify-between bg-gray-100 p-2 rounded shadow";

  li.innerHTML = `
    <span onclick="toggleDone(this)" class="flex-1 cursor-pointer">${text}</span>
    <button onclick="deleteTask(this)" class="text-red-500 hover:text-red-700 ml-4">&times;</button>
  `;

  document.getElementById("task-list").appendChild(li);
  input.value = "";
  saveTasks();
}

function toggleDone(span) {
  span.classList.toggle("line-through");
  span.classList.toggle("text-gray-400");
  saveTasks();
}

function deleteTask(button) {
  button.parentElement.remove();
  saveTasks();
}