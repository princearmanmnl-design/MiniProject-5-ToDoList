const input = document.getElementById("inputTask");
const addBtn = document.querySelector(".addTaskBtn");
const list = document.querySelector(".taskList");
const clrBtn = document.querySelector(".clearTask");


let tasks = [];

if(localStorage.getItem('tasks')){
  tasks = JSON.parse(localStorage.getItem('tasks'));
  stackTasks();
}

function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function createTaskObject(text){
  return{ id:Date.now().toString(), text: text.trim(), done: false};
}

function stackTasks(){
  list.innerHTML = '';
  tasks.forEach(task =>{
    const li = document.createElement('li');
    li.className = 'taskItem';
    li.dataset.id = task.id;

    li.innerHTML = `
    <div class = "taskLeft">
      <input type="checkbox" class= "taskDone" ${task.done ? 'checked' : ''}/>
      <span class= "taskText" ${task.done ? 'style = "text-decoration:line-through;opacity:.6"' : ''}>${task.text}</span>
      </div>
      <div>
      <button class="deleteBtn" aria-label= "Delete task">Delete
      </button>
      </div>
      `;
      list.appendChild(li);
  });
  saveTasks();
}

function addTask(){
  const text = input.value;
  if(!text.trim()) return;
  const task = createTaskObject(text);
  tasks.unshift(task);
  input.value= '';
  stackTasks();
  input.focus();
};

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", e => {
  if(e.key === 'Enter') addTask();
});

list.addEventListener("click", e=>{
  const li = e.target.closest('li');
  if(!li) return;
  const id = li.dataset.id;

  if(e.target.classList.contains('deleteBtn')){
    tasks = tasks.filter(t => t.id !== id);
    stackTasks();
    return;
  }
});

list.addEventListener("change", e => {
  if(e.target.classList.contains('taskDone')){
    const li = e.target.closest('li');
    const id = li.dataset.id;
    const task = tasks.find(t=> t.id === id);
    if(!task) return;
    task.done = e.target.checked;
    stackTasks();
  }
});

clrBtn.addEventListener("click", ()=>{
  if(!confirm('Clear All tasks?'))return;
  tasks = [];
  stackTasks();
});

