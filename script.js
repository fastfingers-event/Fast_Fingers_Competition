const TEST_DURATION = 120;
let timeLeft = TEST_DURATION;
let timerInterval = null;
let started = false;
let finished = false;
let results = JSON.parse(localStorage.getItem("fastFingersResults") || "[]");

const area = document.getElementById("typingArea");
const passages = [
  { title: "The Journey Towards Success", text: "Success is not something that comes easily to everyone. It requires hard work, patience, dedication, confidence and a strong determination to achieve our goals. Every person has different dreams and ambitions in life, but only those who work consistently can turn their dreams into reality. Sometimes we face difficulties, failures and unexpected challenges, but these experiences teach us important lessons and make us stronger. We should never lose hope when things become difficult because every small step takes us closer to success. Time is one of the most valuable things in our life, and we should always use it wisely. Students should develop good habits, improve their knowledge, learn new skills and practice regularly to become successful in their careers. Technology has also become an important part of our daily life. Computers, mobile phones and the internet help us communicate, study, work and share information with people around the world. However, we should use technology carefully and focus on activities that improve our skills and knowledge. Reading books, learning programming, practising typing and solving problems can improve our thinking ability and confidence. Teamwork, discipline and positive thinking are also important qualities that help people achieve great things. We should respect others, support our friends and learn from our mistakes instead of blaming others. Remember that success is not only about winning a competition or getting good marks; it is also about becoming a better person every day. Believe in yourself, stay focused on your goals and never stop learning because hard work and continuous practice can create a bright future.\n\nA clear plan can help us divide a big goal into smaller and easier tasks. We should celebrate our progress, even when the improvement seems small, because every effort matters. It is equally important to take care of our health, get enough rest and maintain a positive attitude. When we remain patient and keep trying, we gradually build the confidence needed to face new challenges. Success is a journey of learning, growing and giving our best every day." },
  { title: "The Power of Technology and Innovation", text: "Technology has become an essential part of our modern world. It has changed the way people communicate, learn, travel, work and entertain themselves. In the past, people had to spend many hours completing tasks that can now be done within a few minutes with the help of computers and modern devices. The internet has made information easily available to everyone, allowing students to learn new subjects, explore different ideas and improve their knowledge from anywhere in the world. Education has become more interesting because students can attend online classes, watch educational videos, read digital books and participate in interactive learning activities. Businesses also use technology to manage their work, communicate with customers and improve productivity. Artificial intelligence, robotics and automation are creating new opportunities in different industries and helping people solve complicated problems. However, technology also comes with certain responsibilities. Spending too much time on mobile phones, social media and online games can affect our daily routine and reduce our productivity. Therefore, it is important to maintain a balance between the digital world and real life. We should use technology to develop useful skills, gain knowledge and make our lives easier. Every student should understand the importance of computer education because digital knowledge is becoming necessary in almost every profession. Learning programming languages, improving typing speed and understanding computer applications can help students prepare for future opportunities. Innovation begins with curiosity, creativity and the courage to try something new. We should not be afraid of making mistakes because every mistake provides an opportunity to learn and improve. A successful future depends on how effectively we use the knowledge and resources available to us. Technology is powerful, but our ideas, decisions and actions determine how useful it becomes in our lives.\n\nDigital tools can also connect people who live far away and help them share ideas across different countries. At the same time, everyone should protect personal information, choose reliable sources and behave respectfully online. New inventions are most valuable when they solve real problems and make life safer, easier or more accessible. Students can prepare for the future by staying curious and practising how to use technology responsibly. The best results happen when human creativity and useful technology work together." },
  { title: "The Importance of Teamwork and Leadership", text: "Teamwork is one of the most important qualities required for success in every area of life. Whether we are studying in school, working in an office or participating in a competition, working together helps us achieve better results. Every person has different skills, ideas and abilities, and when people combine their strengths, they can solve problems more easily. A good team always supports its members, respects different opinions and works together towards a common goal. Leadership is also an important part of teamwork because a good leader guides the team, motivates everyone and helps them stay focused during difficult situations. A successful leader does not simply give instructions but also listens to others, understands their problems and encourages them to share their ideas. Communication plays a major role in building strong relationships between team members. When people communicate clearly, misunderstandings can be avoided and work can be completed more efficiently. Trust, honesty, discipline and responsibility are the foundations of a successful team. Sometimes disagreements may happen, but instead of arguing, team members should discuss their differences and find a positive solution. We should learn to appreciate the achievements of others and never feel discouraged by someone else's success. Every challenge gives us an opportunity to improve our abilities and become more confident. Students can develop teamwork and leadership skills by participating in group activities, sports, projects and competitions. These experiences teach us how to manage time, make decisions and handle responsibilities. Remember that a strong team is not created by one talented person but by people who respect, encourage and support each other. When we work together with dedication and a positive attitude, even difficult goals can become achievable.\n\nEach team member should understand their responsibility and complete their work on time. A good team also makes space for quiet members to express their thoughts and contribute their talents. When a problem appears, people should focus on finding a solution instead of blaming one another. Leaders can build trust by being fair, honest and ready to accept feedback. By helping each other learn and improve, a team can turn individual strengths into a shared achievement." }
];

let passage = passages[0].text;
showPassage(0);

document.getElementById("passageSelect").addEventListener("change", function () {
  if (started) return;
  showPassage(Number(this.value));
});

function showPassage(index) {
  passage = passages[index].text;
  document.getElementById("passageTitle").textContent = passages[index].title;
  document.getElementById("passage").textContent = passage;
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  document.getElementById("timer").textContent =
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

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
  document.getElementById("testMessage").textContent = "Competition is running. Keep typing!";
  area.focus();
  calculateScore();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    calculateScore();
    if (timeLeft <= 0) finishTest();
  }, 1000);
}

area.addEventListener("input", calculateScore);

function calculateScore() {
  const typed = area.value;
  let correct = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === passage[i]) correct++;
  }

  const elapsedSeconds = TEST_DURATION - timeLeft;
  const elapsedMinutes = Math.max(elapsedSeconds / 60, 1 / 60);
  const wpm = Math.round((correct / 5) / elapsedMinutes);
  const accuracy = typed.length ? Math.round((correct / typed.length) * 100) : 0;

  document.getElementById("speed").textContent = wpm;
  document.getElementById("accuracy").textContent = accuracy + "%";
  document.getElementById("characters").textContent = typed.length;
}

function finishTest() {
  if (!started || finished) return;

  clearInterval(timerInterval);
  timerInterval = null;
  area.disabled = true;
  started = false;
  finished = true;

  const record = {
    id: document.getElementById("participantID").value.trim(),
    name: document.getElementById("participant").value.trim(),
    round: document.getElementById("round").value,
    wpm: Number(document.getElementById("speed").textContent),
    accuracy: document.getElementById("accuracy").textContent,
    characters: area.value.length,
    date: new Date().toLocaleString()
  };

  results.push(record);
  localStorage.setItem("fastFingersResults", JSON.stringify(results));
  updateAdminPanel();
  document.getElementById("testMessage").textContent =
    `Test completed! ${record.name}: ${record.wpm} WPM with ${record.accuracy} accuracy.`;
  alert("Test finished! Participant result saved.");
}

function nextParticipant() {
  if (started) {
    alert("Please finish the current test first!");
    return;
  }

  timeLeft = TEST_DURATION;
  finished = false;
  updateTimer();
  document.getElementById("participant").value = "";
  document.getElementById("participantID").value = "";
  area.value = "";
  area.disabled = true;
  document.getElementById("speed").textContent = "0";
  document.getElementById("accuracy").textContent = "0%";
  document.getElementById("characters").textContent = "0";
  document.getElementById("testMessage").textContent = "Ready for the next participant.";
  document.getElementById("participant").focus();
}

function exportResults() {
  if (!results.length) {
    alert("No results available to export!");
    return;
  }

  const headings = ["Participant ID", "Name", "Round", "WPM", "Accuracy", "Characters Typed", "Date"];
  const rows = results.map(r => [r.id, r.name, r.round, r.wpm, r.accuracy, r.characters, r.date]);
  const csv = [headings, ...rows]
    .map(row => row.map(value => '"' + String(value ?? "").replace(/"/g, '""') + '"').join(","))
    .join("\n");

  const blob = new Blob(["\\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Fast_Fingers_Results.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function updateAdminPanel() {
  document.getElementById("totalParticipants").textContent = results.length;
  const highest = results.reduce((max, result) => Math.max(max, Number(result.wpm) || 0), 0);
  document.getElementById("highestWPM").textContent = highest;
}

function clearResults() {
  if (!confirm("Are you sure you want to delete all saved results?")) return;
  results = [];
  localStorage.removeItem("fastFingersResults");
  updateAdminPanel();
  alert("All saved results cleared.");
}

function adminLogin() {
  const username = document.getElementById("adminUsername").value.trim();
  const password = document.getElementById("adminPassword").value;

  if (username === "admin" && password === "12345") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    updateAdminPanel();
  } else {
    document.getElementById("loginMessage").textContent = "Wrong username or password!";
  }
}

function adminLogout() {
  document.getElementById("adminPanel").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("adminUsername").value = "";
  document.getElementById("adminPassword").value = "";
  document.getElementById("loginMessage").textContent = "";
}

updateAdminPanel();
