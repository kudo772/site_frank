const questions = [
  {
    id: 1,
    text: "Depuis combien d'années fumez-vous ?",
    type: "number",
    placeholder: "Ex: 5",
    score: [1, 0]
  },
  {
    id: 2,
    text: "Combien de cigarettes par jour ?",
    type: "number",
    placeholder: "Ex : 10"
  },
  {
    id: 3,
    text: "Quelle marque fumez-vous ?",
    type: "input",
    placeholder: "Ex : Marlboro"
  }
];

let currentScore = 0;

function showQuestion(q) {
  const container = document.getElementById("questions-container");

  const div = document.createElement("div");
  div.classList.add("question-block");

  const p = document.createElement("p");
  p.textContent = q.text;
  p.classList.add("question-text");
  div.appendChild(p);

  if (q.type === "buttons") {
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.classList.add("choice-btn");
      btn.onclick = () => {
        currentScore += q.score ? q.score[idx] : 0;
        showNext();
      };
      div.appendChild(btn);
    });
  }

  if (q.type === "input" || q.type === "number") {
    const input = document.createElement("input");
    input.type = q.type === "number" ? "number" : "text";
    input.placeholder = q.placeholder;
    input.classList.add("text-input");
    div.appendChild(input);

    const btn = document.createElement("button");
    btn.textContent = "Valider";
    btn.classList.add("choice-btn");
    btn.onclick = () => {
      if (input.value.trim() !== "") {
        if (q.type === "number") currentScore += parseInt(input.value, 10);
        showNext();
      }
    };
    div.appendChild(btn);
  }

  container.appendChild(div);
  div.scrollIntoView({ behavior: "smooth" });
}

let currentIndex = 0;

function showNext() {
  if (currentIndex < questions.length) {
    showQuestion(questions[currentIndex]);
    currentIndex++;
  } else {
    showResult();
  }
}

function showResult() {
  let profilePage = "";
  if (currentScore <= 4) profilePage = "resultat-petit.html";
  else if (currentScore <= 9) profilePage = "resultat-moyen.html";
  else profilePage = "resultat-gros.html";

  window.location.href = profilePage;
}

// démarrage
showNext();
