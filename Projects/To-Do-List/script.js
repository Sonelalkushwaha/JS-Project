const formEL = document.querySelector("form")
const allTaskEl = document.querySelector("#alltask")
const inputEl = document.querySelector("input")

formEL.addEventListener("submit",(e)=>{
    e.preventDefault()

    const text = inputEl.value.trim();

    if(text == "")
        return;

    const parant = document.createElement("div")

    const task = document.createElement("span")
    task.textContent = text

    task.style.marginRight = "20px"

    const deletebtn = document.createElement("button")
    deletebtn.textContent = "Delete"
    deletebtn.style.width = "50px"

    const donebtn = document.createElement("button")
    donebtn.textContent = "Done"
    donebtn.style.width = "50px"
    donebtn.style.marginRight = "10px"


    parant.append(task,donebtn,deletebtn)

    allTaskEl.append(parant)


    deletebtn.addEventListener("click",()=>{
        parant.remove()
    })

    donebtn.addEventListener("click",()=>{
        task.style.textDecoration = "line-through"
        task.style.color = "grey"
    })

    form.reset()
})






