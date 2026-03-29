const API = "http://localhost:5000/tasks";

async function addTask() {
    const title = document.getElementById('title').value;
    const assignedTo = document.getElementById('assignedTo').value;
    const deadline = document.getElementById('deadline').value;

    await fetch(API + "/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, assignedTo, deadline })
    });

    loadTasks();
}

async function loadTasks() {
    const res = await fetch(API);
    const data = await res.json();

    let output = "";

    data.forEach(task => {
        output += `
            <div>
                <h3>${task.title}</h3>
                <p>${task.assignedTo}</p>
                <p>${task.deadline}</p>
                <p>Status: ${task.status}</p>

                <button onclick="completeTask('${task._id}')">Complete</button>
                <button onclick="deleteTask('${task._id}')">Delete</button>
            </div>
        `;
    });

    document.getElementById("tasks").innerHTML = output;
}

async function completeTask(id) {
    await fetch(API + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Completed" })
    });

    loadTasks();
}

async function deleteTask(id) {
    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    loadTasks();
}

loadTasks();