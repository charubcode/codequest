console.log("✅ script.js is loaded and running!");
let player = {
  name: "Player1",
  xp: 0,
  level: 1,
  streak: 0,
  badges: []
};
const questions = [
  {
    q: "What does HTML stand for?",
    options: ["Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language"],
    answer: 1
  },
  {
    q: "Which CSS property controls text size?",
    options: ["font-style", "text-size", "font-size"],
    answer: 2
  },
  {
    q: "Inside which HTML element do we put JavaScript?",
    options: ["<js>", "<script>", "<javascript>"],
    answer: 1
  },
  {
    q: "Which operator is used for strict equality in JavaScript?",
    options: ["==", "===", "!="],
    answer: 1
  },
  {
    q: "Which HTML tag is used to create a hyperlink?",
    options: ["<a>", "<link>", "<href>"],
    answer: 0
  },
  {
    q: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Syntax", "Creative Styling System"],
    answer: 0
  }
];

function updateUI() {
  document.getElementById("xp").innerText = "XP: " + player.xp;
  document.getElementById("level").innerText = "Level: " + player.level;
  document.getElementById("streak").innerText = "Streak: " + player.streak + " days";
  document.getElementById("badges").innerText = "Badges: " + (player.badges.length ? player.badges.join(", ") : "None");

  // XP progress bar
  let xpForNext = player.level * 50;
  let progress = Math.min((player.xp / xpForNext) * 100, 100);
  document.getElementById("xp-fill").style.width = progress + "%";

  // Leaderboard
  let lb = document.getElementById("leaderboard-body");
  lb.innerHTML = <tr><td>${player.name}</td><td>${player.xp}</td><td>${player.level}</td></tr>;
}

function startChallenge() {
  let quizArea = document.getElementById("quiz-area");
  quizArea.classList.remove("hidden");

  let q = questions[Math.floor(Math.random() * questions.length)];
  document.getElementById("question").innerText = q.q;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(i, q.answer);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  if (selected === correct) {
    player.xp += 10;
    player.streak += 1;
    document.getElementById("correctSound").play();

    if (player.xp >= player.level * 50) {
      player.level++;
      player.badges.push("Level " + player.level + " Achiever 🏅");
      let levelEl = document.getElementById("level");
      levelEl.classList.add("level-up");
      setTimeout(() => levelEl.classList.remove("level-up"), 1000);
    }
    alert("✅ Correct! +10 XP");
  } else {
    player.streak = 0;
    document.getElementById("wrongSound").play();
    alert("❌ Wrong Answer! Streak reset.");
  }
  updateUI();
  document.getElementById("quiz-area").classList.add("hidden");
}

// Run code only after the page (DOM) has loaded
document.addEventListener("DOMContentLoaded", () => {
  updateUI(); // update stats at start

  const startBtn = document.getElementById("startBtn");
  if (startBtn) {
    startBtn.addEventListener("click", startChallenge);
  } else {
    console.error("❌ Start button not found!");
  }
});