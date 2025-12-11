document.addEventListener("DOMContentLoaded", () => {
 
  const themeSelect = document.getElementById("theme-select");
  const applyBtn = document.getElementById("apply-style");
  const resetBtn = document.getElementById("reset-style");
  const accentRadios = document.querySelectorAll('input[name="accent"]');
 if (applyBtn && resetBtn) {
    const applySettings = (settings) => {
      const root = document.documentElement;

     root.classList.remove("theme-dark", "theme-sky");
      if (settings.theme === "dark") root.classList.add("theme-dark");
      if (settings.theme === "sky") root.classList.add("theme-sky");

      if (settings.accent) {
        root.style.setProperty("--accent", settings.accent);
      }
    };

    applyBtn.addEventListener("click", () => {
      const theme = themeSelect.value;
      const accentRadio = Array.from(accentRadios).find(r => r.checked);
      const accent = accentRadio ? accentRadio.value : null;

      applySettings({ theme, accent });
    });

    resetBtn.addEventListener("click", () => {
      themeSelect.value = "classic";
      accentRadios[0].checked = true;
      applySettings({ theme: "classic", accent: "#4b7bec" });
    });
  }

  const quizForm = document.getElementById("quiz-form");
  const resultBox = document.getElementById("quiz-result");
  const resetQuizBtn = document.getElementById("quiz-reset");

  if (quizForm) {
    const correctAnswers = {
      q1: "Allen Iverson",     
      q2: "Pistons",           
      q3: ["LeBron James", "Dwyane Wade", "Chris Bosh", "Carmelo Anthony"], 
      q4: 3                    
    };

    quizForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const a1 = quizForm.q1.value;
      const a2 = quizForm.q2.value;
      const a3 = quizForm.q3.value.trim();
      const a4 = Number(quizForm.q4.value);
      let score = 0;
      let feedback = [];
      if (a1 === correctAnswers.q1) {
        score++; feedback.push("Q1: Correct!");
      } else {
        feedback.push(`Q1: Incorrect. Correct answer: ${correctAnswers.q1}.`);
      }

      if (a2 === correctAnswers.q2) {
        score++; feedback.push("Q2: Correct!");
      } else {
        feedback.push(`Q2: Incorrect. Correct answer: ${correctAnswers.q2}.`);
      }
      const normalized = a3.toLowerCase();
      const isQ3Correct = correctAnswers.q3.map(n => n.toLowerCase()).includes(normalized);
      if (isQ3Correct) {
        score++; feedback.push("Q3: Correct!");
      } else {
        feedback.push("Q3: Incorrect. Acceptable answers: LeBron James, Dwyane Wade, Chris Bosh, Carmelo Anthony.");
      }
      if (a4 === correctAnswers.q4) {
        score++; feedback.push("Q4: Correct!");
      } else {
        feedback.push(`Q4: Incorrect. Correct answer: ${correctAnswers.q4}.`);
      }
      resultBox.innerHTML = `
        <h2>Your Result</h2>
        <p><strong>Score:</strong> ${score} / 4</p>
        <ul>${feedback.map(item => `<li>${item}</li>`).join("")}</ul>
      `;
    });

    resetQuizBtn?.addEventListener("click", () => {
      quizForm.reset();
      resultBox.innerHTML = "";
    });
  }
});
