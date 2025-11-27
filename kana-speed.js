// Kana Speed Game JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const startBtn = document.getElementById('start-game');
    const pauseBtn = document.getElementById('pause-game');
    const kanaInput = document.getElementById('kana-input');
    const hintBtn = document.getElementById('hint-btn');
    const skipBtn = document.getElementById('skip-btn');
    const gameOverModal = document.getElementById('game-over-modal');
    const playAgainBtn = document.getElementById('play-again');
    const backToMenuBtn = document.getElementById('back-to-menu');
    const targetDisplay = document.getElementById('target-display');
    
    // Game variables
    let score = 0;
    let lives = 3;
    let timeLeft = 60;
    let gameActive = false;
    let gamePaused = false;
    let gameTimer;
    let fallingKana = [];
    let currentKana = null;
    let correctCount = 0;
    let totalAttempts = 0;
    
    // Kana data
    const hiragana = [
        { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' },
        { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' }, { char: 'か', romaji: 'ka' },
        { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' }, { char: 'け', romaji: 'ke' },
        { char: 'こ', romaji: 'ko' }, { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' },
        { char: 'す', romaji: 'su' }, { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' },
        { char: 'た', romaji: 'ta' }, { char: 'ち', romaji: 'chi' }, { char: 'つ', romaji: 'tsu' },
        { char: 'て', romaji: 'te' }, { char: 'と', romaji: 'to' }
    ];
    
    const katakana = [
        { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' },
        { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' }, { char: 'カ', romaji: 'ka' },
        { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' }, { char: 'ケ', romaji: 'ke' },
        { char: 'コ', romaji: 'ko' }, { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' },
        { char: 'ス', romaji: 'su' }, { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' },
        { char: 'タ', romaji: 'ta' }, { char: 'チ', romaji: 'chi' }, { char: 'ツ', romaji: 'tsu' },
        { char: 'テ', romaji: 'te' }, { char: 'ト', romaji: 'to' }
    ];
    
    // Initialize game
    initializeGame();
    
    // Event listeners
    if (startBtn) startBtn.addEventListener('click', startGame);
    if (pauseBtn) pauseBtn.addEventListener('click', togglePause);
    if (kanaInput) kanaInput.addEventListener('keypress', handleInput);
    if (hintBtn) hintBtn.addEventListener('click', showHint);
    if (skipBtn) skipBtn.addEventListener('click', skipKana);
    if (playAgainBtn) playAgainBtn.addEventListener('click', startGame);
    if (backToMenuBtn) backToMenuBtn.addEventListener('click', () => {
        if (gameOverModal) gameOverModal.classList.remove('active');
    });
    
    function initializeGame() {
        initializeKanaReference();
        updateStats();
    }
    
    function initializeKanaReference() {
        const hiraganaRef = document.getElementById('hiragana-reference');
        const katakanaRef = document.getElementById('katakana-reference');
        
        if (hiraganaRef) {
            hiraganaRef.innerHTML = '';
            hiragana.forEach(kana => {
                const item = createKanaReferenceItem(kana);
                hiraganaRef.appendChild(item);
            });
        }
        
        if (katakanaRef) {
            katakanaRef.innerHTML = '';
            katakana.forEach(kana => {
                const item = createKanaReferenceItem(kana);
                katakanaRef.appendChild(item);
            });
        }
    }
    
    function createKanaReferenceItem(kana) {
        const div = document.createElement('div');
        div.className = 'kana-item';
        div.innerHTML = `
            <span class="kana-char">${kana.char}</span>
            <span class="kana-romaji">${kana.romaji}</span>
        `;
        return div;
    }
    
    function startGame() {
        // Reset game state
        score = 0;
        lives = 3;
        timeLeft = 60;
        gameActive = true;
        gamePaused = false;
        fallingKana = [];
        currentKana = null;
        correctCount = 0;
        totalAttempts = 0;
        
        // Update UI
        updateStats();
        if (kanaInput) {
            kanaInput.disabled = false;
            kanaInput.value = '';
            kanaInput.focus();
        }
        if (gameOverModal) gameOverModal.classList.remove('active');
        if (startBtn) startBtn.style.display = 'none';
        if (pauseBtn) pauseBtn.style.display = 'inline-block';
        
        // Clear existing kana
        const container = document.getElementById('falling-kana-container');
        if (container) container.innerHTML = '';
        
        // Update target display
        if (targetDisplay) {
            targetDisplay.textContent = 'Type the romaji for the falling characters';
            targetDisplay.className = 'target-display';
        }
        
        // Start game loop
        gameTimer = setInterval(gameLoop, 1000);
        spawnKana();
    }
    
    function togglePause() {
        if (!gameActive) return;
        
        gamePaused = !gamePaused;
        
        if (gamePaused) {
            if (pauseBtn) pauseBtn.textContent = 'Resume';
            if (kanaInput) kanaInput.disabled = true;
            showFeedback('Game Paused', 'var(--stone-gray)');
        } else {
            if (pauseBtn) pauseBtn.textContent = 'Pause';
            if (kanaInput) kanaInput.disabled = false;
            if (kanaInput) kanaInput.focus();
        }
    }
    
    function gameLoop() {
        if (!gameActive || gamePaused) return;
        
        timeLeft--;
        updateStats();
        
        if (timeLeft <= 0) {
            endGame();
            return;
        }
        
        // Move falling kana
        moveKana();
        
        // Spawn new kana occasionally
        if (Math.random() < 0.3) {
            spawnKana();
        }
    }
    
    function spawnKana() {
        const kanaType = document.getElementById('kana-type')?.value || 'hiragana';
        const difficulty = document.getElementById('difficulty')?.value || 'medium';
        
        let kanaPool;
        if (kanaType === 'hiragana') {
            kanaPool = hiragana;
        } else if (kanaType === 'katakana') {
            kanaPool = katakana;
        } else {
            kanaPool = [...hiragana, ...katakana];
        }
        
        const randomKana = kanaPool[Math.floor(Math.random() * kanaPool.length)];
        
        const kanaElement = document.createElement('div');
        kanaElement.className = 'falling-kana';
        kanaElement.textContent = randomKana.char;
        kanaElement.dataset.romaji = randomKana.romaji;
        
        // Set initial position based on difficulty
        const container = document.getElementById('falling-kana-container');
        if (!container) return;
        
        const maxLeft = container.clientWidth - 50;
        const left = Math.random() * maxLeft;
        
        kanaElement.style.left = `${left}px`;
        kanaElement.style.top = '0px';
        
        container.appendChild(kanaElement);
        
        fallingKana.push({
            element: kanaElement,
            romaji: randomKana.romaji,
            speed: getFallSpeed(difficulty),
            position: 0
        });
        
        if (!currentKana) {
            currentKana = fallingKana[fallingKana.length - 1];
            updateTargetDisplay();
        }
    }
    
    function getFallSpeed(difficulty) {
        switch(difficulty) {
            case 'easy': return 1;
            case 'medium': return 2;
            case 'hard': return 3;
            default: return 2;
        }
    }
    
    function moveKana() {
        const container = document.getElementById('falling-kana-container');
        if (!container) return;
        
        const containerHeight = container.clientHeight;
        
        fallingKana.forEach((kana, index) => {
            if (gamePaused) return;
            
            kana.position += kana.speed;
            kana.element.style.top = `${kana.position}px`;
            
            // Check if kana reached bottom
            if (kana.position >= containerHeight - 30) {
                kana.element.remove();
                fallingKana.splice(index, 1);
                loseLife();
                
                if (kana === currentKana) {
                    currentKana = fallingKana[0] || null;
                    updateTargetDisplay();
                }
            }
        });
    }
    
    function handleInput(e) {
        if (e.key === 'Enter' && currentKana && !gamePaused) {
            const input = kanaInput.value.trim().toLowerCase();
            const correctRomaji = currentKana.romaji.toLowerCase();
            totalAttempts++;
            
            if (input === correctRomaji) {
                // Correct answer
                score += 10;
                correctCount++;
                currentKana.element.remove();
                fallingKana = fallingKana.filter(k => k !== currentKana);
                currentKana = fallingKana[0] || null;
                updateTargetDisplay();
                
                // Visual feedback
                showFeedback('Correct! +10', 'var(--zen-green)');
            } else {
                // Wrong answer
                showFeedback('Try again!', '#dc3545');
            }
            
            if (kanaInput) kanaInput.value = '';
            updateStats();
        }
    }
    
    function showHint() {
        if (currentKana && score >= 5 && !gamePaused) {
            if (kanaInput) kanaInput.value = currentKana.romaji;
            showFeedback('Hint shown! -5 points', '#e67e22');
            score = Math.max(0, score - 5);
            updateStats();
        } else if (score < 5) {
            showFeedback('Not enough points for hint!', '#dc3545');
        }
    }
    
    function skipKana() {
        if (currentKana && !gamePaused) {
            currentKana.element.remove();
            fallingKana = fallingKana.filter(k => k !== currentKana);
            currentKana = fallingKana[0] || null;
            updateTargetDisplay();
            showFeedback('Skipped!', '#e67e22');
        }
    }
    
    function updateTargetDisplay() {
        if (!targetDisplay) return;
        
        if (currentKana) {
            targetDisplay.textContent = `Type: ${currentKana.romaji} for ${currentKana.element.textContent}`;
            targetDisplay.className = 'target-display active';
        } else {
            targetDisplay.textContent = 'Wait for next character...';
            targetDisplay.className = 'target-display';
        }
    }
    
    function showFeedback(message, color) {
        const feedback = document.createElement('div');
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${color};
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            font-weight: bold;
            z-index: 1000;
            pointer-events: none;
        `;
        
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.remove();
        }, 1000);
    }
    
    function loseLife() {
        lives--;
        updateStats();
        
        if (lives <= 0) {
            endGame();
        }
    }
    
    function updateStats() {
        const scoreElement = document.getElementById('score');
        const livesElement = document.getElementById('lives');
        const timerElement = document.getElementById('timer');
        
        if (scoreElement) scoreElement.textContent = score;
        if (livesElement) livesElement.textContent = lives;
        if (timerElement) timerElement.textContent = timeLeft;
    }
    
    function endGame() {
        gameActive = false;
        gamePaused = false;
        clearInterval(gameTimer);
        if (kanaInput) kanaInput.disabled = true;
        if (startBtn) startBtn.style.display = 'inline-block';
        if (pauseBtn) pauseBtn.style.display = 'none';
        
        // Clear all falling kana
        fallingKana.forEach(kana => kana.element.remove());
        fallingKana = [];
        
        // Calculate accuracy
        const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
        
        // Show game over modal
        const finalScore = document.getElementById('final-score');
        const correctAnswers = document.getElementById('correct-answers');
        const accuracyElement = document.getElementById('accuracy');
        const performanceRating = document.getElementById('performance-rating');
        
        if (finalScore) finalScore.textContent = score;
        if (correctAnswers) correctAnswers.textContent = correctCount;
        if (accuracyElement) accuracyElement.textContent = `${accuracy}%`;
        
        if (performanceRating) {
            let rating = '';
            let ratingClass = '';
            
            if (score >= 200) {
                rating = '🎉 Amazing! Kana Master!';
                ratingClass = 'excellent';
            } else if (score >= 100) {
                rating = '👍 Great Job! Keep practicing!';
                ratingClass = 'good';
            } else if (score >= 50) {
                rating = '👌 Good start! Practice makes perfect!';
                ratingClass = 'average';
            } else {
                rating = '💪 Keep practicing! You\'ll get better!';
                ratingClass = 'beginner';
            }
            
            performanceRating.innerHTML = `<p class="${ratingClass}">${rating}</p>`;
        }
        
        if (gameOverModal) gameOverModal.classList.add('active');
    }
});