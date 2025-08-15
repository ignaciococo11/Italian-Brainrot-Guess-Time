// Lista de BrainRots (usa placeholders que podés reemplazar por imágenes reales)
const brainRots = [
    {name: "Frigo Camelo", img: "https://via.placeholder.com/350?text=Frigo+Camelo"},
    {name: "Tralalero Tralala", img: "https://via.placeholder.com/350?text=Tralalero+Tralala"},
    {name: "Ballerina Cappuccina", img: "https://via.placeholder.com/350?text=Ballerina+Cappuccina"},
    {name: "Bombardiro Crocodilo", img: "https://via.placeholder.com/350?text=Bombardiro+Crocodilo"},
    {name: "Chimpanzini Bananini", img: "https://via.placeholder.com/350?text=Chimpanzini+Bananini"}
];

let score = 0;
let streak = 0;
let currentBrainRot;

const startBtn = document.getElementById("start-btn");
const menu = document.getElementById("menu");
const game = document.getElementById("game");
const questionImg = document.getElementById("question-img");
const optionsDiv = document.getElementById("options");
const feedbackDiv = document.getElementById("feedback");
const scoreboard = document.getElementById("scoreboard");

const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");
const bgMusic = document.getElementById("bg-music");

startBtn.addEventListener("click", () => {
    menu.style.display = "none";
    game.style.display = "block";
    bgMusic.play();
    nextQuestion();
});

function nextQuestion() {
    currentBrainRot = brainRots[Math.floor(Math.random() * brainRots.length)];
    questionImg.src = currentBrainRot.img;

    const options = [currentBrainRot.name];
    while (options.length < 5) {
        const randomName = brainRots[Math.floor(Math.random() * brainRots.length)].name;
        if (!options.includes(randomName)) options.push(randomName);
    }
    options.sort(() => Math.random() - 0.5);

    optionsDiv.innerHTML = "";
    options.forEach(option => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.textContent = option;
        btn.addEventListener("click", () => checkAnswer(option, btn));
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(option, btn) {
    if(option === currentBrainRot.name) {
        correctSound.play();
        streak++;
        score += 10 * streak;
        showFeedback("¡CORRECTO!", "green");
        btn.style.backgroundColor = "lightgreen";
        launchConfetti();
    } else {
        wrongSound.play();
        streak = 0;
        showFeedback("INCORRECTO!", "red");
        btn.style.backgroundColor = "tomato";
    }
    updateScoreboard();
    setTimeout(nextQuestion, 1200);
}

function showFeedback(text, color) {
    feedbackDiv.textContent = text;
    feedbackDiv.style.backgroundColor = color;
    feedbackDiv.style.display = "block";
    feedbackDiv.style.top = Math.random() * 50 + "vh"; // Aparece en posiciones distintas
    feedbackDiv.style.left = Math.random() * 70 + "vw";
    setTimeout(() => feedbackDiv.style.display = "none", 800);
}

function updateScoreboard() {
    scoreboard.textContent = `Racha: ${streak} | Puntos: ${score}`;
}

function launchConfetti() {
    for(let i=0; i<20; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.backgroundColor = `hsl(${Math.random()*360}, 100%, 50%)`;
        confetti.style.left = Math.random()*100+"vw";
        confetti.style.top = "-10px";
        document.body.appendChild(confetti);
        setTimeout(()=> confetti.remove(), 3000);
    }
}