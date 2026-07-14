async function loadTasks() {
    const response = await fetch("/tasks");
    const tasks = await response.json();

    const taskList = document.getElementById("taskList");
    const counter = document.getElementById("counter");

    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.title}
            </span>

            <div>
                <button onclick="completeTask(${task.id})">
                    ✓
                </button>

                <button onclick="deleteTask(${task.id})">
                    X
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    counter.innerText = `Total Tasks: ${tasks.length}`;
}


async function addTask() {
    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        return;
    }

    await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: input.value
        })
    });

    input.value = "";

    loadTasks();
}


async function deleteTask(id) {

    await fetch(`/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}


async function completeTask(id) {

    await fetch(`/tasks/${id}`, {
        method: "PUT"
    });

    loadTasks();
}


loadTasks();