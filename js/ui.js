const taskList = document.getElementById('taskList');

export const render = (tasks) => {
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');

        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.dataset.id = task.id;
        const span = document.createElement('span');
        span.textContent = task.text;

        const actions = document.createElement('div');
        actions.className = 'actions';

        const btnEdit = document.createElement('button');
        btnEdit.className = 'btn-edit';
        btnEdit.textContent = 'Editar';

        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-delete';
        btnDelete.textContent = 'Eliminar';

        actions.appendChild(btnEdit);
        actions.appendChild(btnDelete);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}
