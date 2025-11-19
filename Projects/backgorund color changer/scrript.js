
const parantEl = document.getElementById("parant");

parantEl.addEventListener("click",(e)=>{
    // console.log(e.target)

    const child = e.target;
    const body = document.querySelector("body");
    body.style.backgroundColor = child.id;
})