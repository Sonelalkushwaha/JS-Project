const form = document.querySelector("form")
const answer = {
    q1: "Sachin Tendulkar",
    q2: "West Indies",
    q3: "Sachin Tendulkar",
    q4: "264",
    q5: "Muttiah Muralitharan"
}
form.addEventListener("click",(e)=>{
    e.preventDefault()

    const data = new FormData(form)

    let finelScore = 0;

    for(let [name,value] of data.entries()){
        if(answer[name] == value);
            finelScore++;
    }

    document.getElementById("result").textContent = `Your Score is ${finelScore} Out of 5`
})