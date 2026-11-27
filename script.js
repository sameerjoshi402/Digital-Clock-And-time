const clock = document.getElementById("clock");
const dateText = document.getElementById("date");
const formatBtn = document.getElementById("formatBtn");

let use24Hour = false;

function updateClock() {

    const now = new Date();

    const timeOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: !use24Hour
    };

    const dateOptions = {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    };

    clock.textContent = new Intl.DateTimeFormat(
        undefined,
        timeOptions
    ).format(now);

    dateText.textContent = new Intl.DateTimeFormat(
        undefined,
        dateOptions
    ).format(now);
}

formatBtn.addEventListener("click", function() {

    use24Hour = !use24Hour;

    formatBtn.textContent = use24Hour
        ? "Switch to 12-Hour"
        : "Switch to 24-Hour";

    updateClock();

});

updateClock();

setInterval(updateClock, 1000);