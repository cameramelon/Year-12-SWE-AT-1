// Getting data from the backend

fetch("../json/upgradeData.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        appendData(data);
    })
    .catch(function (err) {
        console.log("error: " + err);
    });

const dict = {1: [""], 2: [""], 3: [""], 4: [""], 5: [""], 6: [""], 7: [""], 8: [""], 9: [""], 10: [""], 11: [""], 12: [""], 13: [""], 14: [""], 15: [""], 16: [""], 17: [""], 18: [""], 19: [""], 20: [""], 21: [""], 22: [""], 23: [""], 24: [""], 25: [""], 26: [""], 27:[""]};

function appendData(data) {
    let string = "";

    data.forEach(({id, monkeyname, category, u1xx, u2xx, u3xx, u4xx, u5xx, ux1x, ux2x, ux3x, ux4x, ux5x, uxx1, uxx2, uxx3, uxx4, uxx5, Paragon} = rows) => {
        dict[id].push(u1xx, u2xx, u3xx, u4xx, u5xx, ux1x, ux2x, ux3x, ux4x, ux5x, uxx1, uxx2, uxx3, uxx4, uxx5, Paragon);
        string += `
            <div class="table">
            <h3 class="table-name">${monkeyname}\n</h3>
            <img src="../images/upgradeicons/${monkeyname}.png" alt="${monkeyname} Tower Icon" class="table-icon1">
            <img src="../images/upgradeicons/${category}.png" alt="${category} Icon" class="table-icon2">
            <table class="table-table">
            <tr class="table-header">
            <th class="table-column1">Path</th> <th class="table-column2">Upgrade Name</th><th class="table-column1">Path</th> <th class="table-column2">Upgrade Name</th><th class="table-column1">Path</th> <th class="table-column2">Upgrade Name</th>
            </tr>
            <tr class="table-row1"><td class="table-label">1xx</td><td id="${id}-1"></td><td class="table-label">x1x</td><td id="${id}-6" ></td><td class="table-label">xx1</td><td id="${id}-11"></td></tr>
            <tr class="table-row2"><td class="table-label">2xx</td><td id="${id}-2"></td><td class="table-label">x2x</td><td id="${id}-7" ></td><td class="table-label">xx2</td><td id="${id}-12"></td></tr>
            <tr class="table-row1"><td class="table-label">3xx</td><td id="${id}-3"></td><td class="table-label">x3x</td><td id="${id}-8" ></td><td class="table-label">xx3</td><td id="${id}-13"></td></tr>
            <tr class="table-row2"><td class="table-label">4xx</td><td id="${id}-4"></td><td class="table-label">x4x</td><td id="${id}-9" ></td><td class="table-label">xx4</td><td id="${id}-14"></td></tr>
            <tr class="table-row1"><td class="table-label">5xx</td><td id="${id}-5"></td><td class="table-label">x5x</td><td id="${id}-10"></td><td class="table-label">xx5</td><td id="${id}-15"></td></tr>
        `;

        if (Paragon != "") {
            string += `<tr class="table-row2" style="height: 2rem;"><td class="table-label">Paragon</td><td colspan="5" id="${id}-16"></td></tr>`;
        }

        string += `</table></div>`;
    });

    document.querySelector(".container-quiz").innerHTML = string;
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("../js/serviceworker.js").then((res) => console.log("service worker registered")).catch((err) => console.log("service worker not registered", err));
    });
}


// Declaring Variables

let count = 0;  // How many correct upgrades the user has guessed
let target = 419;  // How many upgrades there are


// Function that loops every ms

function func() {
    const textInput = document.getElementById("input");
    const timerText = document.getElementById("timer");
    const countText = document.getElementById("count");

    if (timer) {
        timerText.innerHTML = `<strong>Time:</strong> ${timeFormat(time)}`;
        countText.innerHTML = `<strong>Count:</strong> ${count}/${target}`;
    }
    else {
        return;
    }

    Object.values(dict).forEach((value, index) => {
        value.forEach((upgradename) => {
            if (textInput.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase() === upgradename.replace(/[^a-zA-Z0-9]/g, "").toUpperCase() && textInput.value != "") {
                tablebox = document.getElementById(index + 1 + "-" + value.indexOf(upgradename),);

                if (tablebox.innerHTML != "") {
                    return;
                }

                textInput.value = "";
                tablebox.innerHTML = upgradename;

                tablebox.classList.add("glow");
                setTimeout(() => {tablebox.classList.remove("glow");}, 250);

                count += 1;
            }
        });
    });

    if (count >= target || textInput.value == "pneumonoultramicroscopicsilicovolcanoconiosis") {
        const winscreen = document.getElementById("winscreen");
        const finalTimeText = document.getElementById("finalTimer");
        const upgradeTimeText = document.getElementById("upgradeTime");

        textInput.value = "";
        count = 0;

        timer = false;

        winscreen.style = "animation: fadeIn 0.4s ease-out forwards; pointer-events: auto;"
        finalTimeText.innerHTML = `Final Time: ${timeFormat(time)}`;
        upgradeTimeText.innerHTML = `Time: ${timeFormat(time / target)}/upgrade`;

        const overlay = document.getElementById("overlay");
        overlay.style = "opacity: 0.5;"
    }
}

const intervalId = setInterval(func, 1);


// Submission of data to the backend

document.getElementById("submitTime").addEventListener("submit", async function (event) {
    event.preventDefault();

    const score = document.getElementById("form-score");
    score.value = time;

    const date = document.getElementById("form-date");
    date.value = new Date();

    const formData = new URLSearchParams(new FormData(this));

    const response = await fetch("/submit", {
        method: "POST",
        body: formData
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Server returned an error:", response.status, errorText);
        return;
    }

    const result = await response.json();
    this.reset();


    document.getElementById("form-label").remove()
    document.getElementById("form-username").remove()
    document.getElementById("form-button").remove()
    score.remove();

    document.getElementById("form-title").innerHTML = "Thanks for submitting!";
});


// Start/give up button

const startbutton = document.getElementById("start-button");

startbutton.addEventListener('click', () => {
    startbutton.innerHTML = "I've given up";
    startbutton.style = "background-color: #c5afcf; font-weight: bold;"
    
    if (timer == false) {
        timer = true;
    }
    else {
        giveUp();
    }
});

function giveUp() {
    Object.values(dict).forEach((value, index) => {
        value.forEach((upgradename) => {
            if (upgradename != "") {
                tablebox = document.getElementById(index + 1 + "-" + value.indexOf(upgradename));

                if (tablebox.innerHTML.trim() === "" && tablebox != null) {
                    tablebox.style = "color: red;";
                    tablebox.innerHTML = upgradename;
                }
            }
        });
    });

    const textbox = document.getElementById("textbox");
    textbox.remove();
}


// Information buttons

const infopanel = document.getElementById("info-panel");
const button1 = document.getElementById("info-button");
const button2 = document.getElementById("info-button-close");

button1.addEventListener('click', () => {
    infopanel.style = "opacity: 100; pointer-events: auto;";
});

button2.addEventListener('click', () => {
    infopanel.style = "opacity: 0; pointer-events: none;";
});


// Timer

let time = 0;
let timer = false;

function timeFormat(time) {
    let milliseconds = Math.floor((time % 1) * 100);
    let seconds = Math.floor(time % 60);
    let minutes = Math.floor((time % 3600) / 60);
    let hours = Math.floor(time / 3600);

    if (hours >= 1) {
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`;
    }
    else {
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`;
    }
}

setInterval(() => {
    if (timer) {
        time += 0.01;
    }
}, 10);
