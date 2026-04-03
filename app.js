document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const btnLearn = document.getElementById('btn-learn');
    const btnQuiz = document.getElementById('btn-quiz');
    const learnSection = document.getElementById('learn-section');
    const quizSection = document.getElementById('quiz-section');
    
    // Learning mode elements
    const numBtns = document.querySelectorAll('.num-btn');
    const tableDisplay = document.getElementById('table-display');
    const tableTitle = document.getElementById('table-title');
    const tableList = document.getElementById('table-list');
    
    // Quiz mode elements
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptionsContainer = document.getElementById('quiz-options');
    const quizFeedback = document.getElementById('quiz-feedback');
    const btnNextQuiz = document.getElementById('btn-next-quiz');
    const scoreDisplay = document.getElementById('score');

    // State
    let score = 0;
    let currentQuizAnswer = 0;
    let currentQuestionCount = 0;
    const MAX_QUESTIONS = 3;
    
    // Navigation
    btnLearn.addEventListener('click', () => {
        btnLearn.classList.add('active');
        btnQuiz.classList.remove('active');
        learnSection.classList.add('active');
        quizSection.classList.remove('active');
    });

    btnQuiz.addEventListener('click', () => {
        btnQuiz.classList.add('active');
        btnLearn.classList.remove('active');
        quizSection.classList.add('active');
        learnSection.classList.remove('active');
        currentQuestionCount = 0;
        btnNextQuiz.textContent = '다음 문제 ➡️';
        startQuiz();
    });

    // Learning Mode Logic
    numBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const num = parseInt(btn.dataset.num);
            showTable(num);
        });
    });

    function showTable(num) {
        tableDisplay.classList.remove('hidden');
        tableTitle.textContent = `⭐ ${num}단 ⭐`;
        tableList.innerHTML = '';
        
        for (let i = 1; i <= 9; i++) {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${num} x ${i} = <span style="color:var(--primary)">${num * i}</span></strong>`;
            
            // Add slight staggered animation
            li.style.animation = `fadeIn 0.3s ease forwards ${i * 0.05}s`;
            li.style.opacity = '0';
            
            tableList.appendChild(li);
        }
    }

    // Quiz Mode Logic
    function startQuiz() {
        quizFeedback.textContent = '';
        quizFeedback.className = 'feedback-text';
        btnNextQuiz.classList.add('hidden');
        quizOptionsContainer.innerHTML = '';
        
        if (currentQuestionCount >= MAX_QUESTIONS) {
            quizQuestion.innerHTML = `🎉 대단해요! 퀴즈 종료 🎉`;
            quizFeedback.textContent = '문제를 모두 풀었어요. 다시 하려면 퀴즈 모드 버튼을 누르세요!';
            quizFeedback.className = 'feedback-text feedback-correct';
            triggerConfetti();
            return;
        }

        currentQuestionCount++;
        
        // Generate random question
        const num1 = Math.floor(Math.random() * 8) + 2; // 2~9
        const num2 = Math.floor(Math.random() * 9) + 1; // 1~9
        currentQuizAnswer = num1 * num2;
        
        quizQuestion.innerHTML = `${num1} <span style="color:var(--primary)">x</span> ${num2} <span style="color:var(--primary)">=</span> ?`;
        
        // Generate options (1 correct, 2 wrong)
        const options = [currentQuizAnswer];
        while (options.length < 3) {
            const wrongAnswer = currentQuizAnswer + (Math.floor(Math.random() * 10) - 5);
            if (wrongAnswer !== currentQuizAnswer && wrongAnswer > 0 && !options.includes(wrongAnswer)) {
                options.push(wrongAnswer);
            }
        }
        
        // Shuffle options
        options.sort(() => Math.random() - 0.5);
        
        // Create buttons
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.addEventListener('click', () => checkAnswer(opt, btn));
            quizOptionsContainer.appendChild(btn);
        });
    }

    function checkAnswer(selected, btnElement) {
        // Disable all option buttons
        const allOptions = document.querySelectorAll('.option-btn');
        allOptions.forEach(btn => btn.disabled = true);
        
        if (selected === currentQuizAnswer) {
            // Correct!
            score += 10;
            scoreDisplay.textContent = score;
            quizFeedback.textContent = '🎉 정답이에요! 참 잘했어요! 🎉';
            quizFeedback.className = 'feedback-text feedback-correct';
            btnElement.style.background = '#badc58';
            btnElement.style.boxShadow = '0 6px 0 #95af46';
            
            // Confetti effect
            triggerConfetti();
        } else {
            // Wrong
            quizFeedback.textContent = '😅 아쉬워요! 다시 한번 생각해보세요.';
            quizFeedback.className = 'feedback-text feedback-wrong';
            btnElement.style.background = '#ff7979';
            btnElement.style.boxShadow = '0 6px 0 #eb4d4b';
            
            // Find and highlight correct answer
            allOptions.forEach(btn => {
                if(parseInt(btn.textContent) === currentQuizAnswer) {
                    btn.style.border = '5px solid #badc58';
                    btn.style.transform = 'scale(1.1)';
                }
            });
        }
        
        if (currentQuestionCount >= MAX_QUESTIONS) {
            btnNextQuiz.textContent = '결과 보기 🌟';
        } else {
            btnNextQuiz.textContent = '다음 문제 ➡️';
        }
        btnNextQuiz.classList.remove('hidden');
    }

    function triggerConfetti() {
        if(typeof confetti === 'function') {
            const duration = 2000;
            const end = Date.now() + duration;

            (function frame() {
                confetti({
                    particleCount: 5,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#ff6b6b', '#4ecdc4', '#ffe66d', '#badc58']
                });
                confetti({
                    particleCount: 5,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#ff6b6b', '#4ecdc4', '#ffe66d', '#badc58']
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
    }

    // 다음 문제 버튼 클릭 이벤트 복구
    btnNextQuiz.addEventListener('click', startQuiz);
});
