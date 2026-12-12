const taskInput=document.getElementById("taskInput");
console.log(taskInput);
console.log("javascript is connected");
const addTask=document.getElementById("addTaskBtn");
console.log(addTask);
const taskList=document.getElementById("taskList");
console.log(taskList);
const taskCounter=document.getElementById("taskCounter");
console.log(taskCounter);

addTask.addEventListener("click",function(){
            const task=taskInput.value.trim();
             console.log(task);
            if(task==="") return;
             const li=document.createElement("li");
             li.textContent=task;
             const deleteBTN=document.createElement("button");
             deleteBTN.textContent="Delete";
             deleteBTN.addEventListener("click",function(){
             li.remove();
             taskCounter.textContent="Total Tasks:"+taskList.children.length;
             });
             const completeBTN=document.createElement("button");
             completeBTN.textContent="complete";
             completeBTN.addEventListener("click",function(){
               li.classList.toggle("completed");
             });
             li.append(completeBTN);
             li.append(deleteBTN);
              taskList.append(li);


                taskInput.value="";
                taskCounter.textContent="Total Tasks:"+taskList.children.length;
});