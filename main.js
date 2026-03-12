const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")
const list = document.getElementById("taskList")
const filter = document.getElementById("filter")

let tasks = []

addBtn.addEventListener("click", () => {

const text = input.value

if(text === "") return

const task = {
title: text,
complete: false 
}

tasks.push(task)

input.value = ""

render()
})


function toggleTask(index){

tasks[index].complete = !tasks[index].complete

render()

}


function render(){

list.innerHTML = ""

let filteredTasks = tasks

if(filter.value === "done"){
filteredTasks = tasks.filter(t => t.complete === true)
}

if(filter.value === "notdone"){
filteredTasks = tasks.filter(t => t.complete === false)
}

filteredTasks.forEach((task, index) => {

const li = document.createElement("li")

li.textContent = task.title

if(task.complete){
li.classList.add("done")
}else{
li.classList.add("notdone")
}

li.addEventListener("click", () => toggleTask(index))

list.appendChild(li)

})

}

filter.addEventListener("change", render)
