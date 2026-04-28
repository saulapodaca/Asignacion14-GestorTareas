const API_URL = "http://localhost:8080/TasksAPI/api/task";

export let tasks = [];

export const getTasks = async () => {
    const response = await fetch(API_URL);
    tasks = await response.json();
    return tasks;
}

export const addTask = async (text) => {
    const response = await fetch(API_URL,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text, completed: false })
        });

    const newTask = await response.json();
    tasks.push(newTask);
    return tasks;
}

export const deleteTask = async (id) => {
    await fetch(`${API_URL}?id=${id}`, { method: 'DELETE' });
    tasks = tasks.filter(t => t.id !== id);
    return tasks;
}

export const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
        await fetch(`${API_URL}?id=${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ ...task, completed: !task.completed })
        });
        task.completed = !task.completed;
    }
    return tasks;
}

export const editTask = async (id, newTask) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
        await fetch(`${API_URL}?id=${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ ...task, text: newTask })
        });
        task.text = newTask;
    }
    return tasks;
}