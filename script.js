
let timeLeft = 120;
let timerInterval = null;
let started = false;
let finished = false;

let results = JSON.parse(
    localStorage.getItem("fastFingersResults") || "[]"
);

const area = document.getElementById("typingArea");

const passages = [
    {
        title: "The Journey Towards Success",
        text: "Success is not something that comes easily to everyone. It requires hard work, patience, dedication, confidence and a strong determination to achieve our goals. Every person has different dreams and ambitions in life, but only those who work consistently can turn their dreams into reality. Sometimes we face difficulties, failures and unexpected challenges, but these experiences teach us important lessons and make us stronger. We should never lose hope when things become difficult because every small step takes us closer to success. Time is one of the most valuable things in our life, and we should always use it wisely. Students should develop good habits, improve their knowledge, learn new skills and practice regularly to become successful in their careers. Technology has also become an important part of our daily life. Computers, mobile phones and the internet help us communicate, study, work and share information with people around the world. However, we should use technology carefully and focus on activities that improve our skills and knowledge. Reading books, learning programming, practising typing and solving problems can improve our thinking ability and confidence. Teamwork, discipline and positive thinking are also important qualities that help people achieve great things. We should respect others, support our friends and learn from our mistakes instead of blaming others. Remember that success is not only about winning a competition or getting good marks; it is also about becoming a better person every day. Believe in yourself, stay focused on your goals and never stop learning because hard work and continuous practice can create a bright future."
    },
    {
        title: "The Power of Technology and Innovation",
        text: "Technology has become an essential part of our modern world. It has changed the way people communicate, learn, travel, work and entertain themselves. In the past, people had to spend many hours completing tasks that can now be done within a few minutes with the help of computers and modern devices. The internet has made information easily available to everyone, allowing students to learn new subjects, explore different ideas and improve their knowledge from anywhere in the world. Education has become more interesting because students can attend online classes, watch educational videos, read digital books and participate in interactive learning activities. Businesses also use technology to manage their work, communicate with customers and improve productivity. Artificial intelligence, robotics and automation are creating new opportunities in different industries and helping people solve complicated problems. However, technology also comes with certain responsibilities. Spending too much time on mobile phones, social media and online games can affect our daily routine and reduce our productivity. Therefore, it is important to maintain a balance between the digital world and real life. We should use technology to develop useful skills, gain knowledge and make our lives easier. Every student should understand the importance of computer education because digital knowledge is becoming necessary in almost every profession. Learning programming languages, improving typing speed and understanding computer applications can help students prepare for future opportunities. Innovation begins with curiosity, creativity and the courage to try something new. We should not be afraid of making mistakes because every mistake provides an opportunity to learn and improve. A successful future depends on how effectively we use the knowledge and resources available to us. Technology is powerful, but our ideas, decisions and actions determine how useful it becomes in our lives."
    },
    {
        title: "The Importance of Teamwork and Leadership",
        text: "Teamwork is one of the most important qualities required for success in every area of life. Whether we are studying in school, working in an office or participating in a competition, working together helps us achieve better results. Every person has different skills, ideas and abilities, and when people combine their strengths, they can solve problems more easily. A good team always supports its members, respects different opinions and works together towards a common goal. Leadership is also an important part of teamwork because a good leader guides the team, motivates everyone and helps them stay focused during difficult situations. A successful leader does not simply give instructions but also listens to others, understands their problems and encourages them to share their ideas. Communication plays a major role in building strong relationships between team members. When people communicate clearly, misunderstandings can be avoided and work can be completed more efficiently. Trust, honesty, discipline and responsibility are the foundations of a successful team. Sometimes disagreements may happen, but instead of arguing, team members should discuss their differences and find a positive solution. We should learn to appreciate the achievements of others and never feel discouraged by someone else's success. Every challenge gives us an opportunity to improve our abilities and become more confident. Students can develop teamwork and leadership skills by participating in group activities, sports, projects and competitions. These experiences teach us how to manage time, make decisions and handle responsibilities. Remember that a strong team is not created by one talented person but by people who respect, encourage and support each other. When we work together with dedication and a positive attitude, even difficult goals can become achievable."
    }
];

let passage = passages[0].text;

document.getElementById("passage").innerText = passage;

document.getElementById("passageSelect").addEventListener("change", function () {
    if (started) return;

    passage = passages[Number(this.value)].text;
    document.getElementById("passage").innerText = passage;
});

function startTest() {
    if (started || finished) return;

    const name = document.getElementById("participant").value.trim();
    const id = document.getElementById("participantID").value.trim();

    if (!name || !id) {
        alert("Please enter participant name and ID!");
        return;
    }

    area.value = "";
    area.disabled = false;
    started = true;
    area.focus();

    timerInterval = setInterval(() => {
        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        document.getElementById("timer").innerText =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        calculateScore();

        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

area.addEventListener("input", calculateScore);

function calculateScore() {
    const typed = area.value;
    let correct = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === passage[i]) {
            correct++;
        }
    }

    const elapsed = 120 - timeLeft;
    const minutes = Math.max(elapsed / 60, 1 / 60);

    const wpm = Math.round((correct / 5) / minutes);
    const accuracy = typed.length
        ? Math.round((correct / typed.length) * 100)
        : 0;

    document.getElementById("speed").innerText = "WPM: " + wpm;
    document.getElementById("accuracy").innerText =
        "Accuracy: " + accuracy + "%";
}

function finishTest() {
    if (finished) return;
    if (!started) return;

    clearInterval(timerInterval);
    area.disabled = true;
    started = false;
    finished = true;

    const name = document.getElementById("participant").value.trim();
    const id = document.getElementById("participantID").value.trim();

    results.push({
        id: id,
        name: name,
        round: document.getElementById("round").value,
        wpm: document.getElementById("speed").innerText.replace("WPM: ", ""),
        accuracy: document.getElementById("accuracy").innerText.replace("Accuracy: ", "")
    });
    localStorage.setItem(
    "fastFingersResults",
    JSON.stringify(results)
    );

    showLeaderboard();

    updateAdminPanel();

    alert("Test finished! Participant result saved.");
}

function exportResults() {
    if (results.length === 0) {
        alert("No results available!");
        return;
    }

    const headings = ["Participant ID", "Name", "Round", "WPM", "Accuracy"];

    const rows = results.map(r => [
        r.id, r.name, r.round, r.wpm, r.accuracy
    ]);

    const csv = [headings, ...rows]
        .map(row => row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(","))
        .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Fast_Fingers_Results.csv";
    link.click();

    URL.revokeObjectURL(url);
}

function nextParticipant() {
    if (started) {
        alert("Please finish the current test first!");
        return;
    }

    timeLeft = 120;
    finished = false;

    document.getElementById("participant").value = "";
    document.getElementById("participantID").value = "";

    area.value = "";
    area.disabled = true;

    document.getElementById("timer").innerText = "02:00";
    document.getElementById("speed").innerText = "WPM: 0";
    document.getElementById("accuracy").innerText = "Accuracy: 0%";

    document.getElementById("participant").focus();
}

function showLeaderboard() {

    let sortedResults = [...results].sort(
        (a, b) => b.wpm - a.wpm
    );

    let leaderboard = document.getElementById("leaderboard");

    leaderboard.innerHTML = "";

    sortedResults.forEach((result, index) => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${result.name}</td>
            <td>${result.id}</td>
            <td>${result.wpm}</td>
            <td>${result.accuracy}%</td>
        `;

        leaderboard.appendChild(row);

    });
}

function updateAdminPanel() {

    document.getElementById("totalParticipants").innerText =
        results.length;

    let highest = 0;

    results.forEach(function(result) {
        if (result.wpm > highest) {
            highest = result.wpm;
        }
    });

    document.getElementById("highestWPM").innerText =
        highest;
}

function clearResults() {

    let confirmClear = confirm(
        "Are you sure you want to delete all results?"
    );

    if (confirmClear) {

        results = [];

        localStorage.removeItem("fastFingersResults");

        showLeaderboard();

        updateAdminPanel();

        alert("All results cleared!");
    }
}
showLeaderboard();
updateAdminPanel();

function adminLogin() {

    let username =
        document.getElementById("adminUsername").value;

    let password =
        document.getElementById("adminPassword").value;

    if (username === "admin" && password === "12345") {

        document.getElementById("loginBox").style.display = "none";

        document.getElementById("adminPanel").style.display = "block";

        updateAdminPanel();

        showLeaderboard();

    } else {

        document.getElementById("loginMessage").innerText =
            "Wrong username or password!";

    }
}

function adminLogout() {

    document.getElementById("adminPanel").style.display = "none";

    document.getElementById("loginBox").style.display = "block";

    document.getElementById("adminUsername").value = "";

    document.getElementById("adminPassword").value = "";

    document.getElementById("loginMessage").innerText = "";

    alert("Admin logged out successfully!");

}

// Admin Music System

let adminSongs = {};

function loadAdminSong(number, input) {

    let file = input.files[0];

    if (!file) return;

    if (!file.type.startsWith("audio/")) {
        alert("Please select an audio file!");
        input.value = "";
        return;
    }

    if (adminSongs[number]) {
        URL.revokeObjectURL(adminSongs[number]);
    }

    adminSongs[number] = URL.createObjectURL(file);

    document.getElementById("adminMusicStatus").innerText =
        "Song " + number + " uploaded: " + file.name;

    let option = document.querySelector(
        '#adminSongSelect option[value="' + number + '"]'
    );

    option.innerText = "Song " + number + " - " + file.name;
}

function playAdminSong() {

    let number = document.getElementById("adminSongSelect").value;

    let audio = document.getElementById("adminMusicAudio");

    if (!adminSongs[number]) {
        alert("Please upload this song first!");
        return;
    }

    audio.pause();
    audio.src = adminSongs[number];
    audio.currentTime = 0;

    audio.play().then(() => {
        document.getElementById("adminMusicStatus").innerText =
            "Playing Song " + number;
    }).catch(() => {
        alert("Unable to play this song!");
    });
}

function pauseAdminSong() {

    let audio = document.getElementById("adminMusicAudio");

    audio.pause();

    document.getElementById("adminMusicStatus").innerText =
        "Music Paused";
}

function stopAdminSong() {

    let audio = document.getElementById("adminMusicAudio");

    audio.pause();
    audio.currentTime = 0;

    document.getElementById("adminMusicStatus").innerText =
        "Music Stopped";
}

function playSelectedSong() {
  const song = document.getElementById("adminSongSelect").value;
  const music = document.getElementById("backgroundMusic");

  if (!song) {
    alert("Please select a song");
    return;
  }

  music.src = song;
  music.play();
}

function stopMusic() {
  const music = document.getElementById("backgroundMusic");
  music.pause();
  music.currentTime = 0;
}

const music = document.getElementById("adminMusicAudio");
const songSelect = document.getElementById("adminSongSelect");

function playSelectedSong() {

    const song = songSelect.value;

    if (!song) {
        alert("Please select a song first!");
        return;
    }

    music.src = song;
    music.load();

    music.play()
        .then(() => {
            document.getElementById("adminMusicStatus").innerText =
                "Playing: " + songSelect.options[songSelect.selectedIndex].text;
        })
        .catch(error => {
            document.getElementById("adminMusicStatus").innerText =
                "Music could not play. Check song file path.";
            console.error(error);
        });
}

function pauseSelectedSong() {
    music.pause();
    document.getElementById("adminMusicStatus").innerText = "Music Paused";
}

function stopSelectedSong() {
    music.pause();
    music.currentTime = 0;
    document.getElementById("adminMusicStatus").innerText = "Music Stopped";
}
