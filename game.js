// =============================================
// 拼音大冒險 - 中文拼音學習遊戲
// 適合國小 4~6 年級
// =============================================

// ===== WORD BANK =====
// 每個詞條包含：漢字、拼音、意思、難度（1~3）
const WORD_BANK = [
    // 難度 1 - 基礎常用字
    { char: '山', pinyin: 'shān', meaning: '山峰', level: 1 },
    { char: '水', pinyin: 'shuǐ', meaning: '水流', level: 1 },
    { char: '花', pinyin: 'huā', meaning: '花朵', level: 1 },
    { char: '鳥', pinyin: 'niǎo', meaning: '鳥類', level: 1 },
    { char: '月', pinyin: 'yuè', meaning: '月亮', level: 1 },
    { char: '星', pinyin: 'xīng', meaning: '星星', level: 1 },
    { char: '風', pinyin: 'fēng', meaning: '風吹', level: 1 },
    { char: '雨', pinyin: 'yǔ', meaning: '下雨', level: 1 },
    { char: '雪', pinyin: 'xuě', meaning: '下雪', level: 1 },
    { char: '天', pinyin: 'tiān', meaning: '天空', level: 1 },
    { char: '地', pinyin: 'dì', meaning: '大地', level: 1 },
    { char: '日', pinyin: 'rì', meaning: '太陽', level: 1 },
    { char: '火', pinyin: 'huǒ', meaning: '火焰', level: 1 },
    { char: '木', pinyin: 'mù', meaning: '木頭', level: 1 },
    { char: '石', pinyin: 'shí', meaning: '石頭', level: 1 },
    { char: '人', pinyin: 'rén', meaning: '人類', level: 1 },
    { char: '心', pinyin: 'xīn', meaning: '心臟', level: 1 },
    { char: '手', pinyin: 'shǒu', meaning: '手掌', level: 1 },
    { char: '目', pinyin: 'mù', meaning: '眼睛', level: 1 },
    { char: '耳', pinyin: 'ěr', meaning: '耳朵', level: 1 },
    { char: '口', pinyin: 'kǒu', meaning: '嘴巴', level: 1 },
    { char: '牛', pinyin: 'niú', meaning: '牛', level: 1 },
    { char: '馬', pinyin: 'mǎ', meaning: '馬匹', level: 1 },
    { char: '羊', pinyin: 'yáng', meaning: '羊', level: 1 },
    { char: '魚', pinyin: 'yú', meaning: '魚類', level: 1 },

    // 難度 2 - 中等
    { char: '勇', pinyin: 'yǒng', meaning: '勇敢', level: 2 },
    { char: '智', pinyin: 'zhì', meaning: '智慧', level: 2 },
    { char: '義', pinyin: 'yì', meaning: '正義', level: 2 },
    { char: '禮', pinyin: 'lǐ', meaning: '禮貌', level: 2 },
    { char: '信', pinyin: 'xìn', meaning: '信用', level: 2 },
    { char: '善', pinyin: 'shàn', meaning: '善良', level: 2 },
    { char: '美', pinyin: 'měi', meaning: '美麗', level: 2 },
    { char: '德', pinyin: 'dé', meaning: '品德', level: 2 },
    { char: '學', pinyin: 'xué', meaning: '學習', level: 2 },
    { char: '師', pinyin: 'shī', meaning: '老師', level: 2 },
    { char: '書', pinyin: 'shū', meaning: '書本', level: 2 },
    { char: '筆', pinyin: 'bǐ', meaning: '筆', level: 2 },
    { char: '夢', pinyin: 'mèng', meaning: '夢想', level: 2 },
    { char: '歡', pinyin: 'huān', meaning: '歡喜', level: 2 },
    { char: '笑', pinyin: 'xiào', meaning: '微笑', level: 2 },
    { char: '動', pinyin: 'dòng', meaning: '運動', level: 2 },
    { char: '飛', pinyin: 'fēi', meaning: '飛翔', level: 2 },
    { char: '跑', pinyin: 'pǎo', meaning: '跑步', level: 2 },
    { char: '唱', pinyin: 'chàng', meaning: '唱歌', level: 2 },
    { char: '畫', pinyin: 'huà', meaning: '畫畫', level: 2 },
    { char: '春', pinyin: 'chūn', meaning: '春天', level: 2 },
    { char: '夏', pinyin: 'xià', meaning: '夏天', level: 2 },
    { char: '秋', pinyin: 'qiū', meaning: '秋天', level: 2 },
    { char: '冬', pinyin: 'dōng', meaning: '冬天', level: 2 },
    { char: '海', pinyin: 'hǎi', meaning: '大海', level: 2 },

    // 難度 3 - 進階
    { char: '翱', pinyin: 'áo', meaning: '翱翔', level: 3 },
    { char: '璀', pinyin: 'cuǐ', meaning: '璀璨', level: 3 },
    { char: '瑰', pinyin: 'guī', meaning: '玫瑰', level: 3 },
    { char: '毅', pinyin: 'yì', meaning: '堅毅', level: 3 },
    { char: '磅', pinyin: 'páng', meaning: '磅礡', level: 3 },
    { char: '澎', pinyin: 'péng', meaning: '澎湃', level: 3 },
    { char: '燦', pinyin: 'càn', meaning: '燦爛', level: 3 },
    { char: '韻', pinyin: 'yùn', meaning: '韻味', level: 3 },
    { char: '巍', pinyin: 'wēi', meaning: '巍峨', level: 3 },
    { char: '瞭', pinyin: 'liǎo', meaning: '瞭解', level: 3 },
    { char: '謙', pinyin: 'qiān', meaning: '謙虛', level: 3 },
    { char: '燕', pinyin: 'yàn', meaning: '燕子', level: 3 },
    { char: '鶴', pinyin: 'hè', meaning: '白鶴', level: 3 },
    { char: '蝶', pinyin: 'dié', meaning: '蝴蝶', level: 3 },
    { char: '嶺', pinyin: 'lǐng', meaning: '山嶺', level: 3 },
    { char: '瀑', pinyin: 'pù', meaning: '瀑布', level: 3 },
    { char: '霞', pinyin: 'xiá', meaning: '晚霞', level: 3 },
    { char: '穗', pinyin: 'suì', meaning: '稻穗', level: 3 },
    { char: '翠', pinyin: 'cuì', meaning: '翠綠', level: 3 },
    { char: '鬱', pinyin: 'yù', meaning: '鬱悶', level: 3 },
    { char: '驕', pinyin: 'jiāo', meaning: '驕傲', level: 3 },
    { char: '魄', pinyin: 'pò', meaning: '氣魄', level: 3 },
    { char: '蓮', pinyin: 'lián', meaning: '蓮花', level: 3 },
    { char: '楓', pinyin: 'fēng', meaning: '楓葉', level: 3 },
    { char: '瓊', pinyin: 'qióng', meaning: '瓊瑤', level: 3 },
];

// ===== GAME STATE =====
let gameState = {
    mode: null,           // 'charToPinyin' | 'pinyinToChar' | 'typePinyin' | 'fillTone'
    questions: [],
    currentIndex: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    totalQuestions: 10,
    answers: [],          // track each answer for review
    timerInterval: null,
    timeLeft: 15,
    timeMax: 15,
    isAnswering: false
};

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    setupKeyboardHandler();
});

function createParticles() {
    const container = document.getElementById('bgParticles');
    const colors = ['#6C5CE7', '#FD79A8', '#00CEC9', '#FDCB6E', '#74B9FF'];
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 20 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

function setupKeyboardHandler() {
    document.addEventListener('keydown', (e) => {
        if (gameState.mode === 'typePinyin' && e.key === 'Enter') {
            e.preventDefault();
            checkTypedAnswer();
        }
    });
}

// ===== SCREEN NAVIGATION =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function goHome() {
    clearTimer();
    showScreen('welcomeScreen');
    gameState.mode = null;
}

// ===== GAME START =====
function startGame(mode) {
    gameState = {
        mode: mode,
        questions: [],
        currentIndex: 0,
        score: 0,
        combo: 0,
        maxCombo: 0,
        correctCount: 0,
        totalQuestions: 10,
        answers: [],
        timerInterval: null,
        timeLeft: mode === 'typePinyin' ? 20 : 15,
        timeMax: mode === 'typePinyin' ? 20 : 15,
        isAnswering: false
    };

    // Generate questions
    generateQuestions();

    // Update UI
    updateScore();
    updateCombo();
    updateProgress();

    // Show/hide input vs answers
    const answersArea = document.getElementById('answersArea');
    const inputArea = document.getElementById('inputArea');
    if (mode === 'typePinyin') {
        answersArea.style.display = 'none';
        inputArea.classList.remove('hidden');
    } else {
        answersArea.style.display = 'block';
        inputArea.classList.add('hidden');
    }

    showScreen('gameScreen');
    loadQuestion();
}

function generateQuestions() {
    // Shuffle and pick questions; mix difficulty levels
    const shuffled = [...WORD_BANK].sort(() => Math.random() - 0.5);
    // Distribute: 40% level 1, 40% level 2, 20% level 3
    const l1 = shuffled.filter(w => w.level === 1);
    const l2 = shuffled.filter(w => w.level === 2);
    const l3 = shuffled.filter(w => w.level === 3);

    const picks = [];
    const counts = { l1: 4, l2: 4, l3: 2 };

    picks.push(...l1.slice(0, counts.l1));
    picks.push(...l2.slice(0, counts.l2));
    picks.push(...l3.slice(0, counts.l3));

    // Ensure we have 10
    while (picks.length < gameState.totalQuestions) {
        const extra = shuffled.find(w => !picks.includes(w));
        if (extra) picks.push(extra);
        else break;
    }

    // Shuffle the picks
    gameState.questions = picks.sort(() => Math.random() - 0.5);
}

// ===== LOAD QUESTION =====
function loadQuestion() {
    if (gameState.currentIndex >= gameState.totalQuestions) {
        showResults();
        return;
    }

    gameState.isAnswering = false;
    const q = gameState.questions[gameState.currentIndex];
    const questionArea = document.getElementById('questionArea');
    const questionLabel = document.getElementById('questionLabel');
    const questionCharacter = document.getElementById('questionCharacter');
    const questionHint = document.getElementById('questionHint');

    // Re-trigger animation
    questionArea.style.animation = 'none';
    void questionArea.offsetWidth;
    questionArea.style.animation = '';

    switch (gameState.mode) {
        case 'charToPinyin':
            questionLabel.textContent = '這個字的拼音是什麼？';
            questionCharacter.textContent = q.char;
            questionCharacter.style.fontSize = '5rem';
            questionHint.textContent = `提示：${q.meaning}`;
            generatePinyinChoices(q);
            break;
        case 'pinyinToChar':
            questionLabel.textContent = '這個拼音對應哪個字？';
            questionCharacter.textContent = q.pinyin;
            questionCharacter.style.fontSize = '3rem';
            questionHint.textContent = `提示：${q.meaning}`;
            generateCharChoices(q);
            break;
        case 'typePinyin':
            questionLabel.textContent = '請輸入這個字的拼音（含聲調）';
            questionCharacter.textContent = q.char;
            questionCharacter.style.fontSize = '5rem';
            questionHint.textContent = `提示：${q.meaning}`;
            const input = document.getElementById('pinyinInput');
            input.value = '';
            input.className = 'pinyin-input';
            input.focus();
            break;
        case 'fillTone':
            questionLabel.textContent = '請選出正確聲調的拼音';
            questionCharacter.textContent = q.char;
            questionCharacter.style.fontSize = '5rem';
            questionHint.textContent = `提示：${q.meaning}`;
            generateToneChoices(q);
            break;
    }

    updateProgress();
    startTimer();
}

// ===== GENERATE CHOICES =====
function generatePinyinChoices(correctWord) {
    const grid = document.getElementById('answersGrid');
    grid.innerHTML = '';

    // Get 3 wrong pinyin options
    const wrongOptions = getWrongPinyins(correctWord, 3);
    const choices = [correctWord.pinyin, ...wrongOptions].sort(() => Math.random() - 0.5);

    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = choice;
        btn.onclick = () => checkChoice(btn, choice, correctWord.pinyin);
        grid.appendChild(btn);
    });
}

function generateCharChoices(correctWord) {
    const grid = document.getElementById('answersGrid');
    grid.innerHTML = '';

    const wrongChars = getWrongChars(correctWord, 3);
    const choices = [correctWord.char, ...wrongChars].sort(() => Math.random() - 0.5);

    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = choice;
        btn.style.fontSize = '2rem';
        btn.onclick = () => checkChoice(btn, choice, correctWord.char);
        grid.appendChild(btn);
    });
}

function generateToneChoices(correctWord) {
    const grid = document.getElementById('answersGrid');
    grid.innerHTML = '';

    // Generate tone variants of the same base pinyin
    const basePinyin = removeTones(correctWord.pinyin);
    const toneVariants = generateToneVariants(basePinyin, correctWord.pinyin);

    const choices = [correctWord.pinyin, ...toneVariants].sort(() => Math.random() - 0.5);

    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = choice;
        btn.onclick = () => checkChoice(btn, choice, correctWord.pinyin);
        grid.appendChild(btn);
    });
}

function getWrongPinyins(correct, count) {
    const others = WORD_BANK.filter(w => w.pinyin !== correct.pinyin);
    const shuffled = others.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).map(w => w.pinyin);
}

function getWrongChars(correct, count) {
    const others = WORD_BANK.filter(w => w.char !== correct.char);
    const shuffled = others.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).map(w => w.char);
}

// ===== TONE HELPERS =====
const toneMap = {
    'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
    'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
    'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
    'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
    'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
    'ǖ': 'ü', 'ǘ': 'ü', 'ǚ': 'ü', 'ǜ': 'ü'
};

const toneVariantsMap = {
    'a': ['ā', 'á', 'ǎ', 'à'],
    'e': ['ē', 'é', 'ě', 'è'],
    'i': ['ī', 'í', 'ǐ', 'ì'],
    'o': ['ō', 'ó', 'ǒ', 'ò'],
    'u': ['ū', 'ú', 'ǔ', 'ù'],
    'ü': ['ǖ', 'ǘ', 'ǚ', 'ǜ']
};

function removeTones(pinyin) {
    let result = pinyin;
    for (const [toned, base] of Object.entries(toneMap)) {
        result = result.replace(toned, base);
    }
    return result;
}

function generateToneVariants(basePinyin, correctPinyin) {
    // Find which vowel has the tone mark in the correct pinyin
    const variants = [];

    // For each vowel in the base, try different tones
    for (const [base, tones] of Object.entries(toneVariantsMap)) {
        if (basePinyin.includes(base)) {
            for (const tone of tones) {
                const variant = basePinyin.replace(base, tone);
                if (variant !== correctPinyin && !variants.includes(variant)) {
                    variants.push(variant);
                }
            }
        }
    }

    // Shuffle and pick 3
    return variants.sort(() => Math.random() - 0.5).slice(0, 3);
}

// ===== CHECK ANSWERS =====
function checkChoice(btn, selected, correct) {
    if (gameState.isAnswering) return;
    gameState.isAnswering = true;
    clearTimer();

    const isCorrect = selected === correct;
    const allBtns = document.querySelectorAll('.answer-btn');

    // Disable all buttons
    allBtns.forEach(b => b.classList.add('disabled'));

    // Highlight correct and wrong
    if (isCorrect) {
        btn.classList.add('correct');
        onCorrectAnswer();
    } else {
        btn.classList.add('wrong');
        // Show which was correct
        allBtns.forEach(b => {
            if (b.textContent === correct) b.classList.add('correct');
        });
        onWrongAnswer();
    }

    // Record answer
    const q = gameState.questions[gameState.currentIndex];
    gameState.answers.push({
        word: q,
        wasCorrect: isCorrect,
        selected: selected
    });

    // Next question after delay
    setTimeout(() => {
        gameState.currentIndex++;
        loadQuestion();
    }, isCorrect ? 1000 : 2000);
}

function checkTypedAnswer() {
    if (gameState.isAnswering) return;
    gameState.isAnswering = true;
    clearTimer();

    const input = document.getElementById('pinyinInput');
    const typed = input.value.trim().toLowerCase();
    const q = gameState.questions[gameState.currentIndex];
    const correct = q.pinyin.toLowerCase();

    // Also accept without tone marks
    const isCorrect = typed === correct || typed === removeTones(correct);

    if (isCorrect) {
        input.classList.add('correct');
        onCorrectAnswer();
    } else {
        input.classList.add('wrong');
        onWrongAnswer(q.pinyin);
    }

    gameState.answers.push({
        word: q,
        wasCorrect: isCorrect,
        selected: typed
    });

    setTimeout(() => {
        gameState.currentIndex++;
        loadQuestion();
    }, isCorrect ? 1000 : 2500);
}

function onCorrectAnswer() {
    gameState.correctCount++;
    gameState.combo++;
    if (gameState.combo > gameState.maxCombo) {
        gameState.maxCombo = gameState.combo;
    }

    // Score: base 100 + combo bonus
    const comboBonus = Math.min(gameState.combo - 1, 5) * 20;
    gameState.score += 100 + comboBonus;

    updateScore();
    updateCombo();
    showFeedback(true);

    // Show combo popup for streaks
    if (gameState.combo >= 3) {
        showComboPopup(gameState.combo);
    }

    // Spawn mini confetti
    spawnConfetti(5);
}

function onWrongAnswer(correctAnswer) {
    gameState.combo = 0;
    updateCombo();
    showFeedback(false, correctAnswer);
}

// ===== TIMER =====
function startTimer() {
    clearTimer();
    gameState.timeLeft = gameState.timeMax;
    updateTimerBar();

    gameState.timerInterval = setInterval(() => {
        gameState.timeLeft -= 0.1;
        updateTimerBar();

        if (gameState.timeLeft <= 0) {
            clearTimer();
            timeUp();
        }
    }, 100);
}

function clearTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

function updateTimerBar() {
    const fill = document.getElementById('timerFill');
    const pct = Math.max(0, (gameState.timeLeft / gameState.timeMax) * 100);
    fill.style.width = pct + '%';
}

function timeUp() {
    if (gameState.isAnswering) return;
    gameState.isAnswering = true;

    const q = gameState.questions[gameState.currentIndex];

    // Mark all buttons as disabled and show correct answer
    if (gameState.mode !== 'typePinyin') {
        const allBtns = document.querySelectorAll('.answer-btn');
        allBtns.forEach(b => {
            b.classList.add('disabled');
            const target = gameState.mode === 'pinyinToChar' ? q.char : q.pinyin;
            if (b.textContent === target) b.classList.add('correct');
        });
    }

    gameState.combo = 0;
    updateCombo();
    showFeedback(false, q.pinyin, true);

    gameState.answers.push({
        word: q,
        wasCorrect: false,
        selected: '（超時）'
    });

    setTimeout(() => {
        gameState.currentIndex++;
        loadQuestion();
    }, 2000);
}

// ===== UI UPDATES =====
function updateScore() {
    document.getElementById('scoreValue').textContent = gameState.score;
}

function updateCombo() {
    const comboValue = document.getElementById('comboValue');
    comboValue.textContent = gameState.combo;
    if (gameState.combo >= 3) {
        comboValue.style.color = '#FDCB6E';
    } else {
        comboValue.style.color = '';
    }
}

function updateProgress() {
    document.getElementById('progressValue').textContent =
        `${gameState.currentIndex + 1}/${gameState.totalQuestions}`;
}

function showFeedback(isCorrect, correctAnswer, isTimeout = false) {
    const overlay = document.getElementById('feedbackOverlay');
    const icon = document.getElementById('feedbackIcon');
    const text = document.getElementById('feedbackText');
    const detail = document.getElementById('feedbackDetail');

    overlay.classList.remove('hidden');

    if (isCorrect) {
        const phrases = ['太棒了！🎉', '答對了！✨', '好厲害！💪', '完美！🌟', '太聰明了！🧠'];
        icon.textContent = '✅';
        text.textContent = phrases[Math.floor(Math.random() * phrases.length)];
        text.className = 'feedback-text correct-text';
        detail.textContent = '';
    } else {
        icon.textContent = isTimeout ? '⏰' : '❌';
        text.textContent = isTimeout ? '時間到！' : '再想想喔～';
        text.className = 'feedback-text wrong-text';
        if (correctAnswer) {
            detail.textContent = `正確答案是：${correctAnswer}`;
        } else {
            const q = gameState.questions[gameState.currentIndex];
            detail.textContent = `正確答案是：${q.pinyin}`;
        }
    }

    // Re-trigger animation
    const content = document.getElementById('feedbackContent');
    content.style.animation = 'none';
    void content.offsetWidth;
    content.style.animation = '';

    setTimeout(() => {
        overlay.classList.add('hidden');
    }, isCorrect ? 800 : 1800);
}

function showComboPopup(combo) {
    const popup = document.createElement('div');
    popup.className = 'combo-popup';
    popup.textContent = `${combo} 連擊！🔥`;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 1000);
}

// ===== CONFETTI =====
function spawnConfetti(count) {
    const colors = ['#6C5CE7', '#FD79A8', '#00CEC9', '#FDCB6E', '#74B9FF', '#FF6B6B'];
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = (Math.random() * 100) + '%';
        confetti.style.top = '-10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        confetti.style.width = (Math.random() * 8 + 5) + 'px';
        confetti.style.height = (Math.random() * 8 + 5) + 'px';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3500);
    }
}

function spawnBigConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => spawnConfetti(3), i * 50);
    }
}

// ===== RESULTS =====
function showResults() {
    clearTimer();

    const accuracy = Math.round((gameState.correctCount / gameState.totalQuestions) * 100);
    const stars = accuracy >= 90 ? 3 : accuracy >= 60 ? 2 : accuracy >= 30 ? 1 : 0;

    // Set title based on performance
    const titles = {
        3: '太棒了！你是拼音大師！🎉',
        2: '很不錯！繼續加油！💪',
        1: '加油！多練習就會進步！📚',
        0: '別灰心，下次一定更好！🌈'
    };

    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('accuracy').textContent = accuracy + '%';
    document.getElementById('maxCombo').textContent = gameState.maxCombo;
    document.getElementById('resultTitle').textContent = titles[stars];

    // Stars
    const starEls = document.querySelectorAll('.result-star');
    starEls.forEach((el, i) => {
        el.className = 'result-star' + (i < stars ? ' earned' : '');
    });

    // Review list
    const reviewList = document.getElementById('reviewList');
    reviewList.innerHTML = '';
    gameState.answers.forEach(ans => {
        const item = document.createElement('div');
        item.className = `review-item ${ans.wasCorrect ? 'was-correct' : 'was-wrong'}`;
        item.innerHTML = `
            <div class="char">${ans.word.char}</div>
            <div class="pinyin">${ans.word.pinyin}</div>
            <div class="meaning">${ans.word.meaning}</div>
        `;
        reviewList.appendChild(item);
    });

    showScreen('resultScreen');

    if (stars >= 2) {
        spawnBigConfetti();
    }
}

function playAgain() {
    startGame(gameState.mode);
}

// ===== TONE INPUT HELPER =====
function insertTone(char) {
    const input = document.getElementById('pinyinInput');
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const value = input.value;
    input.value = value.slice(0, start) + char + value.slice(end);
    input.selectionStart = input.selectionEnd = start + char.length;
    input.focus();
}
