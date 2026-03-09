const taskContainer = document.querySelector("#taskContainer")
const formAddtask = document.querySelector("#formAddtask")
const taskInput = document.querySelector("#taskInput")

formAddtask.addEventListener("submit", function(event){
    event.preventDefault()
    if (taskInput.value.length > 2) { // n'envoi la tache que si elle fait plus de 2 caracteres
         addTask()
    }
   
})

function addTask(){
    const art = document.createElement('article')
    const para = document.createElement('p')
    para.textContent = taskInput.value
    art.appendChild(para)
    const button = document.createElement('button')
    button.textContent = "Supprimer"
    art.appendChild(button)
    button.addEventListener("click", function(){
        art.remove()
    })

    taskContainer.appendChild(art)

}


