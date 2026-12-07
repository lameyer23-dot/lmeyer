const eventDate = new Date("2028-06-14T13:30:00");

function updateCountdown() {
    const now = new Date();
    const difference = eventDate - now;
    const timer = document.getElementById("timer");

    if (difference <= 0) {
        timer.textContent = "Showings start now until July 29th!";
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    timer.textContent = `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}

updateCountdown();
setInterval(updateCountdown, 1000);


function checkCountdown() {
   if (secsLeft === 0) stopCountdown();
}

function stopCountdown() {
   document.getElementById("Alert").textContent = "Showings start now until July 29th!"
   clearInterval(clockID);
}