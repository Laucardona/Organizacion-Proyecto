import { tasks, setTasks } from "./states.js";

export function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function loadTasks() {
    const data = localStorage.getItem("tasks");
    if (data) {
        setTasks(JSON.parse(data));
    }
}