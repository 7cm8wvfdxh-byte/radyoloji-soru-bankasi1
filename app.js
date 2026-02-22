// ===== APP STATE =====
let state = {
    currentScreen: 'home',
    quizQuestions: [],
    currentQuestionIndex: 0,
    correctCount: 0,
    wrongCount: 0,
    answered: false,
    wrongAnswers: [],
    sessionWrongAnswers: [],
    quizCategory: 'all',
    quizSize: 20,
    difficultyFilter: 'all',
    isExamMode: false,
};

// Load saved progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('radyoloji_progress');
    if (saved) {
        const data = JSON.parse(saved);
        state.wrongAnswers = data.wrongAnswers || [];
        return data;
    }
    return { solvedQuestions: {}, moduleStats: {}, wrongAnswers: [] };
}

function saveProgress(questionId, isCorrect, category) {
    const data = loadProgress();
    data.solvedQuestions[questionId] = isCorrect;
    if (!data.moduleStats[category]) {
        data.moduleStats[category] = { correct: 0, wrong: 0, total: 0 };
    }
    // Only count first attempt
    if (!(questionId in (data.firstAttempt || {}))) {
        data.firstAttempt = data.firstAttempt || {};
        data.firstAttempt[questionId] = isCorrect;
        data.moduleStats[category].total++;
        if (isCorrect) data.moduleStats[category].correct++;
        else data.moduleStats[category].wrong++;
    }
    if (!isCorrect && !data.wrongAnswers.includes(questionId)) {
        data.wrongAnswers.push(questionId);
    }
    if (isCorrect) {
        data.wrongAnswers = data.wrongAnswers.filter(id => id !== questionId);
    }
    state.wrongAnswers = data.wrongAnswers;
    localStorage.setItem('radyoloji_progress', JSON.stringify(data));
}

// ===== SCREEN MANAGEMENT =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    state.currentScreen = screenId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Push history state for back button support
    if (screenId !== 'home-screen') {
        history.pushState({ screen: screenId }, '', '');
    }
}

// ===== HOME SCREEN =====
function renderHome() {
    renderModuleGrid();
    renderOverallProgress();
    updateHeaderStats();
    renderYearCounts();
    showScreen('home-screen');
}

function renderYearCounts() {
    for (let y = 1; y <= 4; y++) {
        const count = QUESTIONS.filter(q => q.year === y).length;
        const el = document.getElementById(`year-${y}-count`);
        if (el) el.textContent = `${count} soru`;
    }
}

function setDifficultyFilter(diff) {
    state.difficultyFilter = diff;
    document.querySelectorAll('#difficulty-filters .filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.difficulty === diff);
    });
    // Update module grid to show filtered counts
    renderModuleGrid();
}

function renderModuleGrid() {
    const grid = document.getElementById('module-grid');
    const progress = loadProgress();
    const firstAttempt = progress.firstAttempt || {};

    grid.innerHTML = MODULES.map(mod => {
        const questions = QUESTIONS.filter(q => q.category === mod.id &&
            (state.difficultyFilter === 'all' || q.difficulty === state.difficultyFilter));

        let solved = 0;
        let correct = 0;
        questions.forEach(q => {
            if (q.id in firstAttempt) {
                solved++;
                if (firstAttempt[q.id]) correct++;
            }
        });

        const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
        const solvedLabel = state.difficultyFilter === 'all' ? 'çözüldü' : 'filtrede çözüldü';

        return `
            <div class="module-card" onclick="startQuiz('${mod.id}')" style="--module-color: ${mod.color}">
                <div class="module-emoji">${mod.emoji}</div>
                <div class="module-info">
                    <div class="module-name">${mod.name}</div>
                    <div class="module-count">${questions.length} soru · ${solved} ${solvedLabel}</div>
                    <div class="module-mini-progress">
                        <div class="module-mini-progress-fill" style="width: ${pct}%"></div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderOverallProgress() {
    const progress = loadProgress();
    const totalQ = QUESTIONS.length;
    const solved = Object.keys(progress.firstAttempt || {}).length;
    const correct = Object.values(progress.firstAttempt || {}).filter(v => v).length;
    const pct = totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0;

    document.getElementById('overall-progress-bar').style.width = `${pct}%`;

    const details = document.getElementById('progress-details');
    details.innerHTML = `
        <div class="progress-item">
            <div class="progress-dot" style="background: var(--accent-primary)"></div>
            <span>Toplam: ${totalQ} soru</span>
        </div>
        <div class="progress-item">
            <div class="progress-dot" style="background: var(--success)"></div>
            <span>Doğru: ${correct}</span>
        </div>
        <div class="progress-item">
            <div class="progress-dot" style="background: var(--error)"></div>
            <span>Yanlış: ${solved - correct}</span>
        </div>
        <div class="progress-item">
            <div class="progress-dot" style="background: var(--text-muted)"></div>
            <span>Kalan: ${totalQ - solved}</span>
        </div>
    `;
}

function updateHeaderStats() {
    const progress = loadProgress();
    const solved = Object.keys(progress.firstAttempt || {}).length;
    const correct = Object.values(progress.firstAttempt || {}).filter(v => v).length;
    const rate = solved > 0 ? Math.round((correct / solved) * 100) : 0;
    document.getElementById('total-solved').textContent = solved;
    document.getElementById('success-rate').textContent = `${rate}%`;
}

// ===== QUIZ ENGINE =====
function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function startQuiz(category, yearFilter) {
    let pool;
    if (category === 'wrong') {
        const progress = loadProgress();
        pool = QUESTIONS.filter(q => progress.wrongAnswers.includes(q.id));
        if (pool.length === 0) {
            alert('Henüz yanlış cevaplanan soru yok! Önce bir quiz çöz.');
            return;
        }
        state.quizCategory = 'wrong';
    } else if (category === 'year') {
        pool = QUESTIONS.filter(q => q.year === yearFilter);
        state.quizCategory = 'year-' + yearFilter;
    } else if (category === 'all') {
        pool = [...QUESTIONS];
        state.quizCategory = 'all';
    } else {
        pool = QUESTIONS.filter(q => q.category === category);
        state.quizCategory = category;
    }

    // Apply difficulty filter
    if (state.difficultyFilter !== 'all') {
        pool = pool.filter(q => q.difficulty === state.difficultyFilter);
    }

    if (pool.length === 0) {
        alert('Bu filtrelere uygun soru bulunamadı.');
        return;
    }

    state.quizQuestions = shuffleArray(pool).slice(0, Math.min(20, pool.length));
    state.quizSize = state.quizQuestions.length;
    state.currentQuestionIndex = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.sessionWrongAnswers = [];
    state.answered = false;

    let label;
    if (category === 'year') {
        label = yearFilter + '. Yıl';
    } else {
        label = category === 'all' ? 'Karışık' :
            category === 'wrong' ? 'Yanlışlar' :
                MODULES.find(m => m.id === category)?.name || category;
    }
    if (state.difficultyFilter !== 'all') {
        const diffLabels = { kolay: '🟢 Kolay', orta: '🟡 Orta', zor: '🔴 Zor' };
        label += ' · ' + diffLabels[state.difficultyFilter];
    }
    document.getElementById('quiz-category-label').textContent = label;

    showScreen('quiz-screen');
    renderQuestion();
}

function renderQuestion() {
    const q = state.quizQuestions[state.currentQuestionIndex];
    const mod = MODULES.find(m => m.id === q.category);

    document.getElementById('quiz-counter').textContent =
        `${state.currentQuestionIndex + 1} / ${state.quizSize}`;
    document.getElementById('quiz-progress-bar').style.width =
        `${((state.currentQuestionIndex) / state.quizSize) * 100}%`;
    document.getElementById('live-correct').textContent = `${state.correctCount} ✓`;
    document.getElementById('live-wrong').textContent = `${state.wrongCount} ✗`;
    document.getElementById('question-category-tag').textContent = mod ? mod.name : q.category;
    document.getElementById('question-text').textContent = q.question;

    // Show difficulty badge
    let diffBadge = document.getElementById('question-difficulty-badge');
    if (!diffBadge) {
        diffBadge = document.createElement('span');
        diffBadge.id = 'question-difficulty-badge';
        document.getElementById('question-category-tag').parentNode.insertBefore(diffBadge, document.getElementById('question-category-tag'));
    }
    const diffIcons = { kolay: '🟢', orta: '🟡', zor: '🔴' };
    const diffNames = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor' };
    diffBadge.className = `difficulty-badge diff-${q.difficulty || 'orta'}`;
    diffBadge.textContent = `${diffIcons[q.difficulty] || '🟡'} ${diffNames[q.difficulty] || 'Orta'}`;

    // Show source reference
    let sourceEl = document.getElementById('question-source-tag');
    if (!sourceEl) {
        sourceEl = document.createElement('div');
        sourceEl.id = 'question-source-tag';
        sourceEl.className = 'question-source-tag';
        document.getElementById('question-category-tag').after(sourceEl);
    }
    sourceEl.textContent = '';
    if (q.source) {
        sourceEl.append(document.createTextNode(`📚 ${q.source}`));
        const yearBadge = document.createElement('span');
        yearBadge.className = 'year-badge';
        yearBadge.textContent = `${q.year || '?'}. Yıl`;
        sourceEl.append(yearBadge);
        sourceEl.style.display = 'block';
    } else {
        sourceEl.style.display = 'none';
    }

    const letters = ['A', 'B', 'C', 'D', 'E'];
    const optionsList = document.getElementById('options-list');
    optionsList.innerHTML = q.options.map((opt, i) => `
        <div class="option-wrapper" id="option-wrapper-${i}">
            <button class="option-btn" id="option-${i}" onclick="selectAnswer(${i})">
                <span class="option-letter">${letters[i]}</span>
                <span>${opt}</span>
            </button>
            <div class="option-explanation hidden" id="option-exp-${i}"></div>
        </div>
    `).join('');

    document.getElementById('explanation-card').classList.add('hidden');
    state.answered = false;

    // Animate card
    const card = document.getElementById('question-card');
    card.style.animation = 'none';
    card.offsetHeight; // trigger reflow
    card.style.animation = 'slideUp 0.4s ease';
}

function selectAnswer(index) {
    if (state.answered) return;
    state.answered = true;

    const q = state.quizQuestions[state.currentQuestionIndex];
    const isCorrect = index === q.correctAnswer;
    const hasPerOptionExp = Array.isArray(q.explanations);

    // Disable all options
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.add('disabled'));

    // Highlight selected answer
    const selectedBtn = document.getElementById(`option-${index}`);
    if (isCorrect) {
        selectedBtn.classList.add('selected-correct');
        state.correctCount++;
    } else {
        selectedBtn.classList.add('selected-wrong');
        state.wrongCount++;
        document.getElementById(`option-${q.correctAnswer}`).classList.add('reveal-correct');
        state.sessionWrongAnswers.push({ question: q, selectedAnswer: index });
    }

    // Save progress
    saveProgress(q.id, isCorrect, q.category);

    // Update live stats
    document.getElementById('live-correct').textContent = `${state.correctCount} ✓`;
    document.getElementById('live-wrong').textContent = `${state.wrongCount} ✗`;

    // Show per-option explanations inline
    if (hasPerOptionExp) {
        q.options.forEach((opt, i) => {
            const expDiv = document.getElementById(`option-exp-${i}`);
            if (q.explanations[i]) {
                const isThis = i === q.correctAnswer;
                expDiv.innerHTML = `<span class="opt-exp-icon">${isThis ? '✅' : 'ℹ️'}</span> ${q.explanations[i]}`;
                expDiv.classList.remove('hidden');
                expDiv.classList.add(isThis ? 'exp-correct' : 'exp-info');
            }
        });
    }

    // Show main explanation card
    const expCard = document.getElementById('explanation-card');
    const expIcon = document.getElementById('explanation-icon');
    const expTitle = document.getElementById('explanation-title');
    const expText = document.getElementById('explanation-text');

    expIcon.textContent = isCorrect ? '✅' : '❌';
    expTitle.textContent = isCorrect ? 'Doğru!' : 'Yanlış!';
    expTitle.className = `explanation-title ${isCorrect ? 'correct' : 'wrong'}`;
    // Use legacy explanation or summary
    expText.textContent = q.explanation || (hasPerOptionExp ? q.explanations[q.correctAnswer] : '');

    const nextBtn = document.getElementById('btn-next');
    nextBtn.textContent = state.currentQuestionIndex >= state.quizSize - 1 ? 'Sonuçları Gör →' : 'Sonraki Soru →';

    expCard.classList.remove('hidden');

    setTimeout(() => {
        expCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

function nextQuestion() {
    state.currentQuestionIndex++;
    if (state.currentQuestionIndex >= state.quizSize) {
        showResults();
        return;
    }
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function quitQuiz() {
    goHome();
}

// ===== RESULTS SCREEN =====
function showResults() {
    showScreen('result-screen');

    const total = state.quizSize;
    const correct = state.correctCount;
    const pct = Math.round((correct / total) * 100);

    // Emoji based on score
    let emoji, title;
    if (pct >= 90) { emoji = '🏆'; title = 'Mükemmel!'; }
    else if (pct >= 70) { emoji = '🎉'; title = 'Harika!'; }
    else if (pct >= 50) { emoji = '💪'; title = 'İyi Gidiyorsun!'; }
    else { emoji = '📚'; title = 'Çalışmaya Devam!'; }

    document.getElementById('result-emoji').textContent = emoji;
    document.getElementById('result-title').textContent = title;
    document.getElementById('score-percent').textContent = `${pct}%`;
    document.getElementById('score-detail').textContent = `${correct}/${total}`;

    // Animate score ring
    const ring = document.getElementById('score-ring-fill');
    const circumference = 2 * Math.PI * 54; // r=54
    const offset = circumference - (pct / 100) * circumference;

    // Add SVG gradient definition if not exists
    const svg = ring.closest('svg');
    if (!svg.querySelector('defs')) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        grad.id = 'scoreGradient';
        grad.innerHTML = `
            <stop offset="0%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#a78bfa"/>
        `;
        defs.appendChild(grad);
        svg.prepend(defs);
    }

    ring.style.stroke = 'url(#scoreGradient)';
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference;
    setTimeout(() => {
        ring.style.strokeDashoffset = offset;
    }, 100);

    // Category breakdown
    const breakdown = document.getElementById('result-breakdown');
    const catStats = {};
    state.quizQuestions.forEach((q, i) => {
        if (!catStats[q.category]) catStats[q.category] = { correct: 0, total: 0 };
        catStats[q.category].total++;
    });
    // Count correct per category from session
    state.quizQuestions.forEach((q, i) => {
        const wasWrong = state.sessionWrongAnswers.some(w => w.question.id === q.id);
        if (!wasWrong) catStats[q.category].correct++;
    });

    breakdown.innerHTML = Object.entries(catStats).map(([cat, s]) => {
        const mod = MODULES.find(m => m.id === cat);
        return `
            <div class="breakdown-item">
                <span>${mod ? mod.emoji : ''}</span>
                <span>${mod ? mod.name : cat}</span>
                <span class="breakdown-correct">${s.correct}✓</span>
                <span class="breakdown-wrong">${s.total - s.correct}✗</span>
            </div>
        `;
    }).join('');

    updateHeaderStats();
}

function reviewWrongAnswers() {
    if (state.sessionWrongAnswers.length === 0) {
        alert('Bu quizde yanlış cevap yok! 🎉');
        return;
    }
    showReviewScreen(state.sessionWrongAnswers);
}

function showReviewScreen(wrongList) {
    showScreen('review-screen');
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const list = document.getElementById('review-list');

    if (wrongList.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎉</div>
                <div class="empty-state-text">Yanlış cevap yok. Tebrikler!</div>
            </div>
        `;
        return;
    }

    list.innerHTML = wrongList.map((item, i) => {
        const q = item.question;
        const mod = MODULES.find(m => m.id === q.category);
        const hasPerOptionExp = Array.isArray(q.explanations);
        const allExps = hasPerOptionExp ? q.options.map((opt, idx) => `
            <div class="review-answer ${idx === q.correctAnswer ? 'correct-answer' : (idx === item.selectedAnswer ? 'your-answer' : '')}">
                <strong>${letters[idx]})</strong> ${opt}
                ${q.explanations[idx] ? `<div class="review-opt-exp">${q.explanations[idx]}</div>` : ''}
            </div>
        `).join('') : `
            <div class="review-answer your-answer"><strong>Senin cevabın:</strong> ${letters[item.selectedAnswer]}) ${q.options[item.selectedAnswer]}</div>
            <div class="review-answer correct-answer"><strong>Doğru cevap:</strong> ${letters[q.correctAnswer]}) ${q.options[q.correctAnswer]}</div>
        `;
        return `
            <div class="review-item" style="animation-delay: ${i * 0.05}s">
                <div class="review-category">${mod ? mod.name : q.category}</div>
                <div class="review-question">${q.question}</div>
                <div class="review-answers">${allExps}</div>
                ${q.explanation ? `<div class="review-explanation">${q.explanation}</div>` : ''}
            </div>
        `;
    }).join('');
}

// ===== EXAM TIMER =====
let examTimer = null;
let examTimeRemaining = 0;

function startExam() {
    let pool = [...QUESTIONS];
    if (state.difficultyFilter !== 'all') {
        pool = pool.filter(q => q.difficulty === state.difficultyFilter);
    }
    if (pool.length < 10) {
        alert('Bu filtreye uygun yeterli soru yok. Filtreyi değiştirin.');
        return;
    }

    state.quizQuestions = shuffleArray(pool).slice(0, Math.min(40, pool.length));
    state.quizSize = state.quizQuestions.length;
    state.currentQuestionIndex = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.sessionWrongAnswers = [];
    state.answered = false;
    state.quizCategory = 'exam';
    state.isExamMode = true;

    let label = '⏱️ Sınav Modu';
    if (state.difficultyFilter !== 'all') {
        const diffLabels = { kolay: '🟢 Kolay', orta: '🟡 Orta', zor: '🔴 Zor' };
        label += ' · ' + diffLabels[state.difficultyFilter];
    }
    document.getElementById('quiz-category-label').textContent = label;

    showScreen('quiz-screen');
    renderQuestion();
    startExamTimer(60 * 60); // 60 minutes in seconds
}

function startExamTimer(seconds) {
    examTimeRemaining = seconds;
    updateTimerDisplay();

    // Create timer element if needed
    let timerEl = document.getElementById('exam-timer');
    if (!timerEl) {
        timerEl = document.createElement('div');
        timerEl.id = 'exam-timer';
        timerEl.className = 'exam-timer';
        document.querySelector('.quiz-header').appendChild(timerEl);
    }
    timerEl.style.display = 'flex';

    examTimer = setInterval(() => {
        examTimeRemaining--;
        updateTimerDisplay();
        if (examTimeRemaining <= 0) {
            clearInterval(examTimer);
            examTimer = null;
            alert('⏰ Süre doldu! Sınavınız otomatik olarak tamamlanıyor.');
            // Auto-answer remaining unanswered questions as wrong
            while (state.currentQuestionIndex < state.quizSize) {
                if (!state.answered) {
                    state.wrongCount++;
                    const q = state.quizQuestions[state.currentQuestionIndex];
                    state.sessionWrongAnswers.push({
                        question: q,
                        selectedAnswer: -1,
                        correctAnswer: q.correctAnswer
                    });
                }
                state.currentQuestionIndex++;
                state.answered = false;
            }
            state.isExamMode = false;
            showResults();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerEl = document.getElementById('exam-timer');
    if (!timerEl) return;
    const mins = Math.floor(examTimeRemaining / 60);
    const secs = examTimeRemaining % 60;
    timerEl.textContent = `⏱ ${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    // Color coding
    if (examTimeRemaining <= 300) { // Last 5 minutes
        timerEl.className = 'exam-timer timer-danger';
    } else if (examTimeRemaining <= 600) { // Last 10 minutes
        timerEl.className = 'exam-timer timer-warning';
    } else {
        timerEl.className = 'exam-timer';
    }
}

function stopExamTimer() {
    if (examTimer) {
        clearInterval(examTimer);
        examTimer = null;
    }
    state.isExamMode = false;
    const timerEl = document.getElementById('exam-timer');
    if (timerEl) timerEl.style.display = 'none';
}

function goHome() {
    stopExamTimer();
    renderHome();
}

// ===== HISTORY API (BACK BUTTON SUPPORT) =====
window.addEventListener('popstate', (e) => {
    if (state.currentScreen !== 'home-screen') {
        stopExamTimer();
        renderHome();
    }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    history.replaceState({ screen: 'home' }, '', '');
    renderHome();
});
