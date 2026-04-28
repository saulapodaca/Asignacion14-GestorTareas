import * as state from './state.js';
import * as ui from './ui.js';

document.addEventListener('DOMContentLoaded', async () => {
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    const tasks = await state.getTasks();
    ui.render(tasks);

    addBtn.addEventListener('click', async ()=>{
        if (!taskInput.value.trim()) return;
        await state.addTask(taskInput.value);
        taskInput.value = '';
        ui.render(state.tasks);
    });

    taskInput.addEventListener('keypress', async (e) => {
        if (e.key === 'Enter') {
            await addBtn.click();
        }
    });

    taskList.addEventListener('click', async (e) => {
        const id = parseInt(e.target.closest('li').dataset.id);

        if (e.target.classList.contains('btn-delete')) {

            await state.deleteTask(id);

        }else if (e.target.classList.contains('btn-edit')) {

            const task = state.tasks.find(t => t.id === id);
            const newTask = prompt('Editar tarea: ', task.text);
            if (newTask) await state.editTask(id, newTask);

        }else if(e.target.tagName !== 'BUTTON') {

            await state.toggleTask(id);
        }

        ui.render(state.tasks);
    });
});

