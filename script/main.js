import { tasks } from "./states.js";
import { loadTasks, saveTasks } from "./persistence.js";
import { renderTasks } from "./ui.js";
import { fetchTasksFromAPI } from "./service.js";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const apiButton = document.getElementById("load-api");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const value = input.value.trim();
    if (!value) return;

    tasks.push({
        title: value,
        completed: false,
    });

    input.value = "";
    saveTasks();
    renderTasks();
});

apiButton.addEventListener("click", async () => {
    try {
        const apiTasks = await fetchTasksFromAPI();

        apiTasks.forEach((t) => {
            tasks.push({
                title: t.title,
                completed: t.completed,
            });
        });

        saveTasks();
        renderTasks();
    } catch (error) {
        alert("Error cargando tareas");
    }
});

loadTasks();
renderTasks();