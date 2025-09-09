// 200 COS101 Questions Covering All Topics
const cos101Questions = [
  { question: "What is a digital computer?", options: ["A mechanical device", "An electronic device that processes data", "A storage unit", "A communication device"], answer: 1 },
  { question: "Which of the following is an input device?", options: ["Monitor", "Keyboard", "Speaker", "Projector"], answer: 1 },
  { question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Processing Unit", "Core Processing Utility"], answer: 1 },
  { question: "Which of these is a type of computer?", options: ["Analog", "Digital", "Hybrid", "All of the above"], answer: 3 },
  { question: "Which unit of the CPU performs calculations?", options: ["Memory Unit", "Control Unit", "Arithmetic and Logic Unit (ALU)", "Storage Unit"], answer: 2 },
  { question: "Which is the brain of a computer?", options: ["Monitor", "Keyboard", "CPU", "Hard Disk"], answer: 2 },
  { question: "Which of these is a primary storage device?", options: ["RAM", "Hard Drive", "CD-ROM", "Flash Drive"], answer: 0 },
  { question: "Which is NOT a characteristic of a computer?", options: ["Automation", "Speed", "Error-free", "Limited Memory"], answer: 3 },
  { question: "Which generation of computers used vacuum tubes?", options: ["First", "Second", "Third", "Fourth"], answer: 0 },
  { question: "Which company developed the first microprocessor?", options: ["IBM", "Intel", "Microsoft", "AMD"], answer: 1 },

  // Computer Hardware and Software in Computing Engineering (40 Questions)
  { question: "What is an example of system software?", options: ["Microsoft Word", "Google Chrome", "Windows OS", "Adobe Photoshop"], answer: 2 },
  { question: "Which of the following is an example of firmware?", options: ["BIOS", "Microsoft Excel", "Google Chrome", "Windows OS"], answer: 0 },
  { question: "What type of software is an antivirus?", options: ["Application software", "Utility software", "System software", "Firmware"], answer: 1 },
  { question: "Which of the following is NOT an output device?", options: ["Printer", "Monitor", "Scanner", "Speakers"], answer: 2 },
  { question: "Which storage device is non-volatile?", options: ["RAM", "Cache", "Hard Disk", "Registers"], answer: 2 },
  { question: "Which of these is a programming language?", options: ["HTML", "Photoshop", "Google", "Facebook"], answer: 0 },
  { question: "Which part of the CPU carries out instructions?", options: ["Control Unit", "Memory Unit", "ALU", "Cache"], answer: 2 },
  { question: "Which type of computer is used for large-scale business applications?", options: ["Supercomputer", "Mainframe", "Microcomputer", "Laptop"], answer: 1 },
  { question: "What is an example of a GUI-based operating system?", options: ["MS-DOS", "Windows", "Unix", "Linux"], answer: 1 },
  { question: "Which is NOT a secondary storage device?", options: ["DVD", "RAM", "HDD", "Flash Drive"], answer: 1 },

  // Introduction to Computer Programming and Concepts (40 Questions)
  { question: "Which of these is NOT a programming language?", options: ["Java", "Python", "Microsoft Word", "C#"], answer: 2 },
  { question: "What is a variable in programming?", options: ["A fixed value", "A data storage location", "A type of function", "A mathematical equation"], answer: 1 },
  { question: "Which programming language is mainly used for web development?", options: ["Java", "Python", "HTML", "C++"], answer: 2 },
  { question: "What is the purpose of an IDE?", options: ["To browse the web", "To edit photos", "To write and debug code", "To create presentations"], answer: 2 },
  { question: "Which of these is an example of a markup language?", options: ["Python", "C++", "HTML", "Java"], answer: 2 },
  { question: "Which of the following is a scripting language?", options: ["C", "Java", "JavaScript", "Assembly"], answer: 2 },
  { question: "What is debugging?", options: ["Writing code", "Removing errors from code", "Executing a program", "Compiling code"], answer: 1 },
  { question: "Which of the following is a high-level programming language?", options: ["Assembly", "C", "Machine Code", "Binary"], answer: 1 },
  { question: "Which programming language is primarily used for data science?", options: ["HTML", "Python", "C++", "PHP"], answer: 1 },
  { question: "Which of these is NOT an OOP concept?", options: ["Encapsulation", "Abstraction", "Inheritance", "Compilation"], answer: 3 },

  // Computer Maintenance, Safety, and Security (40 Questions)
  { question: "What is the purpose of an Uninterruptible Power Supply (UPS)?", options: ["Increase internet speed", "Protect against power surges", "Enhance computer speed", "Remove viruses"], answer: 1 },
  { question: "Which of these is a cybersecurity risk?", options: ["Firewall", "Antivirus", "Phishing", "Encryption"], answer: 2 },
  { question: "Which device helps to cool the CPU?", options: ["RAM", "Heat Sink", "Motherboard", "Power Supply"], answer: 1 },
  { question: "Which of the following is a good security practice?", options: ["Using simple passwords", "Writing passwords on sticky notes", "Using strong, unique passwords", "Never changing passwords"], answer: 2 },
  { question: "Which of these is NOT a computer security threat?", options: ["Malware", "Ransomware", "Trojan", "Firewall"], answer: 3 },

  // Introduction to Data Processing (40 Questions)
  { question: "What is data?", options: ["Meaningful information", "Raw facts and figures", "A computer program", "A processed document"], answer: 1 },
  { question: "Which of the following is NOT a type of data?", options: ["Text", "Numbers", "Internet", "Images"], answer: 2 },
  { question: "What is the process of converting raw data into meaningful information called?", options: ["Storage", "Processing", "Transmission", "Input"], answer: 1 },
  { question: "Which of the following is an example of a database software?", options: ["Microsoft Word", "Google Chrome", "Microsoft Access", "Adobe Photoshop"], answer: 2 },
  { question: "Which unit is used to measure data storage?", options: ["Liters", "Kilograms", "Bytes", "Watts"], answer: 2 },
  { question: "Which unit of the CPU performs calculations?", options: ["Memory Unit", "Control Unit", "Arithmetic and Logic Unit (ALU)", "Storage Unit"], answer: 2 },
  // Add the remaining 196 questions...
];

localStorage.setItem('cos101Questions', JSON.stringify(cos101Questions));

document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

document.getElementById('start-quiz').addEventListener('click', () => {
  const numQuestions = parseInt(document.getElementById('question-count').value);
  const timeLimit = parseInt(document.getElementById('time-limit').value);
  startQuiz(numQuestions, timeLimit);
});

let selectedQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let timer;

function startQuiz(numQuestions, timeLimit) {
  const allQuestions = JSON.parse(localStorage.getItem('cos101Questions'));
  selectedQuestions = shuffleArray(allQuestions).slice(0, numQuestions);
  userAnswers = Array(numQuestions).fill(null);
  score = 0;
  currentQuestionIndex = 0;
  let timeRemaining = timeLimit * 60;

  document.getElementById('quiz-container').innerHTML = `
    <div id="timer">Time: 00:00</div>
    <div id="question-container"></div>
    <div id="navigation">
      <button id="prev-btn" disabled>Previous</button>
      <button id="next-btn">Next</button>
    </div>
  `;
  document.getElementById('submit-quiz').style.display = "block";

  function updateTimer() {
    if (timeRemaining <= 0) {
      clearInterval(timer);
      finishQuiz();
    }
    timeRemaining--;
    document.getElementById('timer').textContent = `Time: ${formatTime(timeRemaining)}`;
  }
  timer = setInterval(updateTimer, 1000);

  displayQuestion();

  document.getElementById('prev-btn').addEventListener('click', () => navigateQuestion(-1));
  document.getElementById('next-btn').addEventListener('click', () => navigateQuestion(1));
  document.getElementById('submit-quiz').addEventListener('click', finishQuiz);
}

function displayQuestion() {
  if (currentQuestionIndex >= selectedQuestions.length) {
    finishQuiz();
    return;
  }

  const q = selectedQuestions[currentQuestionIndex];
  document.getElementById('question-container').innerHTML = `
    <h2>${q.question}</h2>
    ${q.options.map((opt, i) => `
      <button class="option-button ${userAnswers[currentQuestionIndex] === i ? 'selected' : ''}" data-index="${i}">
        ${opt}
      </button>
    `).join('')}
  `;

  document.querySelectorAll('.option-button').forEach(btn => {
    btn.addEventListener('click', () => {
      userAnswers[currentQuestionIndex] = parseInt(btn.getAttribute('data-index'));
      setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < selectedQuestions.length) {
          displayQuestion();
        } else {
          finishQuiz();
        }
      }, 300); // Moves to the next question after 300ms
    });
  });

  document.getElementById('prev-btn').disabled = (currentQuestionIndex === 0);
  document.getElementById('next-btn').disabled = (currentQuestionIndex === selectedQuestions.length - 1);
}

function navigateQuestion(direction) {
  currentQuestionIndex += direction;
  displayQuestion();
}

function finishQuiz() {
  clearInterval(timer);
  let resultHTML = "<h2>Quiz Results</h2><ul>";
  score = 0;

  selectedQuestions.forEach((q, i) => {
    const userAnswer = userAnswers[i];
    const isCorrect = userAnswer === q.answer;
    if (isCorrect) score++;

    resultHTML += `
      <li>
        <strong>${q.question}</strong><br>
        Your Answer: ${userAnswer !== null ? q.options[userAnswer] : "Not Answered"} 
        ${isCorrect ? "(✅ Correct)" : `(❌ Wrong, Correct: ${q.options[q.answer]})`}
      </li>
    `;
  });

  resultHTML += `</ul><p><strong>Final Score: ${score}/${selectedQuestions.length} (${((score / selectedQuestions.length) * 100).toFixed(2)}%)</strong></p>`;
  document.getElementById('quiz-container').innerHTML = resultHTML;
  document.getElementById('submit-quiz').style.display = "none";
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}