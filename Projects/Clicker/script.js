const body = document.querySelector("body");

body.addEventListener("click", (e)=>{
    console.log(e.clientX , e.clientY)

    const circleEl = document.createElement("div")
    circleEl.classList.add("circle");

    const language = ["Namste","Pranam","नमस्ते"]

    circleEl.textContent = language[Math.floor(Math.random()*3)]
    
    const color = ['red',"blue","green","yellow","pink","purple"]

    circleEl.style.backgroundColor = color[Math.floor(Math.random()*6)]

    circleEl.style.top = `${e.clientY-25}px`
    circleEl.style.left = `${e.clientX-25}px`

    body.append(circleEl)

    setTimeout(()=>{
        circleEl.remove()
    },5000)
})