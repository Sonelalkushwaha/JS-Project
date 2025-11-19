
const Quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don’t let yesterday take up too much of today.",
  "It’s not whether you get knocked down, it’s whether you get up.",
  "If you are working on something exciting, it will keep you motivated.",
  "Success is not in what you have, but who you are.",
  "Your time is limited, don’t waste it living someone else’s life.",
  "Dream bigger. Do bigger.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Don’t watch the clock; do what it does — keep going.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Do something today that your future self will thank you for.",
  "Don’t be afraid to give up the good to go for the great.",
  "Success doesn’t just find you. You have to go out and get it.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Dream it. Wish it. Do it.",
  "Stay positive, work hard, make it happen.",
  "The key to success is to focus on goals, not obstacles.",
  "Doubt kills more dreams than failure ever will.",
  "Don’t limit your challenges. Challenge your limits."
];


const buttonEl = document.querySelector("button");
const quotEl = document.querySelector("h1");

buttonEl.addEventListener("click",()=>{
    const index = Math.floor(Math.random()*20);
    quotEl.textContent = Quotes[index];
})