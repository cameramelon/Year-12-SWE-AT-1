// Getting data from the backend

fetch("../json/leaderboardData.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        appendData(data);
    })
    .catch(function (err) {
        console.log("error: " + err);
    });

const dict = []

function appendData(data) {
    let index = 0;

    data.forEach(({id, username, score, date} = rows) => {
        dict[index] = `${username}-${score}-${date}`;
        index++;
    });

    // console.log(dict);

    updateLeaderboard();
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("../js/serviceworker.js").then((res) => console.log("service worker registered")).catch((err) => console.log("service worker not registered", err));
    });
}


// Search function

const input = document.getElementById("searchbar");

input.addEventListener("input", (event) => {
    updateLeaderboard();
});

function updateLeaderboard() {
    let string = `<tr><th class="th-position">Position</th><th class="th-name">Name</th><th class="th-time">Time</th><th class="th-date">Date</th></tr>`;
    let index = 0;

    const leaderboard = document.getElementById("leaderboard");

    for (let i = 0; i < dict.length; i++) {
        const values = dict[i].split("-");

        if (values[0].toLowerCase().includes(input.value.toLowerCase()) && index < 50) {
            if (index % 2 == 0) {
                string += `<tr class="tr-1">`;
            }
            else {
                string += `<tr class="tr-2">`;
            }

            date = values[2].split("/");

            string += `
                    <td class="td-position">#${i + 1}</td>
                    <td class="td-name">${values[0]}</td>
                    <td class="td-time">${timeFormat(parseFloat(values[1]))}</td>
                    <td class="td-date">${date[2]}/${date[1]}/${date[0]}&nbsp;&nbsp;(${timeAgo(values[2])})</td>
                </tr>
            `;

            index++;
        }
    }

    if (index == 0) {
        leaderboard.style = "visibility: hidden;";
    }
    else {
        leaderboard.style = "visibility: visible;";
    }

    leaderboard.innerHTML = string;
    // <p><strong>${i + 1}. ${values[0]}</strong><br>Time: ${timeFormat(parseFloat(values[1]))}<br>Date: ${values[2]} (${timeAgo(values[2])})</p>
}


// Timer

function timeFormat(time) {
    let milliseconds = Math.floor((time % 1) * 100);
    let seconds = Math.floor(time % 60);
    let minutes = Math.floor((time % 3600) / 60);
    let hours = Math.floor(time / 3600);

    if (hours >= 1) {
        return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s ${String(milliseconds).padStart(2, '0')}ms`;
    }
    else {
        return `${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s ${String(milliseconds).padStart(2, '0')}0ms`;
    }
}

function timeAgo(date) {
    const past = new Date(date).getTime();
    const seconds = Math.floor((Date.now() - past) / 1000);

    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

    const units = [
        { unit: 'year', seconds: 31536000 },
        { unit: 'month', seconds: 2592000 },
        { unit: 'day', seconds: 86400 },
        { unit: 'hour', seconds: 3600 },
        { unit: 'minute', seconds: 60 },
        { unit: 'second', seconds: 1 }
    ];

    for (const unit of units) {
        const count = Math.floor(seconds / unit.seconds);
        if (count >= 1) {
            return rtf.format(-count, unit.unit);
        }
    }
    return 'just now';
}