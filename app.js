const inputField = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

function createTaskItem(taskText) {
    const li = document.createElement('li');
    li.textContent = taskText;
    taskList.appendChild(li); 
    let close = document.createElement('span');
    li.appendChild(close);
    close.innerHTML = '\u00d7'; // Unicode for '×'
    saveData()
}
taskList.addEventListener('click', function(e) {
    if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
    }
    else if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData();
    }
}, false);

addTaskBtn.addEventListener('click', () => {
    const taskText = inputField.value.trim();
    if (taskText !== '') {
        createTaskItem(taskText);
        inputField.value = ''; }
    else alert('Please enter a task.');
    })
    inputField.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTaskBtn.click(); 
        }});


    function saveData() {
        localStorage.setItem('tasks', taskList.innerHTML);
    }
    function showTasks() {
        taskList.innerHTML = localStorage.getItem('tasks');
    }
    showTasks();
