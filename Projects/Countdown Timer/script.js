
const result = document.getElementById("result");

setInterval(() => {
    const currentTime  = Date.now();

const olampicTime = new Date(2028,6,14).getTime()

let timer = olampicTime - currentTime;

const day = Math.floor((timer)/(1000*60*60*24));
timer%=1000*60*60*24;

const hour = Math.floor((timer)/(1000*60*60));
timer%=1000*60*60;

const minute = Math.floor((timer)/(1000*60));
timer%=1000*60;

const second = Math.floor((timer)/(1000));
timer%=1000;

result.textContent = `Days:${day}  Hours:${hour} Minute: ${minute} Second: ${second}`
},1000 );



