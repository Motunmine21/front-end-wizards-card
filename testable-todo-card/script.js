const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const title = document.querySelector('[data-testid="test-todo-title"]');
const status = document.querySelector('[data-testid="test-todo-status"]');
const timeRemaining = document.getElementById("timeRemaining");

// Checkbox toggle
checkbox.addEventListener('change', () => {
  if (checkbox.checked) {
    title.style.textDecoration = "line-through";
    status.textContent = "Done";
  } else {
    title.style.textDecoration = "none";
    status.textContent = "Pending";
  }
});

// Time remaining calculation
const dueDate = new Date("2026-04-16T18:00:00");

function updateTime() {
  const now = new Date();
  const diff = dueDate - now;

  if (diff <= 0) {
    timeRemaining.textContent = "Overdue!";
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);

  if (days > 0) {
    timeRemaining.textContent = `Due in ${days} day(s)`;
  } else {
    timeRemaining.textContent = `Due in ${hours} hour(s)`;
  }
}

updateTime();
setInterval(updateTime, 60000);

// Buttons
document.querySelector('[data-testid="test-todo-edit-button"]')
  .addEventListener('click', () => console.log("edit clicked"));

document.querySelector('[data-testid="test-todo-delete-button"]')
  .addEventListener('click', () => alert("Delete clicked"));