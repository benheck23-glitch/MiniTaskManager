
export function createTask(title) {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
        throw new Error("A feladat neve nem lehet üres!");
    }

    if (trimmedTitle.length > 120) {
        throw new Error("A feladat neve maximum 120 karakter lehet!");
    }

    return {
        id: crypto.randomUUID(),
        title: trimmedTitle,
        completed: false
    };
}

export function filterTasks(tasks, filter) {
    if (filter === "active") {
        return tasks.filter(task => !task.completed);
    }

    if (filter === "completed") {
        return tasks.filter(task => task.completed);
    }

    return tasks;
}
