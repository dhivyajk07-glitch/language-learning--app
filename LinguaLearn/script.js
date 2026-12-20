function startLearning() {
    document.getElementById("lessons").scrollIntoView({behavior:"smooth"});
}

// VOCABULARY
const vocabulary = [
    {word:"Beautiful",meaning:"அழகான",example:"This is a beautiful flower."},
    {word:"Brave",meaning:"தைரியமான",example:"She is a brave girl."},
    {word:"Honest",meaning:"நேர்மையான",example:"He is an honest person."},
    {word:"Intelligent",meaning:"புத்திசாலியான",example:"She is an intelligent student."},
    {word:"Improve",meaning:"மேம்படுத்துதல்",example:"I want to improve my English."}
];

let wordIndex = 0;

function showVocabulary() {
    wordIndex = 0;
    displayWord();
    document.getElementById("vocabulary").scrollIntoView({behavior:"smooth"});
}

function displayWord() {
    let w = vocabulary[wordIndex];
    document.getElementById("word").innerText = w.word;
    document.getElementById("meaning").innerText = "Meaning: " + w.meaning;
    document.getElementById("example").innerText = "Example: " + w.example;
}

function nextWord() {
    wordIndex = (wordIndex + 1) % vocabulary.length;
    displayWord();
}

// GRAMMAR
const grammar = [
    {title:"Simple Present Tense",meaning:"Used for daily habits.",example:"I go to college."},
    {title:"Simple Past Tense",meaning:"Used for completed actions.",example:"I watched a movie."},
    {title:"Simple Future Tense",meaning:"Used for future actions.",example:"I will study tomorrow."}
];

let grammarIndex = 0;

function showGrammar() {
    grammarIndex = 0;
    displayGrammar();
    document.getElementById("grammar").scrollIntoView({behavior:"smooth"});
}

function displayGrammar() {
    let g = grammar[grammarIndex];
    document.getElementById("grammarTitle").innerText = g.title;
    document.getElementById("grammarMeaning").innerText = g.meaning;
    document.getElementById("grammarExample").innerText = "Example: " + g.example;
}

function nextGrammar() {
    grammarIndex = (grammarIndex + 1) % grammar.length;
    displayGrammar();
}

// SPEAKING
const speaking = [
    {title:"Introduce Yourself",example:"Hello! My name is Dhivya."},
    {title:"Daily Routine",example:"I wake up at 7 AM."},
    {title:"My Hobbies",example:"My hobby is reading books."}
];

let speakingIndex = 0;

function showSpeaking() {
    speakingIndex = 0;
    displaySpeaking();
    document.getElementById("speaking").scrollIntoView({behavior:"smooth"});
}

function displaySpeaking() {
    let s = speaking[speakingIndex];
    document.getElementById("speakQuestion").innerText = s.title;
    document.getElementById("speakExample").innerText = s.example;
    document.getElementById("spokenText").innerText = "Your speech will appear here.";
}

function nextSpeaking() {
    speakingIndex = (speakingIndex + 1) % speaking.length;
    displaySpeaking();
}

function speakSentence() {
    let sentence = document.getElementById("speakExample").innerText;
    let speech = new SpeechSynthesisUtterance(sentence);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

function startListening() {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        document.getElementById("spokenText").innerText =
            "Speech recognition is not supported in this browser.";
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    document.getElementById("spokenText").innerText =
        "Listening... Please speak.";

    recognition.onresult = function(event) {
        document.getElementById("spokenText").innerText =
            "You said: " + event.results[0][0].transcript;
    };

    recognition.onerror = function() {
        document.getElementById("spokenText").innerText =
            "Microphone error. Please try again.";
    };
}

// QUIZ
const questions = [
    {question:"What is the meaning of Happy?",options:["Sad","Glad","Angry"],answer:"Glad"},
    {question:"Opposite of Big?",options:["Small","Tall","Long"],answer:"Small"},
    {question:"Choose the correct sentence.",options:["She go to school","She goes to school","She going school"],answer:"She goes to school"},
    {question:"Plural of Child?",options:["Childs","Childes","Children"],answer:"Children"},
    {question:"Past tense of Eat?",options:["Ate","Eating","Eats"],answer:"Ate"}
];

let current = 0;
let score = 0;
let answered = false;
function startQuiz() {
    current = 0;
    score = 0;

    document.getElementById("progressBar").style.width = "0%";
    document.getElementById("progressText").innerText = "0% Quiz Completed";
    document.getElementById("quizScore").innerText = "0/5";
    document.getElementById("congratsMessage").innerText = "";

    showQuestion();

    document.getElementById("quiz").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("nextBtn").onclick = nextQuestion;
}

function showQuestion() {
    answered = false;
    let q = questions[current];
    document.getElementById("question").innerText = q.question;
    document.getElementById("result").innerText = "";
    document.getElementById("score").innerText = "Question " + (current + 1) + " / 5";
    document.getElementById("nextBtn").style.display = "none";

    let options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach(option => {
        let btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(option);
        options.appendChild(btn);
    });
}

function checkAnswer(choice) {
    if (answered) return;
    answered = true;

    if (choice === questions[current].answer) {
        score++;
        document.getElementById("result").innerText =
            "Correct Answer! 🎉";
    } else {
        document.getElementById("result").innerText =
            "Wrong! Correct answer: " + questions[current].answer;
    }

    // Update progress after every answer
    let percentage = ((current + 1) / questions.length) * 100;

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").innerText =
        percentage + "% Quiz Completed";

    document.getElementById("nextBtn").style.display = "inline-block";

    document.getElementById("nextBtn").innerText =
        current === 4 ? "See Result" : "Next Question";
}

function nextQuestion() {
    current++;

    if (current < questions.length) {
        showQuestion();
    } else {
        document.getElementById("question").innerText = "Quiz Completed!";
        document.getElementById("options").innerHTML = "";
        document.getElementById("result").innerText = "Your Score: " + score + "/5";
        document.getElementById("score").innerText = "Well done! Keep learning!";
        document.getElementById("nextBtn").innerText = "Restart Quiz";
        document.getElementById("nextBtn").onclick = startQuiz;
        updateDashboard();
    }
}

function updateDashboard() {
    document.getElementById("quizScore").innerText = score + "/5";
    let percentage = (score / 5) * 100;
    document.getElementById("progressBar").style.width = percentage + "%";
    document.getElementById("progressText").innerText = percentage + "% Quiz Score";
    if (score === 5) {
        document.getElementById("congratsMessage").innerText =
            "🎉 Excellent! Perfect Score! Keep Learning!";
    } else if (score >= 3) {
        document.getElementById("congratsMessage").innerText =
            "👏 Good Job! Keep Practicing!";
    } else {
        document.getElementById("congratsMessage").innerText =
            "💪 Don't Give Up! Try Again!";
    }
}
function updateLearningStreak() {
    const today = new Date().toDateString();

    let lastVisit = localStorage.getItem("lastVisit");
    let streak = Number(localStorage.getItem("streak")) || 0;

    if (lastVisit !== today) {
        if (lastVisit) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (lastVisit === yesterday.toDateString()) {
                streak++;
            } else {
                streak = 1;
            }
        } else {
            streak = 1;
        }

        localStorage.setItem("lastVisit", today);
        localStorage.setItem("streak", streak);
    }

    document.getElementById("streakCount").innerText =
        streak + " 🔥";
}

updateLearningStreak();
const motivationMessages = [
    "Believe in yourself! 🌟",
    "Practice makes progress! 💪",
    "Never stop learning! 📚",
    "Every day is a new opportunity! ✨",
    "Small steps lead to big success! 🚀",
    "You can achieve your goals! 🎯"
];

function showMotivation() {
    const randomIndex = Math.floor(
        Math.random() * motivationMessages.length
    );

    document.getElementById("motivationText").innerText =
        motivationMessages[randomIndex];
}

showMotivation();