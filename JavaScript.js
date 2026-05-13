function updateCheck() {
    let date = new Date();
    let hrs = date.getHours();
    let min = date.getMinutes();
    let sec= date.getSeconds();
    let dayNum = date.getDay();

    let ampm = hrs >= 12 ? "PM" : "AM";

    hrs = hrs % 12;
    hrs = hrs ? hrs : 12; 

    let displayHrs = hrs < 10 ? "0" + hrs : hrs;
    let displayMin = min < 10 ? "0" + min : min;
    let displaySec = sec < 10 ? "0" + sec : sec;

    document.getElementById("hr").innerHTML = displayHrs;
    document.getElementById("mins").innerHTML = displayMin;
    document.getElementById("secs").innerHTML = displaySec;
    document.getElementById("ampm").innerHTML = ampm;

    const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    days.forEach(day => {
        document.getElementById("day-" + day).classList.remove("active");
    });
    let todayId = "day-" + days[dayNum];
    document.getElementById(todayId).classList.add("active");
}
updateCheck();

setInterval(updateCheck, 1000);