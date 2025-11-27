// Conversation Practice JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const scenarioCards = document.querySelectorAll('.scenario-card');
    const responseButtons = document.querySelectorAll('.response-btn');
    const historyMessages = document.getElementById('history-messages');
    const recordBtn = document.getElementById('record-btn');
    const pronunciationFeedback = document.getElementById('pronunciation-feedback');
    const practicePhrase = document.getElementById('practice-phrase');
    
    // Stats elements
    const correctAnswersEl = document.getElementById('correct-answers');
    const totalQuestionsEl = document.getElementById('total-questions');
    const accuracyRateEl = document.getElementById('accuracy-rate');
    
    // Game state
    let currentScenario = 'restaurant';
    let conversationStep = 0;
    let correctAnswers = 0;
    let totalQuestions = 0;
    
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
                nextPhrase: "かしこまりました。お席へご案内します。<br><em>Kashikomarimashita. O-seki e go-annai shimasu.</em><br>Certainly. I'll show you to your seat."
            },
            {
                partner: "ご注文はお決まりですか？<br><em>Go-chūmon wa o-kimari desu ka?</em><br>Have you decided on your order?",
                responses: [
                    "ラーメンお願いします (Rāmen onegaishimasu) - Ramen, please",
                    "メニューを見せてください (Menyū o misete kudasai) - Please show me the menu",
                    "おすすめは何ですか？ (O-susume wa nan desu ka?) - What do you recommend?"
                ],
                correct: 1,
                nextPhrase: "はい、メニューでございます。<br><em>Hai, menyū de gozaimasu.</em><br>Yes, here is the menu."
            },
            {
                partner: "お飲み物は何になさいますか？<br><em>O-nomimono wa nani ni nasaimasu ka?</em><br>What would you like to drink?",
                responses: [
                    "お水ください (O-mizu kudasai) - Water, please",
                    "ビールを一杯 (Bīru o ippai) - One beer",
                    "緑茶ください (Ryokucha kudasai) - Green tea, please"
                ],
                correct: 0,
                nextPhrase: "かしこまりました。すぐにお持ちします。<br><em>Kashikomarimashita. Sugu ni o-mochi shimasu.</em><br>Certainly. I'll bring it right away."
            }
        ],
        shopping: [
            {
                partner: "いらっしゃいませ！何をお探しですか？<br><em>Irasshaimase! Nani o o-sagashi desu ka?</em><br>Welcome! What are you looking for?",
                responses: [
                    "Tシャツを見たいです (T-shatsu o mitai desu) - I'd like to see T-shirts",
                    "これはいくらですか？ (Kore wa ikura desu ka?) - How much is this?",
                    "試着できますか？ (Shichaku dekimasu ka?) - Can I try this on?"
                ],
                correct: 0,
                nextPhrase: "こちらがTシャツコーナーです。<br><em>Kochira ga T-shatsu kōnā desu.</em><br>This is the T-shirt section."
            }
        ],
        directions: [
            {
                partner: "どうされましたか？<br><em>Dō saremashita ka?</em><br>What's wrong?",
                responses: [
                    "駅はどこですか？ (Eki wa doko desu ka?) - Where is the station?",
                    "トイレはどこですか？ (Toire wa doko desu ka?) - Where is the restroom?",
                    "新宿駅へ行きたいです (Shinjuku eki e ikitai desu) - I want to go to Shinjuku Station"
                ],
                correct: 2,
                nextPhrase: "まっすぐ行って左です。<br><em>Massugu itte hidari desu.</em><br>Go straight and turn left."
            }
        ]
    };
    
    // Initialize conversation
    initializeConversation();
    
    // Scenario selection
    scenarioCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            scenarioCards.forEach(c => c.classList.remove('active'));
            // Add active class to clicked card
            this.classList.add('active');
            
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
            totalQuestions++;
            
            // Check if response is correct
            const currentStep = scenarios[currentScenario][conversationStep];
            if (responseIndex === currentStep.correct) {
                correctAnswers++;
                setTimeout(() => {
                    addMessage(currentStep.nextPhrase, 'partner');
                    conversationStep++;
                    
                    if (conversationStep < scenarios[currentScenario].length) {
                        updateConversation();
                    } else {
                        addMessage("会話の練習お疲れ様でした！<br><em>Kaiwa no renshū otsukaresama deshita!</em><br>Great job with the conversation practice!", 'partner');
                        // Show completion message
                        setTimeout(() => {
                            addMessage("🎉 You completed this scenario! Try another one or practice more.", 'system');
                        }, 1500);
                    }
                }, 1000);
            } else {
                addMessage("もう一度試してみてください<br><em>Mō ichido tashite mite kudasai</em><br>Please try again", 'partner');
            }
            
            updateStats();
        });
    });
    
    // Pronunciation practice
    if (recordBtn) {
        recordBtn.addEventListener('click', function() {
            practicePronunciation();
        });
    }
    
    function initializeConversation() {
        updateStats();
        startConversation();
    }
    
    function startConversation() {
        updateConversation();
    }
    
    function updateConversation() {
        const currentStep = scenarios[currentScenario][conversationStep];
        const partnerText = document.getElementById('partner-text');
        if (partnerText && currentStep) {
            partnerText.innerHTML = currentStep.partner;
        }
        
        // Update response buttons
        if (currentStep) {
            responseButtons.forEach((button, index) => {
                if (index < currentStep.responses.length) {
                    button.textContent = currentStep.responses[index];
                    button.style.display = 'block';
                } else {
                    button.style.display = 'none';
                }
            });
        }
        
        // Update practice phrase
        if (practicePhrase && currentStep) {
            practicePhrase.textContent = currentStep.responses[currentStep.correct].split(' - ')[0];
        }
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
        
        // Show recording state
        pronunciationFeedback.innerHTML = '<p><i class="fas fa-microphone"></i> Recording... Speak now!</p>';
        pronunciationFeedback.style.color = 'var(--zen-green)';
        
        // Simulate recording and analysis process
        setTimeout(() => {
            const results = [
                { text: "Excellent pronunciation! 🎉 Perfect intonation and clarity.", color: "var(--zen-green)" },
                { text: "Good job! Minor adjustments needed for vowel sounds.", color: "var(--forest-dark)" },
                { text: "Keep practicing! Focus on the rhythm and pitch.", color: "#e67e22" }
            ];
            const randomResult = results[Math.floor(Math.random() * results.length)];
            pronunciationFeedback.innerHTML = `<p>${randomResult.text}</p>`;
            pronunciationFeedback.style.color = randomResult.color;
        }, 2000);
    }
    
    function updateStats() {
        if (correctAnswersEl) correctAnswersEl.textContent = correctAnswers;
        if (totalQuestionsEl) totalQuestionsEl.textContent = totalQuestions;
        if (accuracyRateEl) {
            const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
            accuracyRateEl.textContent = `${accuracy}%`;
        }
    }
    
    // Initialize first conversation
    startConversation();
});