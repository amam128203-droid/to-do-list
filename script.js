const inputTask = document.getElementById("input-task");
const taskList = document.getElementById("task-list");
const btn = document.querySelector(".btn");
const deleteBtn = document.getElementById("delete-all");

function addTask() {
    let taskValue = inputTask.value;

    if(!taskValue){
        alert("You must add value");
    } else{
        let li =document.createElement("li");
        let span = document.createElement("span");

        li.innerHTML = taskValue;
        taskList.appendChild(li);

        span.innerHTML ="&times;";
        li.appendChild(span);
    }


    inputTask.value = "";
    setTask();
}

btn.addEventListener("click",addTask);

deleteBtn.addEventListener("click",function() {
    if(confirm("Are You Sure About Delete All Tasks")){
        taskList.innerHTML = "";
        setTask();
    }
    
})

taskList.addEventListener("click", function(e){
   if(e.target.tagName === "LI") {
     e.target.classList.toggle("checked");
     setTask();
   } else if(e.target.tagName === "SPAN") {
     e.target.parentElement.remove() ;
     setTask();
   }

});

inputTask.addEventListener("keydown", function(e) {
    if(e.key === "Enter") {
        addTask();
    }
   
})



function setTask(){
    localStorage.setItem("lists",taskList.innerHTML)
}
    
function loadTasks() {
    taskList.innerHTML =localStorage.getItem("lists");
}

loadTasks();