const quizData = [
  {
    "clue": "The largest planet in the solar system is _________.",
    "pattern": "_______",
    "answer": "JUPITER"
  },
  {
    "clue": "The path taken by the planets to go around the Sun is called _________.",
    "pattern": "_____",
    "answer": "ORBIT"
  },
  {
    "clue": "Mercury, Venus, Earth and Mars are collectively called _________.",
    "pattern": "_____-_______",
    "answer": "INNER-PLANETS"
  },
  {
    "clue": "_________ is the largest asteroid.",
    "pattern": "_____",
    "answer": "CERES"
  },
  {
    "clue": "There are about 800 languages in India, of which _________ are recognised by the Indian constitution.",
    "pattern": "__",
    "answer": "22"
  },
  {
    "clue": "The people of Ladakh wear _________ clothes throughout the year.",
    "pattern": "____",
    "answer": "WARM"
  },
  {
    "clue": "Very little _________ is possible in Ladakh due to the scarcity of water.",
    "pattern": "___________",
    "answer": "AGRICULTURE"
  },
  {
    "clue": "Kerala is also referred to as _________.",
    "pattern": "____-___-_______",
    "answer": "GODS-OWN-COUNTRY"
  }
];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
shuffleArray(quizData);

const quizForm = document.getElementById('quiz-form');

quizData.forEach((item, qIdx) => {
    const questionCard = document.createElement('div');
    questionCard.className = 'question-card';

    const clueEl = document.createElement('div');
    clueEl.className = 'clue';
    clueEl.innerHTML = `<strong>${qIdx + 1}.</strong> ${item.clue}`;
    questionCard.appendChild(clueEl);

    const wordContainer = document.createElement('div');
    wordContainer.className = 'word-container';

    for (let lIdx = 0; lIdx < item.pattern.length; lIdx++) {
        const char = item.pattern[lIdx];
        const input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 1;
        input.className = 'letter-box';
        input.setAttribute('data-qidx', qIdx);
        input.setAttribute('data-lidx', lIdx);

        // Mobile Smart Keyboard Hooks
        input.setAttribute('inputmode', 'text');
        input.setAttribute('autocapitalize', 'characters');
        input.setAttribute('autocorrect', 'off');
        input.setAttribute('autocomplete', 'off');

        if (char !== '_') {
            input.value = char;
            input.classList.add('fixed');
            input.readOnly = true;
        } else {
            // Auto-advance across standard and custom elements (like hyphens)
            input.addEventListener('input', function() {
                this.value = this.value.toUpperCase();
                if (this.value.length === 1) {
                    const nextInput = document.querySelector(`input[data-qidx="${qIdx}"][data-lidx="${lIdx + 1}"]`);
                    if (nextInput) {
                        if (!nextInput.readOnly) {
                            nextInput.focus();
                        } else {
                            let lookAheadIndex = lIdx + 2;
                            let deeperInput = document.querySelector(`input[data-qidx="${qIdx}"][data-lidx="${lookAheadIndex}"]`);
                            while(deeperInput) {
                                if(!deeperInput.readOnly) {
                                    deeperInput.focus();
                                    break;
                                }
                                lookAheadIndex++;
                                deeperInput = document.querySelector(`input[data-qidx="${qIdx}"][data-lidx="${lookAheadIndex}"]`);
                            }
                        }
                    }
                }
            });

            // Clean backward navigation on backspace deletion
            input.addEventListener('keydown', function(e) {
                if (e.key === 'Backspace' && this.value.length === 0) {
                    const prevInput = document.querySelector(`input[data-qidx="${qIdx}"][data-lidx="${lIdx - 1}"]`);
                    if (prevInput) {
                        if (!prevInput.readOnly) {
                            prevInput.focus();
                        } else {
                            let lookBackIndex = lIdx - 2;
                            let deeperInput = document.querySelector(`input[data-qidx="${qIdx}"][data-lidx="${lookBackIndex}"]`);
                            while(deeperInput) {
                                if(!deeperInput.readOnly) {
                                    deeperInput.focus();
                                    break;
                                }
                                lookBackIndex--;
                                deeperInput = document.querySelector(`input[data-qidx="${qIdx}"][data-lidx="${lookBackIndex}"]`);
                            }
                        }
                    }
                }
            });
        }
        wordContainer.appendChild(input);
    }

    const statusSpan = document.createElement('span');
    statusSpan.id = `status-${qIdx}`;
    statusSpan.className = 'result-icon';
    wordContainer.appendChild(statusSpan);

    questionCard.appendChild(wordContainer);
    quizForm.appendChild(questionCard);
});

function checkAnswers() {
    let score = 0;

    quizData.forEach((item, qIdx) => {
        const inputs = document.querySelectorAll(`input[data-qidx="${qIdx}"]`);
        let userAnswer = "";

        inputs.forEach(input => {
            userAnswer += input.value.toUpperCase().trim();
        });

        const statusSpan = document.getElementById(`status-${qIdx}`);
        
        if (userAnswer === item.answer) {
            score++;
            statusSpan.textContent = "✓";
            statusSpan.className = "result-icon correct-text";
        } else {
            statusSpan.textContent = "✗";
            statusSpan.className = "result-icon wrong-text";
        }
    });

    const scoreDisplay = document.getElementById('score-display');
    scoreDisplay.textContent = `🎉 You scored ${score} out of ${quizData.length}!`;
    scoreDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}