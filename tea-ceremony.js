// Tea Ceremony JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const stepNavBtns = document.querySelectorAll('.step-nav-btn');
    const stepContents = document.querySelectorAll('.step-content');
    const quizOptions = document.querySelectorAll('.quiz-option');
    const quizFeedback = document.getElementById('quiz-feedback');
    
    // Initialize tea ceremony
    initializeTeaCeremony();
    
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
    let quizCompleted = false;
    
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            if (quizCompleted) return;
            
            const isCorrect = this.dataset.correct === 'true';
            
            // Show feedback
            if (quizFeedback) {
                if (isCorrect) {
                    quizFeedback.innerHTML = '<p style="color: var(--zen-green);"><i class="fas fa-check-circle"></i> Correct! 🎉 Well done! This is the proper phrase for receiving tea.</p>';
                    this.classList.add('correct');
                    quizCompleted = true;
                } else {
                    quizFeedback.innerHTML = '<p style="color: #dc3545;"><i class="fas fa-times-circle"></i> Not quite. Try again!</p>';
                    this.classList.add('incorrect');
                }
            }
            
            // Disable all options after correct answer or show correct answer after multiple attempts
            if (isCorrect) {
                quizOptions.forEach(opt => {
                    opt.style.pointerEvents = 'none';
                    if (opt.dataset.correct !== 'true') {
                        opt.style.opacity = '0.6';
                    }
                });
            }
        });
    });
    
    function initializeTeaCeremony() {
        // Add any initialization logic here
        console.log('Tea Ceremony initialized');
        
        // Add subtle animations to step content
        stepContents.forEach((content, index) => {
            content.style.opacity = '0';
            content.style.transform = 'translateY(20px)';
            content.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            if (content.classList.contains('active')) {
                setTimeout(() => {
                    content.style.opacity = '1';
                    content.style.transform = 'translateY(0)';
                }, 100 * index);
            }
        });
    }
    
    // Add keyboard navigation for steps
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') {
            navigateSteps(1);
        } else if (e.key === 'ArrowLeft') {
            navigateSteps(-1);
        }
    });
    
    function navigateSteps(direction) {
        const currentActive = document.querySelector('.step-nav-btn.active');
        const currentStep = parseInt(currentActive.dataset.step);
        const newStep = currentStep + direction;
        
        if (newStep >= 1 && newStep <= 4) {
            const newActiveBtn = document.querySelector(`.step-nav-btn[data-step="${newStep}"]`);
            if (newActiveBtn) {
                newActiveBtn.click();
            }
        }
    }
});