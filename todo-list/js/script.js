
// Get HTML elements
let input = document.getElementById("task-input");
let addButton = document.getElementById("add-button");
let taskList = document.getElementById("task-list");
let taskCount = document.getElementById("task-count");
let clearButton = document.getElementById("clear-button");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display all tasks
function displayTasks() {
    taskList.innerHTML = "";

    let remaining = 0;

    tasks.forEach(function(task, index) {
        let li = document.createElement("li");
        let span = document.createElement("span");
        let deleteButton = document.createElement("button");

        span.textContent = task.name;
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        // Check if task is completed
        if (task.done) {
            span.className = "completed";
        } else {
            remaining++;
        }

        // Mark task as completed
        span.addEventListener("click", function() {
            tasks[index].done = !tasks[index].done;
            saveTasks();
        });

        // Delete task
        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });

    taskCount.textContent = "Tasks remaining: " + remaining;
}

// Save tasks in local storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Add a new task
function addTask() {
    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        done: false
    });

    input.value = "";
    saveTasks();
}

// Add task using button
addButton.addEventListener("click", addTask);

// Add task using Enter key
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Clear all tasks
clearButton.addEventListener("click", function() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        saveTasks();
    }
});

// Show saved tasks when page opens
displayTasks();
