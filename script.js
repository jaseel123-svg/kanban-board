let TaskData={};
const todo=document.querySelector("#todo");
const progress=document.querySelector("#progress");
const done=document.querySelector("#done");
const columns=[todo,progress,done];
let dragelement=null;

function addTask(title,desc,column){
    const div =document.createElement("div");
    div.classList.add("task")
    div.setAttribute("draggable","true");
    div.innerHTML=`
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
        `
    column.appendChild(div);
    div.addEventListener("drag",(e)=>{
        dragelement=div;
    })
    const deletebtn=div.querySelector("button");
    deletebtn.addEventListener("click",()=>{
        div.remove();
        updateTaskcount();
    })
    return div;
}
function updateTaskcount(){
    columns.forEach(col1=>{
            const tasks=col1.querySelectorAll(".task");
            const count=col1.querySelector(".right");
            TaskData[col1.id] =Array.from(tasks).map(t=>{
                return{
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText
                }
            })
            localStorage.setItem("tasks",JSON.stringify(TaskData));
            count.innerText= tasks.length;

        })
}

if(localStorage.getItem("tasks")){{
    const data=JSON.parse(localStorage.getItem("tasks"));
    for(const col in data){
        const column=document.querySelector(`#${col}`);
        data[col].forEach(task=>{
            addTask(task.title,task.desc,column);
        })
    }
    updateTaskcount();

}}
const tasks=document.querySelectorAll(".task");



tasks.forEach(task=>{
    task.addEventListener("drag",()=>{
        dragelement=task;
    })
})
function addDragEvent(col){
    col.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        col.classList.add("hover-over");
    })
    col.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        col.classList.remove("hover-over");
    })
    col.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })
    col.addEventListener("drop",(e)=>{
        e.preventDefault();
        // console.log("dropped",dragelement,col);
        
        col.appendChild(dragelement);
        col.classList.remove("hover-over");

        updateTaskcount();
    })

}
addDragEvent(todo);
addDragEvent(progress);
addDragEvent(done);
// Modal related logic
const togglemodalbtn= document.querySelector("#toggle-modal");
const modal=document.querySelector(".modal");
const modalbg=document.querySelector(".modal .bg");
const addtaskbtn=document.querySelector("#add-new-task")
togglemodalbtn.addEventListener("click",()=>{
    modal.classList.toggle("active");
})
modalbg.addEventListener("click",()=>{
    modal.classList.remove("active");
})
addtaskbtn.addEventListener("click",()=>{
    const tasktitle=document.querySelector("#task-title").value;
    const textarea=document.querySelector("#task-textarea").value;
    
    addTask(tasktitle,textarea,todo);
    updateTaskcount();
    document.querySelector("#task-title").value = "";
    document.querySelector("#task-textarea").value = "";
    modal.classList.remove("active");
})