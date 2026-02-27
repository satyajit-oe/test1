class MathGame {
    constructor() {
        this.correctAnswers = 0;
        this.currentQuestion = null;
        this.gameActive = true;
        this.miniGameActive = false;
        this.matchedPairs = 0;
        this.selectedCards = [];

        this.setupEventListeners();
        this.generateQuestion();
    }

    setupEventListeners() {
        const submitBtn = document.getElementById('submitBtn');
        const answerInput = document.getElementById('answerInput');
        const restartBtn = document.getElementById('restartBtn');
        const newGameBtn = document.getElementById('newGameBtn');

        submitBtn.addEventListener('click', () => this.checkAnswer());
        answerInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkAnswer();
        });
        restartBtn.addEventListener('click', () => this.startNewGame());
        newGameBtn.addEventListener('click', () => this.startNewGame());

        // Focus on input field
        answerInput.focus();
    }

    generateQuestion() {
        const operations = ['+', '-', '*'];
        const operation = operations[Math.floor(Math.random() * operations.length)];
        const num1 = Math.floor(Math.random() * 20) + 1;
        const num2 = Math.floor(Math.random() * 20) + 1;

        let answer;
        let questionText;

        switch (operation) {
            case '+':
                answer = num1 + num2;
                questionText = `${num1} + ${num2} = ?`;
                break;
            case '-':
                answer = num1 - num2;
                questionText = `${num1} - ${num2} = ?`;
                break;
            case '*':
                answer = num1 * num2;
                questionText = `${num1} × ${num2} = ?`;
                break;
        }

        this.currentQuestion = {
            question: questionText,
            answer: answer
        };

        document.getElementById('question').textContent = questionText;
    }

    checkAnswer() {
        if (!this.gameActive) return;

        const answerInput = document.getElementById('answerInput');
        const userAnswer = parseInt(answerInput.value);
        const feedback = document.getElementById('feedback');

        // Validate input
        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a valid number';
            feedback.className = 'feedback error';
            return;
        }

        // Check if correct
        if (userAnswer === this.currentQuestion.answer) {
            this.correctAnswers++;
            feedback.textContent = '✓ Correct!';
            feedback.className = 'feedback correct';
            
            document.getElementById('correctCount').textContent = this.correctAnswers;
            this.updateProgressBar();

            // Check if won
            if (this.correctAnswers === 5) {
                this.gameActive = false;
                setTimeout(() => this.showWinScreen(), 800);
            } else {
                // Generate next question
                answerInput.value = '';
                setTimeout(() => {
                    this.generateQuestion();
                    answerInput.focus();
                    feedback.textContent = '';
                    feedback.className = 'feedback';
                }, 1000);
            }
        } else {
            feedback.textContent = `✗ Wrong! The answer is ${this.currentQuestion.answer}`;
            feedback.className = 'feedback error';
            
            // Allow retry
            setTimeout(() => {
                answerInput.value = '';
                feedback.textContent = '';
                feedback.className = 'feedback';
                answerInput.focus();
            }, 1500);
        }
    }

    updateProgressBar() {
        const progressPercentage = (this.correctAnswers / 5) * 100;
        document.getElementById('progressFill').style.width = progressPercentage + '%';
    }

    showWinScreen() {
        document.getElementById('gameScreen').classList.add('hidden');
        document.getElementById('winScreen').classList.remove('hidden');
        this.initMiniGame();
    }

    initMiniGame() {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
        const colorPairs = [...colors, ...colors]; // Create pairs
        
        // Shuffle array
        for (let i = colorPairs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [colorPairs[i], colorPairs[j]] = [colorPairs[j], colorPairs[i]];
        }

        const colorGrid = document.getElementById('colorGrid');
        colorGrid.innerHTML = '';
        this.matchedPairs = 0;
        this.selectedCards = [];

        colorPairs.forEach((color, index) => {
            const card = document.createElement('div');
            card.className = 'color-card';
            card.dataset.color = color;
            card.dataset.index = index;
            card.addEventListener('click', () => this.selectCard(card));
            colorGrid.appendChild(card);
        });
    }

    selectCard(card) {
        if (this.selectedCards.length >= 2) return;
        if (card.classList.contains('matched')) return;
        if (this.selectedCards.includes(card)) return;

        card.classList.add('active');
        this.selectedCards.push(card);

        if (this.selectedCards.length === 2) {
            this.checkMatch();
        }
    }

    checkMatch() {
        const [card1, card2] = this.selectedCards;
        const match = card1.dataset.color === card2.dataset.color;

        if (match) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            this.matchedPairs++;

            if (this.matchedPairs === 6) {
                this.showGameOver();
            }
        }

        setTimeout(() => {
            if (!match) {
                card1.classList.remove('active');
                card2.classList.remove('active');
            }
            this.selectedCards = [];
        }, 600);
    }

    showGameOver() {
        document.getElementById('winScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.remove('hidden');
    }

    startNewGame() {
        this.correctAnswers = 0;
        this.gameActive = true;
        this.miniGameActive = false;
        this.matchedPairs = 0;
        this.selectedCards = [];

        document.getElementById('gameScreen').classList.remove('hidden');
        document.getElementById('winScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.add('hidden');

        document.getElementById('correctCount').textContent = '0';
        document.getElementById('progressFill').style.width = '0%';
        document.getElementById('feedback').textContent = '';
        document.getElementById('answerInput').value = '';

        this.generateQuestion();
        document.getElementById('answerInput').focus();
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new MathGame();
});
