let currentQuestion = 0;
let answers = [];
let testStarted = false;
let testStartTime = 0;
let timerInterval = null;
let timeLimit = 30 * 60;

// LocalStorage Fonksiyonları
function saveTestResult(name, score, correctCount) {
    const results = JSON.parse(localStorage.getItem('iq_results')) || [];
    const percentage = Math.round((correctCount / questions.length) * 100);
    results.push({
        name: name,
        score: score,
        correctCount: correctCount,
        percentage: percentage,
        date: new Date().toISOString()
    });
    localStorage.setItem('iq_results', JSON.stringify(results));
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    document.querySelector('.btn-icon').textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
}

function initTheme() {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        document.querySelector('.btn-icon').textContent = '☀️';
    }
}

function startTimer() {
    testStartTime = Date.now();
    const updateTimer = () => {
        const elapsed = Math.floor((Date.now() - testStartTime) / 1000);
        const remaining = timeLimit - elapsed;
        
        if (remaining <= 0) {
            clearInterval(timerInterval);
            finishTest();
            return;
        }
        
        const minutes = Math.floor(remaining / 60);
        const seconds = remaining % 60;
        const timerEl = document.getElementById('timer');
        timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        timerEl.className = remaining <= 60 ? 'timer danger' : remaining <= 300 ? 'timer warning' : 'timer';
    };
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

function startTest() {
    const userName = prompt('Lütfen adınızı girin:');
    if (!userName || userName.trim() === '') {
        alert('Lütfen bir ad girin!');
        return;
    }
    localStorage.setItem('currentUserName', userName);
    testStarted = true;
    answers = new Array(questions.length).fill(null);
    currentQuestion = 0;
    document.getElementById('startScreen').classList.remove('active');
    document.getElementById('testScreen').classList.add('active');
    startTimer();
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('questionNumber').textContent = `Soru ${currentQuestion + 1}`;
    document.getElementById('questionText').textContent = question.question;
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option' + (answers[currentQuestion] === index ? ' selected' : '');
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    document.getElementById('prevBtn').style.display = currentQuestion > 0 ? 'block' : 'none';
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Sonuçları Gör' : 'İleri →';
}

function selectOption(index) {
    // Eğer zaten bir cevap seçildiyse, yeni seçim yapmasını engelle
    if (answers[currentQuestion] !== null) {
        return;
    }
    
    answers[currentQuestion] = index;
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        opt.classList.remove('selected', 'correct', 'incorrect');
        if (i === index) {
            opt.classList.add(index === questions[currentQuestion].correct ? 'correct' : 'incorrect');
        }
    });
}

function nextQuestion() {
    if (answers[currentQuestion] === null) {
        alert('Lütfen bir cevap seçiniz!');
        return;
    }
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishTest();
    }
    window.scrollTo(0, 0);
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function finishTest() {
    clearInterval(timerInterval);
    let correctCount = 0;
    answers.forEach((answer, index) => {
        if (answer === questions[index].correct) correctCount++;
    });
    
    const percentage = (correctCount / questions.length) * 100;
    let iqScore = 50 + (percentage / 2);
    if (percentage >= 90) iqScore = 120 + Math.random() * 30;
    else if (percentage >= 75) iqScore = 105 + Math.random() * 20;
    else if (percentage >= 50) iqScore = 90 + Math.random() * 15;
    iqScore = Math.round(Math.min(150, Math.max(50, iqScore)));
    
    const incorrectCount = questions.length - correctCount;
    const successRate = Math.round(percentage);
    
    let interpretation = '';
    if (iqScore < 70) interpretation = '📊 Düşük IQ Seviyesi - Daha fazla pratik yapmanız önerilir.';
    else if (iqScore < 85) interpretation = '📊 Ortalama Altı - Mantıksal düşünmeyi geliştirin.';
    else if (iqScore < 100) interpretation = '📊 Ortalama - İyi temel becerilere sahipsiniz.';
    else if (iqScore < 115) interpretation = '📊 Ortalama Üstü - Güzel bir seviyedesiniz!';
    else if (iqScore < 130) interpretation = '🌟 Yüksek IQ - Üstün yetenekler!';
    else interpretation = '🎯 Çok Yüksek IQ - Oldukça akıllısınız!';
    
    const userName = localStorage.getItem('currentUserName') || 'Anonim';
    saveTestResult(userName, iqScore, correctCount);
    
    document.getElementById('testScreen').classList.remove('active');
    document.getElementById('resultScreen').classList.add('active');
    document.getElementById('scoreDisplay').textContent = iqScore;
    document.getElementById('interpretation').textContent = interpretation;
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('incorrectCount').textContent = incorrectCount;
    document.getElementById('successRate').textContent = successRate + '%';
    
    const scoreCircle = document.querySelector('.score-circle');
    if (iqScore < 85) scoreCircle.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a6f)';
    else if (iqScore < 100) scoreCircle.style.background = 'linear-gradient(135deg, #ffa502, #ff7a00)';
    else if (iqScore < 115) scoreCircle.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    else if (iqScore < 130) scoreCircle.style.background = 'linear-gradient(135deg, #4caf50, #45a049)';
    else scoreCircle.style.background = 'linear-gradient(135deg, #00bcd4, #0097a7)';
    
    window.scrollTo(0, 0);
}

function showStats() {
    document.getElementById('resultScreen').classList.remove('active');
    document.getElementById('statsScreen').classList.add('active');
    const results = JSON.parse(localStorage.getItem('iq_results')) || [];
    
    if (results.length === 0) {
        document.getElementById('totalTests').textContent = '0';
        document.getElementById('avgScore').textContent = '-';
        document.getElementById('avgSuccess').textContent = '-';
        document.getElementById('bestScore').textContent = '-';
    } else {
        const avgScore = Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length);
        const avgSuccess = Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length);
        const bestScore = Math.max(...results.map(r => r.score));
        document.getElementById('totalTests').textContent = results.length;
        document.getElementById('avgScore').textContent = avgScore;
        document.getElementById('avgSuccess').textContent = avgSuccess + '%';
        document.getElementById('bestScore').textContent = bestScore;
        
        const chart = document.getElementById('performanceChart');
        const recent = results.slice(-10).reverse();
        chart.innerHTML = '<div style="margin-bottom: 10px;"><strong>Son 10 Test</strong></div>';
        recent.forEach((r, i) => {
            const pct = (r.score / 150) * 100;
            const bar = document.createElement('div');
            bar.innerHTML = `<div style="display: flex; justify-content: space-between; margin-bottom: 3px; font-size: 0.85em;"><span>Test ${i + 1}</span><span>${r.score}</span></div><div style="width: 100%; height: 20px; background: var(--border-color); border-radius: 5px; overflow: hidden;"><div style="width: ${pct}%; height: 100%; background: linear-gradient(90deg, #667eea, #764ba2);"></div></div>`;
            bar.style.marginBottom = '10px';
            chart.appendChild(bar);
        });
    }
    window.scrollTo(0, 0);
}

function restartTest() {
    currentQuestion = 0;
    answers = [];
    testStarted = false;
    document.getElementById('resultScreen').classList.remove('active');
    document.getElementById('startScreen').classList.add('active');
}

function backToStart() {
    document.getElementById('statsScreen').classList.remove('active');
    document.getElementById('startScreen').classList.add('active');
}

window.addEventListener('load', initTheme);
