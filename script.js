// Variáveis globais do jogo
let secretNumber;
let maxAttempts = 10;
let attemptsLeft;
let gameOver = false;
let guessHistory = [];

/**
 * Inicializa o jogo com valores padrão
 */
function initGame() {
    // Gera número aleatório entre 1 e 100
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attemptsLeft = maxAttempts;
    gameOver = false;
    guessHistory = [];
    
    // Reset da interface
    document.getElementById('message').textContent = '';
    document.getElementById('message').className = 'message';
    document.getElementById('attempts').textContent = `Tentativas restantes: ${attemptsLeft}`;
    document.getElementById('guessInput').value = '';
    document.getElementById('guessInput').disabled = false;
    document.getElementById('guessBtn').disabled = false;
    document.getElementById('restartBtn').style.display = 'none';
    document.getElementById('history').style.display = 'none';
    document.getElementById('guesses').innerHTML = '';
    document.getElementById('guessInput').focus();
}

/**
 * Processa o palpite do jogador
 */
function makeGuess() {
    if (gameOver) return;

    const input = document.getElementById('guessInput');
    const guess = parseInt(input.value);
    const messageEl = document.getElementById('message');
    const attemptsEl = document.getElementById('attempts');

    // Validação do input
    if (isNaN(guess) || guess < 1 || guess > 100) {
        messageEl.textContent = '⚠️ Por favor, insira um número válido entre 1 e 100!';
        messageEl.className = 'message error';
        return;
    }

    // Adiciona palpite ao histórico
    guessHistory.push(guess);
    updateHistory();

    // Decrementa tentativas
    attemptsLeft--;
    attemptsEl.textContent = `Tentativas restantes: ${attemptsLeft}`;

    // Verifica o palpite
    if (guess === secretNumber) {
        // Vitória
        messageEl.textContent = `🎉 Parabéns! Você acertou! O número era ${secretNumber}!`;
        messageEl.className = 'message success';
        endGame();
    } else if (attemptsLeft === 0) {
        // Derrota
        messageEl.textContent = `😢 Você perdeu! O número secreto era ${secretNumber}.`;
        messageEl.className = 'message error';
        endGame();
    } else {
        // Dá dica
        if (guess < secretNumber) {
            messageEl.textContent = '📈 O número secreto é MAIOR!';
        } else {
            messageEl.textContent = '📉 O número secreto é MENOR!';
        }
        messageEl.className = 'message hint';
    }

    // Limpa o input e foca novamente
    input.value = '';
    input.focus();
}

/**
 * Atualiza o histórico visual de palpites
 */
function updateHistory() {
    const historyEl = document.getElementById('history');
    const guessesEl = document.getElementById('guesses');
    
    historyEl.style.display = 'block';
    guessesEl.innerHTML = '';
    
    guessHistory.forEach(guess => {
        const guessItem = document.createElement('span');
        guessItem.className = 'guess-item';
        guessItem.textContent = guess;
        guessesEl.appendChild(guessItem);
    });
}

/**
 * Finaliza o jogo
 */
function endGame() {
    gameOver = true;
    document.getElementById('guessInput').disabled = true;
    document.getElementById('guessBtn').disabled = true;
    document.getElementById('restartBtn').style.display = 'inline-block';
}

/**
 * Reinicia o jogo
 */
function restartGame() {
    initGame();
}

// Event listener para a tecla Enter
document.getElementById('guessInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        makeGuess();
    }
});

// Inicializa o jogo ao carregar a página
initGame();