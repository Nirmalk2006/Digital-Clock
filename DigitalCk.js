const clock = document.querySelector('#clock');

function updateClock() {
    const now = new Date();
    console.log(now.toLocaleTimeString());
    clock.innerHTML = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();