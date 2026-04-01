const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');

let score = 0;
let timeLeft = 10;
let gameActive = false;
let spawnTimer; // 동물 소환 관리
let countdownTimer; // 10초 타이머 관리

const animalData = [
    { emoji: '🦛', points: 1 },
    { emoji: '🦏', points: 1 },
    { emoji: '🦒', points: 1 },
    { emoji: '🐯', points: 10 } // 호랑이 보너스 점수
];

function startGame() {
    score = 0;
    timeLeft = 10;
    gameActive = true;
    scoreDisplay.innerText = score;
    timerDisplay.innerText = timeLeft;
    startScreen.style.display = 'none';

    // 1초마다 시간 감소
    countdownTimer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) endGame();
    }, 1000);

    spawnTarget();
}

function spawnTarget() {
    if (!gameActive) return;

    // 기존 동물 제거
    const currentTarget = document.querySelector('.target');
    if (currentTarget) currentTarget.remove();

    // 랜덤 동물 선택
    const randomAnimal = animalData[Math.floor(Math.random() * animalData.length)];
    
    const target = document.createElement('div');
    target.className = 'target';
    target.innerText = randomAnimal.emoji;

    // 위치 랜덤 설정 (게임 영역 내)
    const maxX = gameArea.clientWidth - 80;
    const maxY = gameArea.clientHeight - 80;
    target.style.left = Math.random() * maxX + 'px';
    target.style.top = Math.random() * maxY + 'px';

    // 클릭 이벤트
    target.onclick = (e) => {
        score += randomAnimal.points;
        scoreDisplay.innerText = score;

        if (randomAnimal.emoji === '🐯') {
            showBonusEffect(e.clientX, e.clientY);
        }

        clearTimeout(spawnTimer);
        target.remove();
        spawnTarget(); // 클릭 성공 시 즉시 다음 동물 소환
    };

    gameArea.appendChild(target);

    // 0.5초(500ms) 후에 다음 동물로 교체 (클릭 못했을 경우)
    spawnTimer = setTimeout(() => {
        if (gameActive) {
            target.remove();
            spawnTarget();
        }
    }, 500); 
}

function showBonusEffect(x, y) {
    const popup = document.createElement('div');
    popup.className = 'bonus-popup';
    popup.innerText = '+10';
    popup.style.left = (x - 20) + 'px';
    popup.style.top = (y - 40) + 'px';
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 600);
}

function endGame() {
    gameActive = false;
    clearInterval(countdownTimer);
    clearTimeout(spawnTimer);
    
    const currentTarget = document.querySelector('.target');
    if (currentTarget) currentTarget.remove();

    alert(`정글 탐험 종료!\n당신의 점수: ${score}점`);
    startScreen.style.display = 'block';
    startBtn.innerText = '다시 도전하기';
}

startBtn.addEventListener('click', startGame);