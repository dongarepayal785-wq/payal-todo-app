
// Store all tasks in one array
let tasks = load();
let currentFilter = "all";

// Select HTML elements
const list = document.getElementById("list");
const count = document.getElementById("count");

// Display tasks on the webpage
function render() {

    // Clear the old list
    list.replaceChildren();

    // Display every task from the array
    const visibleTasks = tasks.filter(function(task) {

    if (currentFilter === "active") {
        return !task.done;
    }

    if (currentFilter === "done") {
        return task.done;
    }

    return true;

});

visibleTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.dataset.id = task.id;

        if (task.done) {
            li.classList.add("done");
        }

        // Task text
        const label = document.createElement("span");
        label.textContent = task.text;

        // Complete button
        const toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.dataset.action = "toggle";
        toggle.type = "button";

        // Delete button
        const del = document.createElement("button");
        del.textContent = "Delete";
        del.dataset.action = "delete";
        del.type = "button";

        // Add everything to the task list
        li.append(label, toggle, del);
        list.append(li);

    });

    // Update remaining task counter
    count.textContent =
        tasks.filter(function(task) {
            return !task.done;
        }).length + " left";
}

// Show the initial empty list
render();

// Select the form and input box
const form = document.getElementById("form");
const input = document.getElementById("text");

// Save tasks in browser storage
// Load saved tasks
function load() {
    try {
        const savedTasks = JSON.parse(
            localStorage.getItem("tasks")
        );

        return Array.isArray(savedTasks) ? savedTasks : [];

    } catch (error) {
        return [];
    }
}

// Keep your existing save function
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task when the form is submitted
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = input.value.trim();

    // Reject empty tasks
    if (text === "") {
        input.focus();
        return;
    }

    // Add task to the array
    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    // Clear input box
    input.value = "";

    // Save and display tasks
    save();
    render();

    input.focus();
});

// Handle Done and Delete button clicks
list.addEventListener("click", function(event) {

    // Identify the clicked button
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    // Get the task ID
    const li = button.closest("li");
    const id = Number(li.dataset.id);

    // Delete a task
    if (button.dataset.action === "delete") {

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

    }

    // Mark a task as complete or incomplete
    if (button.dataset.action === "toggle") {

        tasks.forEach(function(task) {

            if (task.id === id) {
                task.done = !task.done;
            }

        });

    }

    // Save and update the webpage
    save();
    render();

});
// Select filter and clear buttons
const filters = document.querySelector(".filters");

const clearCompletedButton =
    document.getElementById("clear-completed");

// Handle All, Active and Done filters
filters.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-filter]");

    if (!button) return;

    currentFilter = button.dataset.filter;

    render();

});

// Clear all completed tasks
clearCompletedButton.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();

});