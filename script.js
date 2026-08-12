function wakeUp() {
    document.getElementById("message").innerText =
        "GOOD MORNING!! WAKE UP!!";
}

function lunch() {
    document.getElementById("message").innerText =
        "LET'S HAVE SOME HEALTHY LUNCH!!";
}

function nap() {
    document.getElementById("message").innerText =
        "GET SOME SLEEP!!";
}

function night() {
    document.getElementById("message").innerText =
        "GOOD NIGHT!!";
}


// Clock

function clock() {

    let date = new Date();

    let hour = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();

    let ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12 || 12;

    document.getElementById("clock").innerText =
        hour + ":" + min + ":" + sec + " " + ampm;
}

setInterval(clock, 1000);

clock();