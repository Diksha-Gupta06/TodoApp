let tasks = [];

let button = document.querySelector("#add-btn");
let input = document.querySelector("#task-input");
let taskContainer = document.querySelector("#task-container");
const themeToggle = document.querySelector(".switch input");

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTask(taskObj){
    const task = document.createElement("div");
    task.classList.add("task","task-list");

    if(taskObj.completed){
        task.classList.add("completed");
    }
    if(taskObj.important){
        task.classList.add("important");
    }

    task.innerHTML = `<div class="left-task-list">
                <label class="task-toggle">
                    <input type="checkbox">
                    <span class="circle"></span>
                </label>
                <p>${taskObj.text}</p>
            </div>
            <div class="right-task-list">
                <label class="star-toggle">
                    <input type="checkbox">
                    <span class="star"></span>
                </label>
                <button class="delete-task">
                    <i class="fa-solid fa-circle-minus"></i>
                </button>
            </div>`;

    const checkbox = task.querySelector(".task-toggle input");
    if(taskObj.completed){
        checkbox.checked = true;
    }
    const star = task.querySelector(".star-toggle input");
    if(taskObj.important){
        star.checked = true;
    }

    return task;
}

function addTask(){
    const taskText = input.value.trim();

    if(taskText === "") return;

    const taskObj = {
        text : taskText,
        completed : false,
        important : false
    }

    tasks.push(taskObj);

    const task = createTask(taskObj);
    taskContainer.appendChild(task);

    saveTasks();

    input.value = "";
}

button.addEventListener("click", addTask);
input.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

taskContainer.addEventListener("click",handleTaskClick);

function handleTaskClick(e){
    // console.log(e.target);

    //  .matches → checks exact element
    //  .closest() → goes upwards

    if(e.target.closest(".delete-task")){                   
        deleteTask(e.target);
    }

    if(e.target.matches(".task-toggle input")){
        toggleComplete(e.target);
    }

    if(e.target.matches(".star-toggle input")){
        toggleStar(e.target);
    }
}

function deleteTask(element){
    const task = element.closest(".task");

    const text = task.querySelector("p").innerText;
    tasks = tasks.filter(t => t.text !==text);
    saveTasks();

    task.remove();
}

function toggleComplete(element){
    const task = element.closest(".task");
    const text = task.querySelector("p").innerText;
    task.classList.toggle("completed");

    for(let t of tasks){
        if(t.text === text){
            t.completed = !t.completed;
            break;
        }
    }
    
    saveTasks();
}

function toggleStar(element){
    const task = element.closest(".task");
    const text = task.querySelector("p").innerText;

    task.classList.toggle("important");

    tasks.forEach(t => {
        if(t.text === text){
            t.important = !t.important;
        }
    });

    saveTasks();
}

function toggleTheme(){
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark);
}

function loadTheme(){
    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "true"){
        document.body.classList.add("dark");
        themeToggle.checked = true;
    }
}

loadTheme();

themeToggle.addEventListener("change",toggleTheme);

function loadTasks(){
    const saved = localStorage.getItem("tasks");

    if(!saved) return;

    tasks = JSON.parse(saved);

    tasks.forEach(taskObj => {
        const task = createTask(taskObj);
        taskContainer.appendChild(task);
    });
}

loadTasks();

