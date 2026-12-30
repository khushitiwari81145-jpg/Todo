const taskInput=
document.getElementById("task-input");
const addBtn=
document.getElementById("add-btn");
const taskList=
document.getElementById("task-list");
const taskCount=
document.getElementById("task-count");
const clearBtn=
document.getElementById("clear-btn");
const themeBtn=
document.getElementById("theme-btn");
const filterBtns=
document.querySelectorAll(".filter-btn");
let tasks=
JSON.parse(localStorage.getItem("tasks"))
|| [];
let currentfilter="all";
let darkMode=
localStorage.getItem("darkMode")==="true";
function applyTheme(){
    document.body.classList.toggle("dark",
        darkMode);
    themeBtn.textContent=darkMode
    ? "Light Mode"
    : "Dark Mode";
}
applyTheme();
function saveTasks(){
    localStorage.setItem("tasks",
        JSON.stringify(tasks));
    }
    function displayTasks(){
        taskList.innerHTML="";
        let filteredTasks=
        tasks.filter(function(task){
            if(currentfilter==="pending")
            {
                return !task.completed;
            }
            if(currentfilter===
                "completed"){
return task.completed;
             }
             return true;
    });
    filteredTasks.forEach(function(task)
{
    const li=document.createElement("li");
    li.className="task-item";
    if(task.completed){
        li.classList.add("completed");
}
const checkbox=
document.createElement("input");
checkbox.type="checkbox";
checkbox.checked=
task.completed;
checkbox.addEventListener("change",function(){
    task.completed=
    checkbox.checked;
    saveTasks();
    displayTasks();
});
const span=
document.createElement("span");
span.textContent=task.text;
span.addEventListener("dblclick",
    function(){
        const newText=prompt("Edit your task:", task.text);
        if(newText !== null && newText.trim() !==""){
            task.text=
            newText.trim();
            saveTasks();
            displayTasks();
        }
    });
    const deleteBtn=
    document.createElement("button");
    deleteBtn.textContent="Delete";
    deleteBtn.className="delete-btn";
    deleteBtn.addEventListener("click",function(){
        tasks=
        tasks.filter(function(t){
            return t.id !==task.id;
        });
        saveTasks();
        displayTasks();
    });
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
});
taskCount.textContent=
"Total Tasks:" + tasks.length + " | Completed: "  +
tasks.filter(function(t){
    return t.completed;
}).length;
    }
    function addTask(){
        const text=taskInput.value.trim();
        if(text===""){
            alert("please enter a task!");
            return;
        }
        const newTask={
            id:Date.now(),
            text:text,
            completed:false
        };
        tasks.push(newTask);
        saveTasks();
        taskInput.value="";
        displayTasks();
    }
    addBtn.addEventListener("click",
        addTask);
    taskInput.addEventListener("keydown",
        function(event){
            if(event.key==="Enter"){
                addTask();
            }
        });
        filterBtns.forEach(function(button){
            button.addEventListener("click",
                function(){
                    currentfilter=
                    button.dataset.filter;
                    filterBtns.forEach(function(btn){
                        btn.classList.remove("active");
                    });
                    button.classList.add("active");
                        displayTasks();
                    });
                });
                clearBtn.addEventListener("click",function(){
                    tasks=tasks.filter(function(task){
                        return !task.completed;
                    });
                    saveTasks();
                    displayTasks();
                });
                themeBtn.addEventListener("click",
                    function(){
                        darkMode=!darkMode;
                        localStorage.setItem("darkMode",
                            darkMode);
                            applyTheme();
});
        displayTasks();