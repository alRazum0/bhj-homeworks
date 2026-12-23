const tasksInput = document.getElementById("task__input");
const tasksForm = document.getElementById("tasks__form");
const tasksList = document.getElementById("tasks__list");

function addTask(text) {
    const task = document.createElement('div');
    task.classList.add('task');

    const title = document.createElement('div');
    title.classList.add('task__title');
    title.textContent = text;

    const remove = document.createElement('a');
    remove.classList.add('task__remove');
    remove.href = '#';
    remove.innerHTML = '&times;';

    task.appendChild(title);
    task.appendChild(remove);
    tasksList.appendChild(task);

    remove.addEventListener('click', (event) => {
        event.preventDefault();
        task.remove();
    });
};

tasksForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const text = tasksInput.value;

    if (text === '') {
        return;
    }

    addTask(text);

    tasksInput.value = '';
});