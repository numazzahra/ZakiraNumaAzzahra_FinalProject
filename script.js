// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
const grammarProgress = document.getElementById('grammar-progress');
const kanjiCanvas = document.getElementById('kanji-canvas');
const clearCanvas = document.getElementById('clear-canvas');
const checkKanji = document.getElementById('check-kanji');
const startJourney = document.getElementById('start-journey');
const dailyGoal = document.getElementById('daily-goal');
const goalValue = document.getElementById('goal-value');
const saveSettings = document.getElementById('save-settings');
const editAvatar = document.getElementById('edit-avatar');

// Theme Toggle
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update icon
        const icon = themeToggle.querySelector('i');
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Mobile Menu Toggle
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.className = navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (menuToggle) {
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }
        });
    });
}

// Grammar Progress Animation
const animateProgress = () => {
    if (grammarProgress) {
        grammarProgress.style.width = '45%';
    }
};

// Kanji Canvas
if (kanjiCanvas) {
    const ctx = kanjiCanvas.getContext('2d');
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;
    
    // Set canvas background
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--tea-white');
    ctx.fillRect(0, 0, kanjiCanvas.width, kanjiCanvas.height);
    
    // Set drawing style
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--forest-dark');
    
    // Drawing functions
    const startDrawing = (e) => {
        isDrawing = true;
        [lastX, lastY] = getPosition(e);
    };
    
    const draw = (e) => {
        if (!isDrawing) return;
        
        const [x, y] = getPosition(e);
        
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();
        
        [lastX, lastY] = [x, y];
    };
    
    const stopDrawing = () => {
        isDrawing = false;
    };
    
    const getPosition = (e) => {
        let x, y;
        
        if (e.type.includes('touch')) {
            const rect = kanjiCanvas.getBoundingClientRect();
            x = e.touches[0].clientX - rect.left;
            y = e.touches[0].clientY - rect.top;
        } else {
            x = e.offsetX;
            y = e.offsetY;
        }
        
        return [x, y];
    };
    
    // Event listeners for drawing
    kanjiCanvas.addEventListener('mousedown', startDrawing);
    kanjiCanvas.addEventListener('mousemove', draw);
    kanjiCanvas.addEventListener('mouseup', stopDrawing);
    kanjiCanvas.addEventListener('mouseout', stopDrawing);
    
    // Touch events for mobile
    kanjiCanvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrawing(e);
    });
    kanjiCanvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        draw(e);
    });
    kanjiCanvas.addEventListener('touchend', stopDrawing);
    
    // Clear canvas
    if (clearCanvas) {
        clearCanvas.addEventListener('click', () => {
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--tea-white');
            ctx.fillRect(0, 0, kanjiCanvas.width, kanjiCanvas.height);
        });
    }
    
    // Check kanji (simulated)
    if (checkKanji) {
        checkKanji.addEventListener('click', () => {
            // In a real app, this would use AI to analyze the drawing
            // For demo purposes, we'll just show a random result
            const results = [
                "Great! Almost perfect, pay attention to stroke order.",
                "Not bad, needs more practice.",
                "Perfect! You've mastered this kanji."
            ];
            
            const randomResult = results[Math.floor(Math.random() * results.length)];
            alert(randomResult);
        });
    }
}

// Start Journey Button
if (startJourney) {
    startJourney.addEventListener('click', () => {
        // Scroll to first feature section
        const explorerSection = document.getElementById('explorer');
        if (explorerSection) {
            explorerSection.scrollIntoView({ behavior: 'smooth' });
            
            // Show a welcome message
            setTimeout(() => {
                alert("Welcome to your Japanese learning journey! Let's start by exploring Japan virtually.");
            }, 1000);
        }
    });
}

// Daily Goal Slider
if (dailyGoal && goalValue) {
    dailyGoal.addEventListener('input', () => {
        goalValue.textContent = `${dailyGoal.value} minutes`;
    });
}

// Save Settings
if (saveSettings) {
    saveSettings.addEventListener('click', () => {
        // In a real app, this would save to a backend
        alert("Settings saved successfully!");
    });
}

// Edit Avatar
if (editAvatar) {
    editAvatar.addEventListener('click', () => {
        // In a real app, this would open a file picker
        alert("Avatar change feature coming soon!");
    });
}

// Progress Circles Animation
const progressCircles = document.querySelectorAll('.progress-circle');
progressCircles.forEach(circle => {
    const progress = circle.getAttribute('data-progress');
    circle.style.setProperty('--progress', `${progress}%`);
});

// Grammar Plant Growth Animation
const grammarPlants = document.querySelectorAll('.grammar-plant');
grammarPlants.forEach(plant => {
    const growth = plant.querySelector('.plant-growth');
    if (growth) {
        const level = plant.getAttribute('data-level');
        
        // Animate growth on scroll into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    growth.style.transform = 'scaleY(1)';
                    growth.style.opacity = '1';
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(plant);
        
        // Set initial state
        growth.style.transform = 'scaleY(0)';
        growth.style.opacity = '0.5';
        growth.style.transition = 'transform 1.5s ease, opacity 1.5s ease';
    }
});

// Initialize animations when page loads
window.addEventListener('load', () => {
    animateProgress();
    
    // Add subtle animation to feature cards
    const featureCards = document.querySelectorAll('.feature-card, .culture-card, .game-card, .progress-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Image lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = [].slice.call(document.querySelectorAll('img.lazy'));
    
    if ('IntersectionObserver' in window) {
        let lazyImageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let lazyImage = entry.target;
                    lazyImage.src = lazyImage.dataset.src;
                    lazyImage.classList.remove('lazy');
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });
        
        lazyImages.forEach(function(lazyImage) {
            lazyImageObserver.observe(lazyImage);
        });
    }
});

// Additional Features for New Pages

// Conversation Practice Page Features
if (document.querySelector('.conversation-area')) {
    // Initialize conversation practice
    const scenarioCards = document.querySelectorAll('.scenario-card');
    const responseButtons = document.querySelectorAll('.response-btn');
    const historyMessages = document.getElementById('history-messages');
    const recordBtn = document.getElementById('record-btn');
    const pronunciationFeedback = document.getElementById('pronunciation-feedback');
    
    let currentScenario = 'restaurant';
    let conversationStep = 0;
    
    // Scenario data
    const scenarios = {
        restaurant: [
            {
                partner: "いらっしゃいませ！何名様ですか？<br><em>Irasshaimase! Nan-mei sama desu ka?</em><br>Welcome! How many people?",
                responses: [
                    "二人です (Futari desu) - Two people",
                    "一人です (Hitori desu) - One person", 
                    "三人です (San-nin desu) - Three people"
                ],
                correct: 0,
                nextPhrase: "お席へご案内します (O-seki e go-annai shimasu) - I'll show you to your seat"
            }
        ]
    };
    
    // Scenario selection
    scenarioCards.forEach(card => {
        card.addEventListener('click', function() {
            currentScenario = this.dataset.scenario;
            conversationStep = 0;
            if (historyMessages) historyMessages.innerHTML = '';
            startConversation();
        });
    });
    
    // Response selection
    responseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const responseIndex = parseInt(this.dataset.response) - 1;
            addMessage(this.textContent, 'user');
            
            // Check if response is correct
            const currentStep = scenarios[currentScenario][conversationStep];
            if (responseIndex === currentStep.correct) {
                setTimeout(() => {
                    addMessage(currentStep.nextPhrase, 'partner');
                    conversationStep++;
                    
                    if (conversationStep < scenarios[currentScenario].length) {
                        updateConversation();
                    } else {
                        addMessage("会話の練習お疲れ様でした！ (Kaiwa no renshū otsukaresama deshita!) - Great job with the conversation practice!", 'partner');
                    }
                }, 1000);
            } else {
                addMessage("もう一度試してみてください (Mō ichido tashite mite kudasai) - Please try again", 'partner');
            }
        });
    });
    
    // Pronunciation practice
    if (recordBtn) {
        recordBtn.addEventListener('click', function() {
            practicePronunciation();
        });
    }
    
    function startConversation() {
        updateConversation();
    }
    
    function updateConversation() {
        const currentStep = scenarios[currentScenario][conversationStep];
        const partnerText = document.getElementById('partner-text');
        if (partnerText) partnerText.innerHTML = currentStep.partner;
        
        // Update response buttons
        responseButtons.forEach((button, index) => {
            if (index < currentStep.responses.length) {
                button.textContent = currentStep.responses[index];
                button.style.display = 'block';
            } else {
                button.style.display = 'none';
            }
        });
    }
    
    function addMessage(text, sender) {
        if (!historyMessages) return;
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.innerHTML = text;
        historyMessages.appendChild(messageDiv);
        historyMessages.scrollTop = historyMessages.scrollHeight;
    }
    
    function practicePronunciation() {
        if (!pronunciationFeedback) return;
        pronunciationFeedback.innerHTML = '<p>Recording... Speak now!</p>';
        
        // Simulate recording process
        setTimeout(() => {
            const results = [
                "Excellent pronunciation! 🎉",
                "Good job! Minor adjustments needed.",
                "Keep practicing! Focus on vowel sounds."
            ];
            const randomResult = results[Math.floor(Math.random() * results.length)];
            pronunciationFeedback.innerHTML = `<p>${randomResult}</p>`;
        }, 2000);
    }
    
    // Initialize first conversation
    startConversation();
}

// Tea Ceremony Page Features
if (document.querySelector('.ceremony-steps')) {
    const stepNavBtns = document.querySelectorAll('.step-nav-btn');
    const stepContents = document.querySelectorAll('.step-content');
    const quizOptions = document.querySelectorAll('.quiz-option');
    const quizFeedback = document.getElementById('quiz-feedback');
    
    // Step navigation
    stepNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const step = this.dataset.step;
            
            // Update active button
            stepNavBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            stepContents.forEach(content => {
                content.classList.remove('active');
                if (content.dataset.step === step) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Quiz functionality
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            const isCorrect = this.dataset.correct === 'true';
            
            // Show feedback
            if (quizFeedback) {
                if (isCorrect) {
                    quizFeedback.innerHTML = '<p style="color: var(--zen-green);">Correct! 🎉 Well done!</p>';
                    this.classList.add('correct');
                } else {
                    quizFeedback.innerHTML = '<p style="color: #dc3545;">Not quite. Try again!</p>';
                    this.classList.add('incorrect');
                    
                    // Show correct answer
                    quizOptions.forEach(opt => {
                        if (opt.dataset.correct === 'true') {
                            opt.classList.add('correct');
                        }
                    });
                }
            }
            
            // Disable all options after answer
            quizOptions.forEach(opt => {
                opt.style.pointerEvents = 'none';
            });
        });
    });
}

// Kana Speed Game Features
if (document.querySelector('.game-area')) {
    const startBtn = document.getElementById('start-game');
    const kanaInput = document.getElementById('kana-input');
    const hintBtn = document.getElementById('hint-btn');
    const gameOverModal = document.getElementById('game-over-modal');
    const playAgainBtn = document.getElementById('play-again');
    const backToMenuBtn = document.getElementById('back-to-menu');
    
    // Game variables
    let score = 0;
    let lives = 3;
    let timeLeft = 60;
    let gameActive = false;
    let gameTimer;
    let fallingKana = [];
    let currentKana = null;
    
    // Kana data
    const hiragana = [
        { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' },
        { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' }, { char: 'か', romaji: 'ka' },
        { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' }, { char: 'け', romaji: 'ke' },
        { char: 'こ', romaji: 'ko' }, { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' },
        { char: 'す', romaji: 'su' }, { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' }
    ];
    
    const katakana = [
        { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' },
        { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' }, { char: 'カ', romaji: 'ka' },
        { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' }, { char: 'ケ', romaji: 'ke' },
        { char: 'コ', romaji: 'ko' }, { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' },
        { char: 'ス', romaji: 'su' }, { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' }
    ];
    
    // Initialize kana reference
    initializeKanaReference();
    
    // Event listeners
    if (startBtn) startBtn.addEventListener('click', startGame);
    if (kanaInput) kanaInput.addEventListener('keypress', handleInput);
    if (hintBtn) hintBtn.addEventListener('click', showHint);
    if (playAgainBtn) playAgainBtn.addEventListener('click', startGame);
    if (backToMenuBtn) backToMenuBtn.addEventListener('click', () => {
        if (gameOverModal) gameOverModal.classList.remove('active');
    });
    
    function initializeKanaReference() {
        const hiraganaRef = document.getElementById('hiragana-reference');
        const katakanaRef = document.getElementById('katakana-reference');
        
        if (hiraganaRef) {
            hiragana.forEach(kana => {
                const item = createKanaReferenceItem(kana);
                hiraganaRef.appendChild(item);
            });
        }
        
        if (katakanaRef) {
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
        fallingKana = [];
        currentKana = null;
        
        // Update UI
        updateStats();
        if (kanaInput) kanaInput.disabled = false;
        if (kanaInput) kanaInput.focus();
        if (gameOverModal) gameOverModal.classList.remove('active');
        
        // Clear existing kana
        const container = document.getElementById('falling-kana-container');
        if (container) container.innerHTML = '';
        
        // Start game loop
        gameTimer = setInterval(gameLoop, 1000);
        spawnKana();
    }
    
    function gameLoop() {
        if (!gameActive) return;
        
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
            kana.position += kana.speed;
            kana.element.style.top = `${kana.position}px`;
            
            // Check if kana reached bottom
            if (kana.position >= containerHeight - 30) {
                kana.element.remove();
                fallingKana.splice(index, 1);
                loseLife();
                
                if (kana === currentKana) {
                    currentKana = fallingKana[0] || null;
                }
            }
        });
    }
    
    function handleInput(e) {
        if (e.key === 'Enter' && currentKana) {
            const input = kanaInput.value.trim().toLowerCase();
            const correctRomaji = currentKana.romaji.toLowerCase();
            
            if (input === correctRomaji) {
                // Correct answer
                score += 10;
                currentKana.element.remove();
                fallingKana = fallingKana.filter(k => k !== currentKana);
                currentKana = fallingKana[0] || null;
                
                // Visual feedback
                showFeedback('Correct! +10', 'green');
            } else {
                // Wrong answer
                showFeedback('Try again!', 'red');
            }
            
            if (kanaInput) kanaInput.value = '';
            updateStats();
        }
    }
    
    function showHint() {
        if (currentKana) {
            if (kanaInput) kanaInput.value = currentKana.romaji;
            showFeedback('Hint shown! -5 points', 'orange');
            score = Math.max(0, score - 5);
            updateStats();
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
        clearInterval(gameTimer);
        if (kanaInput) kanaInput.disabled = true;
        
        // Clear all falling kana
        fallingKana.forEach(kana => kana.element.remove());
        fallingKana = [];
        
        // Show game over modal
        const finalScore = document.getElementById('final-score');
        const correctAnswers = document.getElementById('correct-answers');
        const accuracy = document.getElementById('accuracy');
        
        if (finalScore) finalScore.textContent = score;
        if (correctAnswers) correctAnswers.textContent = Math.floor(score / 10);
        if (accuracy) accuracy.textContent = '75%'; // Simplified calculation
        
        if (gameOverModal) gameOverModal.classList.add('active');
    }
}

// Enhanced responsive features
window.addEventListener('resize', function() {
    // Recalculate any responsive elements if needed
    if (document.querySelector('.falling-kana-container')) {
        // Reset falling kana positions if game is active
        const container = document.getElementById('falling-kana-container');
        if (container) {
            fallingKana.forEach(kana => {
                const maxLeft = container.clientWidth - 50;
                kana.element.style.left = `${Math.min(parseInt(kana.element.style.left), maxLeft)}px`;
            });
        }
    }
});

// Error handling for missing elements
window.addEventListener('error', function(e) {
    console.log('Script error:', e.message);
});

// Performance optimization
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (Math.abs(scrollTop - lastScrollTop) > 50) {
        // Throttle scroll events for performance
        lastScrollTop = scrollTop;
    }
}, { passive: true });