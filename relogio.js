
function showTime(){
    const date = new Date();
    const h = String(date.getHours()).padStart(2, "0");
    const m = String(date.getMinutes()).padStart(2, "0");
    const s = String(date.getSeconds()).padStart(2, "0");
    
    relogiofn = `${h}:${m}:${s}`;

    document.getElementById("relogio-id").innerHTML =  relogiofn;
    document.getElementById("relogio-id").textContent = relogiofn;
}

showTime()
setInterval(showTime, 1000)