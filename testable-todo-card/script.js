// ======================
// ELEMENT 
// ======================

const $ = (selector) => document.querySelector(selector);

const checkbox = $('[data-testid="test-todo-complete-toggle"]');
const titleEl = $('[data-testid="test-todo-title"]');
const descEl = $('[data-testid="test-todo-description"]');
const priorityEl = $('[data-testid="test-todo-priority"]');
const statusEl = $('[data-testid="test-todo-status"]');
const dueDateEl = $('[data-testid="test-todo-due-date"]');
const timeRemaining = document.getElementById("timeRemaining");

const editBtn = $('[data-testid="test-todo-edit-button"]');
const editForm = $('[data-testid="test-todo-edit-form"]');
const viewMode = document.getElementById("view-mode");

const titleInput = $('[data-testid="test-todo-edit-title-input"]');
const descInput = $('[data-testid="test-todo-edit-description-input"]');
const priorityInput = $('[data-testid="test-todo-edit-priority-select"]');
const dateInput = $('[data-testid="test-todo-edit-due-date-input"]');

const saveBtn = $('[data-testid="test-todo-save-button"]');
const cancelBtn = $('[data-testid="test-todo-cancel-button"]');

// ======================
// STATE
// ======================

let dueDate = dueDateEl
  ? new Date(dueDateEl.getAttribute("datetime"))
  : new Date();

// ======================
// (TESTABLE LOGIC)
// ======================

function setCompleted(isDone) {
  statusEl.textContent = isDone ? "Done" : "Pending";
  titleEl.classList.toggle("completed", isDone);
}

function updatePriorityClass(value) {
  const val = value.toLowerCase().trim();

  priorityEl.classList.remove("low", "medium", "high");

  if (val.includes("low")) priorityEl.classList.add("low");
  else if (val.includes("medium")) priorityEl.classList.add("medium");
  else if (val.includes("high")) priorityEl.classList.add("high");
}

function syncViewToState() {
  titleEl.textContent = titleInput.value;
  descEl.textContent = descInput.value;

  priorityEl.textContent = priorityInput.value;
  updatePriorityClass(priorityInput.value);

  const newDate = new Date(dateInput.value);
  dueDate = newDate;

  dueDateEl.textContent = `Due ${newDate.toDateString()}`;
  dueDateEl.setAttribute("datetime", newDate.toISOString());
}

// ======================
// CHECKBOX 
// ======================

if (checkbox) {
  checkbox.addEventListener("change", () => {
    setCompleted(checkbox.checked);
  });
}

// ======================
// EDIT MODE
// ======================

if (editBtn) {
  editBtn.addEventListener("click", () => {
    viewMode.style.display = "none";
    editForm.hidden = false;

    titleInput.value = titleEl.textContent;
    descInput.value = descEl.textContent;
    priorityInput.value = priorityEl.textContent;

    dateInput.value = new Date(dueDateEl.getAttribute("datetime"))
      .toISOString()
      .slice(0, 16);
  });
}

// ======================
// SAVE (TEST STABLE)
// ======================

if (saveBtn) {
  saveBtn.addEventListener("click", () => {
    syncViewToState();

    viewMode.style.display = "block";
    editForm.hidden = true;
  });
}

// ======================
// CANCEL 
// ======================

if (cancelBtn) {
  cancelBtn.addEventListener("click", () => {
    editForm.hidden = true;
    viewMode.style.display = "block";
  });
}

// ======================
// TIME REMAINING 
// ======================

function updateTime() {
  if (!dueDateEl || !timeRemaining) return;

  const now = new Date();
  const diff = dueDate - now;

  if (statusEl.textContent === "Done") {
    timeRemaining.textContent = "Completed";
    return;
  }

  if (diff <= 0) {
    timeRemaining.textContent = "Overdue!";
    return;
  }

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    timeRemaining.textContent = `Due in ${days} day(s)`;
  } else if (hours > 0) {
    timeRemaining.textContent = `Due in ${hours} hour(s)`;
  } else {
    timeRemaining.textContent = `Due in ${minutes} minute(s)`;
  }
}

updateTime();
setInterval(updateTime, 60000);