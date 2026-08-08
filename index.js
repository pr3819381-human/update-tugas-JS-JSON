// ========================================
// 1. ARRAY TODO
// ========================================

let todos = [
  {
    id: 1,
    task: "Menyelesaikan tugas JavaScript",
    date: "2026-08-08T10:00",
    category: "Work",
    priority: "High",
    notes: "Gunakan array, object, boolean, dan DOM.",
    completed: false,
  },
  {
    id: 2,
    task: "Belajar DOM Manipulation",
    date: "2026-08-08T14:00",
    category: "Personal",
    priority: "Medium",
    notes: "Pelajari querySelector dan event listener.",
    completed: true,
  },
];

// ========================================
// 2. VARIABEL GLOBAL
// ========================================

let editingId = null;
let currentTab = "today";

let currentCalendarDate = new Date();

// ========================================
// 3. AMBIL ELEMENT HTML
// ========================================

const addTaskBtn = document.getElementById("addTaskBtn");

const taskModal = document.getElementById("taskModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelBtn = document.getElementById("cancelBtn");

const taskForm = document.getElementById("taskForm");

const modalTitle = document.getElementById("modalTitle");

const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");
const notesInput = document.getElementById("notesInput");

const todoList = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const remainingCount = document.getElementById("remainingCount");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const sortSelect = document.getElementById("sortSelect");

const todayTab = document.getElementById("todayTab");
const tomorrowTab = document.getElementById("tomorrowTab");

const clearCompletedBtn = document.getElementById("clearCompletedBtn");

const resultCount = document.getElementById("resultCount");

const themeBtn = document.getElementById("themeBtn");

const toast = document.getElementById("toast");

// Calendar
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const todayBtn = document.getElementById("todayBtn");

const currentMonth = document.getElementById("currentMonth");
const calendarDates = document.getElementById("calendarDates");
const calendarTaskCount = document.getElementById("calendarTaskCount");

// ========================================
// 4. FUNGSI MEMBUKA MODAL
// ========================================

function openModal() {
  editingId = null;

  modalTitle.textContent = "Add Task";

  taskForm.reset();

  priorityInput.value = "Medium";
  categoryInput.value = "Personal";

  // Default tanggal = sekarang
  const now = new Date();

  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);

  dateInput.value = localDate;

  taskModal.style.display = "flex";

  setTimeout(() => {
    taskModal.classList.add("show");
  }, 10);

  taskModal.setAttribute("aria-hidden", "false");

  taskInput.focus();
}

// ========================================
// 5. FUNGSI MENUTUP MODAL
// ========================================

function closeModal() {
  taskModal.classList.remove("show");

  taskModal.setAttribute("aria-hidden", "true");

  setTimeout(() => {
    taskModal.style.display = "none";
  }, 180);

  editingId = null;

  taskForm.reset();
}

// ========================================
// 6. FORMAT TANGGAL
// ========================================

function formatDate(dateString) {
  const date = new Date(dateString);

  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(dateString) {
  const date = new Date(dateString);

  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateTime(dateString) {
  return `${formatDate(dateString)} ${formatTime(dateString)}`;
}

// ========================================
// 7. CEK APAKAH TANGGAL = HARI INI
// ========================================

function isToday(dateString) {
  const date = new Date(dateString);
  const today = new Date();

  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

// ========================================
// 8. CEK APAKAH TANGGAL = BESOK
// ========================================

function isTomorrow(dateString) {
  const date = new Date(dateString);

  const tomorrow = new Date();

  tomorrow.setDate(tomorrow.getDate() + 1);

  return (
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear()
  );
}

// ========================================
// 9. FILTER TASK BERDASARKAN TAB
// ========================================

function filterByTab(task) {
  if (currentTab === "today") {
    return isToday(task.date);
  }

  if (currentTab === "tomorrow") {
    return isTomorrow(task.date);
  }

  return true;
}

// ========================================
// 10. RENDER TODO
// ========================================

function renderTodos() {
  let filteredTodos = [...todos];

  // ------------------------------
  // Filter Today / Tomorrow
  // ------------------------------

  filteredTodos = filteredTodos.filter(filterByTab);

  // ------------------------------
  // Search
  // ------------------------------

  const keyword = searchInput.value.toLowerCase().trim();

  if (keyword !== "") {
    filteredTodos = filteredTodos.filter((todo) => {
      return (
        todo.task.toLowerCase().includes(keyword) ||
        todo.notes.toLowerCase().includes(keyword) ||
        todo.category.toLowerCase().includes(keyword) ||
        todo.priority.toLowerCase().includes(keyword)
      );
    });
  }

  // ------------------------------
  // Filter Category
  // ------------------------------

  const selectedCategory = filterCategory.value;

  if (selectedCategory !== "all") {
    filteredTodos = filteredTodos.filter((todo) => {
      return todo.category === selectedCategory;
    });
  }

  // ------------------------------
  // Sorting
  // ------------------------------

  const sortType = sortSelect.value;

  if (sortType === "date") {
    filteredTodos.sort((a, b) => {
      return new Date(a.date) - new Date(b.date);
    });
  } else if (sortType === "priority") {
    const priorityValue = {
      High: 1,
      Medium: 2,
      Low: 3,
    };

    filteredTodos.sort((a, b) => {
      return priorityValue[a.priority] - priorityValue[b.priority];
    });
  } else if (sortType === "name") {
    filteredTodos.sort((a, b) => {
      return a.task.localeCompare(b.task);
    });
  }

  // ------------------------------
  // Kosongkan table
  // ------------------------------

  todoList.innerHTML = "";

  // ------------------------------
  // Empty state
  // ------------------------------

  if (filteredTodos.length === 0) {
    emptyState.classList.add("show");
  } else {
    emptyState.classList.remove("show");
  }

  // ------------------------------
  // Buat setiap task
  // ------------------------------

  filteredTodos.forEach((todo) => {
    const row = document.createElement("tr");

    if (todo.completed) {
      row.classList.add("row-completed");
    }

    // Checkbox
    const checkCell = document.createElement("td");
    checkCell.className = "check-column";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", () => {
      toggleComplete(todo.id);
    });

    checkCell.appendChild(checkbox);

    // Date
    const dateCell = document.createElement("td");

    dateCell.innerHTML = `
            <div class="date-text">
                ${formatDate(todo.date)}<br>
                ${formatTime(todo.date)}
            </div>
        `;

    // Task
    const taskCell = document.createElement("td");

    const taskName = document.createElement("span");

    taskName.className = "task-name";

    if (todo.completed) {
      taskName.classList.add("completed");
    }

    taskName.textContent = todo.task;

    taskCell.appendChild(taskName);

    // Category
    const categoryCell = document.createElement("td");

    categoryCell.innerHTML = `
            <span class="category ${todo.category.toLowerCase()}">
                ${todo.category}
            </span>
        `;

    // Priority
    const priorityCell = document.createElement("td");

    priorityCell.innerHTML = `
            <span class="priority ${todo.priority.toLowerCase()}">
                ${todo.priority}
            </span>
        `;

    // Notes
    const notesCell = document.createElement("td");

    notesCell.innerHTML = `
            <span class="notes-text">
                ${todo.notes || "-"}
            </span>
        `;

    // Action
    const actionCell = document.createElement("td");

    const actionButtons = document.createElement("div");

    actionButtons.className = "action-buttons";

    // Edit
    const editButton = document.createElement("button");

    editButton.className = "edit-btn";

    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {
      editTask(todo.id);
    });

    // Delete
    const deleteButton = document.createElement("button");

    deleteButton.className = "delete-btn";

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      deleteTask(todo.id);
    });

    actionButtons.appendChild(editButton);
    actionButtons.appendChild(deleteButton);

    actionCell.appendChild(actionButtons);

    // Masukkan semua cell
    row.appendChild(checkCell);
    row.appendChild(dateCell);
    row.appendChild(taskCell);
    row.appendChild(categoryCell);
    row.appendChild(priorityCell);
    row.appendChild(notesCell);
    row.appendChild(actionCell);

    todoList.appendChild(row);
  });

  resultCount.textContent = `${filteredTodos.length} task${filteredTodos.length !== 1 ? "s" : ""}`;

  updateDashboard();

  renderCalendar();
}

// ========================================
// 11. TAMBAH / UPDATE TASK
// ========================================

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskData = {
    task: taskInput.value.trim(),

    date: dateInput.value,

    category: categoryInput.value,

    priority: priorityInput.value,

    notes: notesInput.value.trim(),

    completed: false,
  };

  // ------------------------------
  // UPDATE
  // ------------------------------

  if (editingId !== null) {
    const index = todos.findIndex((todo) => todo.id === editingId);

    if (index !== -1) {
      // Boolean completed tetap dipertahankan
      todos[index] = {
        ...todos[index],
        ...taskData,
      };
    }

    showToast("Task berhasil diperbarui");
  }

  // ------------------------------
  // ADD
  // ------------------------------
  else {
    const newTodo = {
      id: Date.now(),

      ...taskData,
    };

    todos.push(newTodo);

    showToast("Task berhasil ditambahkan");
  }

  closeModal();

  renderTodos();
});

// ========================================
// 12. EDIT TASK
// ========================================

function editTask(id) {
  const todo = todos.find((todo) => todo.id === id);

  if (!todo) return;

  editingId = id;

  modalTitle.textContent = "Edit Task";

  taskInput.value = todo.task;

  dateInput.value = todo.date;

  categoryInput.value = todo.category;

  priorityInput.value = todo.priority;

  notesInput.value = todo.notes;

  taskModal.style.display = "flex";

  setTimeout(() => {
    taskModal.classList.add("show");
  }, 10);

  taskModal.setAttribute("aria-hidden", "false");

  taskInput.focus();
}

// ========================================
// 13. DELETE TASK
// ========================================

function deleteTask(id) {
  const todo = todos.find((todo) => todo.id === id);

  if (!todo) return;

  const confirmDelete = confirm(`Hapus task "${todo.task}"?`);

  if (!confirmDelete) return;

  todos = todos.filter((todo) => todo.id !== id);

  showToast("Task berhasil dihapus");

  renderTodos();
}

// ========================================
// 14. CHECKBOX / BOOLEAN
// ========================================

function toggleComplete(id) {
  const todo = todos.find((todo) => todo.id === id);

  if (!todo) return;

  // Boolean
  todo.completed = !todo.completed;

  if (todo.completed) {
    showToast("Task selesai ✓");
  } else {
    showToast("Task dikembalikan");
  }

  renderTodos();
}

// ========================================
// 15. CLEAR COMPLETED
// ========================================

clearCompletedBtn.addEventListener("click", function () {
  const completedTasks = todos.filter((todo) => todo.completed);

  if (completedTasks.length === 0) {
    showToast("Tidak ada task selesai");

    return;
  }

  const confirmClear = confirm(
    `Hapus ${completedTasks.length} task yang sudah selesai?`,
  );

  if (!confirmClear) return;

  todos = todos.filter((todo) => !todo.completed);

  showToast("Task selesai berhasil dihapus");

  renderTodos();
});

// ========================================
// 16. DASHBOARD
// ========================================

function updateDashboard() {
  const total = todos.length;

  const completed = todos.filter((todo) => todo.completed).length;

  const remaining = total - completed;

  totalCount.textContent = total;

  completedCount.textContent = completed;

  remainingCount.textContent = remaining;

  let progress = 0;

  if (total > 0) {
    progress = Math.round((completed / total) * 100);
  }

  progressText.textContent = `${progress}%`;

  progressBar.style.width = `${progress}%`;
}

// ========================================
// 17. TODAY / TOMORROW TAB
// ========================================

todayTab.addEventListener("click", function () {
  currentTab = "today";

  todayTab.classList.add("active");

  tomorrowTab.classList.remove("active");

  renderTodos();
});

tomorrowTab.addEventListener("click", function () {
  currentTab = "tomorrow";

  tomorrowTab.classList.add("active");

  todayTab.classList.remove("active");

  renderTodos();
});

// ========================================
// 18. SEARCH
// ========================================

searchInput.addEventListener("input", function () {
  renderTodos();
});

// ========================================
// 19. FILTER CATEGORY
// ========================================

filterCategory.addEventListener("change", function () {
  renderTodos();
});

// ========================================
// 20. SORT
// ========================================

sortSelect.addEventListener("change", function () {
  renderTodos();
});

// ========================================
// 21. DARK MODE
// ========================================

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀";

    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "☾";

    localStorage.setItem("theme", "light");
  }
});

// ========================================
// 22. LOAD DARK MODE
// ========================================

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");

    themeBtn.textContent = "☀";
  }
}

// ========================================
// 23. TOAST
// ========================================

let toastTimer;

function showToast(message) {
  clearTimeout(toastTimer);

  toast.textContent = message;

  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ========================================
// 24. CALENDAR
// ========================================

function renderCalendar() {
  calendarDates.innerHTML = "";

  const year = currentCalendarDate.getFullYear();

  const month = currentCalendarDate.getMonth();

  const monthName = currentCalendarDate.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  currentMonth.textContent = monthName;

  const firstDay = new Date(year, month, 1).getDay();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const previousMonthDays = new Date(year, month, 0).getDate();

  // ------------------------------
  // Previous month
  // ------------------------------

  for (let i = firstDay - 1; i >= 0; i--) {
    const cell = document.createElement("div");

    cell.className = "other-month";

    cell.innerHTML = `
            <span class="day-number">
                ${previousMonthDays - i}
            </span>
        `;

    calendarDates.appendChild(cell);
  }

  // ------------------------------
  // Current month
  // ------------------------------

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");

    cell.className = "calendar-cell";

    const isCurrentToday =
      day === new Date().getDate() &&
      month === new Date().getMonth() &&
      year === new Date().getFullYear();

    if (isCurrentToday) {
      cell.classList.add("today-cell");
    }

    const dayNumber = document.createElement("span");

    dayNumber.className = "day-number";

    dayNumber.textContent = day;

    cell.appendChild(dayNumber);

    const taskContainer = document.createElement("div");

    taskContainer.className = "calendar-tasks";

    // Task pada tanggal tersebut
    const dayTasks = todos.filter((todo) => {
      const date = new Date(todo.date);

      return (
        date.getDate() === day &&
        date.getMonth() === month &&
        date.getFullYear() === year
      );
    });

    dayTasks.forEach((todo) => {
      const taskButton = document.createElement("button");

      taskButton.className = "calendar-task";

      if (todo.completed) {
        taskButton.classList.add("done");
      }

      taskButton.textContent = todo.task;

      taskButton.title = todo.task;

      taskButton.addEventListener("click", () => {
        editTask(todo.id);
      });

      taskContainer.appendChild(taskButton);
    });

    cell.appendChild(taskContainer);

    calendarDates.appendChild(cell);
  }

  // ------------------------------
  // Next month
  // ------------------------------

  const totalCells = firstDay + daysInMonth;

  const remainingCells = Math.ceil(totalCells / 7) * 7 - totalCells;

  for (let i = 1; i <= remainingCells; i++) {
    const cell = document.createElement("div");

    cell.className = "other-month";

    cell.innerHTML = `
            <span class="day-number">
                ${i}
            </span>
        `;

    calendarDates.appendChild(cell);
  }

  calendarTaskCount.textContent = `${todos.length} total task`;
}

// ========================================
// 25. CALENDAR - PREVIOUS MONTH
// ========================================

prevMonth.addEventListener("click", function () {
  currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);

  renderCalendar();
});

// ========================================
// 26. CALENDAR - NEXT MONTH
// ========================================

nextMonth.addEventListener("click", function () {
  currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);

  renderCalendar();
});

// ========================================
// 27. CALENDAR - TODAY
// ========================================

todayBtn.addEventListener("click", function () {
  currentCalendarDate = new Date();

  renderCalendar();
});

// ========================================
// 28. BUTTON ADD TASK
// ========================================

addTaskBtn.addEventListener("click", function () {
  openModal();
});

// ========================================
// 29. CLOSE MODAL
// ========================================

closeModalBtn.addEventListener("click", function () {
  closeModal();
});

cancelBtn.addEventListener("click", function () {
  closeModal();
});

// ========================================
// 30. KLIK AREA LUAR MODAL
// ========================================

taskModal.addEventListener("click", function (event) {
  if (event.target === taskModal) {
    closeModal();
  }
});

// ========================================
// 31. ESC UNTUK CLOSE MODAL
// ========================================

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    if (taskModal.classList.contains("show")) {
      closeModal();
    }
  }
});

// ========================================
// 32. INISIALISASI
// ========================================

loadTheme();

renderTodos();

renderCalendar();
