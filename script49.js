let score = 0;
let attempted = new Set();
let totalAttempts = 0;
let correctAttempts = 0;
let scoreChart;

const answers = {
  1: { rankA: "2", rankAB: "2", values: "0.5,0.4,1" }
};

function checkAnswer(qNo, type) {
  const input = document.getElementById(`q${qNo}_${type}`);
  const result = document.getElementById(`q${qNo}_${type}_result`);

  const userAns = input.value.trim();
  const correctAns = answers[qNo][type];

  if (!userAns) {
    result.innerText = "Enter answer";
    return;
  }

  const key = qNo + "_" + type;

  if (!attempted.has(key)) {
    totalAttempts++;
  }

  if (userAns === correctAns) {
    result.innerText = "Correct";

    if (!attempted.has(key)) {
      attempted.add(key);
      score++;
      correctAttempts++;
      updateScore();
      updateChart();
    }
  } else {
    result.innerText = "Wrong: " + correctAns;

    if (!attempted.has(key)) {
      attempted.add(key);
      updateChart();
    }
  }
}

function updateScore() {
  document.getElementById("scoreDisplay").innerText = "Score: " + score;
}

function updateChart() {
  const wrong = totalAttempts - correctAttempts;

  if (!scoreChart) {
    const ctx = document.getElementById("scoreChart").getContext("2d");

    scoreChart = new Chart(ctx, {
      type: "pie",
      data: {
        labels: ["Correct", "Wrong"],
        datasets: [{
          data: [correctAttempts, wrong],
          backgroundColor: ["green", "red"]
        }]
      }
    });
  } else {
    scoreChart.data.datasets[0].data = [correctAttempts, wrong];
    scoreChart.update();
  }
}

function showSection(id) {
  document.querySelectorAll("section").forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";
}

function submitFeedback() {
  const fb = document.getElementById("feedbackText").value.trim();
  document.getElementById("feedbackResult").innerText =
    fb ? "Thanks for feedback!" : "Write something!";
}

showSection("intro");