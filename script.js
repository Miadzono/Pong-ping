// ============================================================
//  Ping Pong Arena — script.js
//  v0.2: кнопка старта + управление ракеткой + запуск мяча
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Элементы -----------------------------------------
  const startBtn = document.querySelector('.start-btn');
  const arena    = document.querySelector('.arena');
  const title    = document.querySelector('.arena-title');

  if (!startBtn || !arena) return;

  // --- 2. Состояние ----------------------------------------
  const state = {
    running: false,
    paddleY: 0,          // позиция левой ракетки (px от верха арены)
    paddleSpeed: 6,      // скорость движения за кадр
    keys: { up: false, down: false },
    ball: null,          // DOM-элемент мяча (появится при старте)
    rafId: null,         // id requestAnimationFrame
  };

  // --- 3. Создание игровых элементов -----------------------
  function createGameField() {
    // Ракетка игрока
    const paddle = document.createElement('div');
    paddle.className = 'paddle paddle-left';
    arena.appendChild(paddle);

    // Мяч
    const ball = document.createElement('div');
    ball.className = 'ball';
    arena.appendChild(ball);

    // Сетка (если ещё нет)
    if (!arena.querySelector('.net')) {
      const net = document.createElement('div');
      net.className = 'net';
      arena.appendChild(net);
    }

    state.ball = ball;
    state.paddle = paddle;

    // Стартовая позиция ракетки — по центру
    state.paddleY = (arena.clientHeight - paddle.offsetHeight) / 2;
    paddle.style.top = state.paddleY + 'px';

    // Стартовая позиция мяча — центр
    ball.style.left = (arena.clientWidth / 2 - 9) + 'px';
    ball.style.top  = (arena.clientHeight / 2 - 9) + 'px';
  }

  // --- 4. Управление ракеткой ------------------------------
  function onKeyDown(e) {
    if (!state.running) return;
    if (e.key === 'ArrowUp'   || e.key === 'w' || e.key === 'W') state.keys.up = true;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') state.keys.down = true;
  }
  function onKeyUp(e) {
    if (e.key === 'ArrowUp'   || e.key === 'w' || e.key === 'W') state.keys.up = false;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') state.keys.down = false;
  }

  // --- 5. Игровой цикл -------------------------------------
  function updatePaddle() {
    if (!state.paddle) return;

    const maxY = arena.clientHeight - state.paddle.offsetHeight;
    if (state.keys.up)   state.paddleY -= state.paddleSpeed;
    if (state.keys.down) state.paddleY += state.paddleSpeed;

    // Ограничиваем в пределах арены
    state.paddleY = Math.max(0, Math.min(maxY, state.paddleY));
    state.paddle.style.top = state.paddleY + 'px';
  }

  function gameLoop() {
    if (!state.running) return;
    updatePaddle();
    // TODO: здесь позже будет физика мяча
    state.rafId = requestAnimationFrame(gameLoop);
  }

  // --- 6. Старт / стоп -------------------------------------
  function startGame() {
    if (state.running) return;
    state.running = true;

    // Визуал
    startBtn.disabled = true;

    startBtn.textContent = 'Играем!';
    startBtn.classList.add('is-playing');
    if (title) title.textContent = 'МАТЧ ИДЁТ';

    // Поле
    createGameField();

    startBtn.textContent = 'Загрузка...';
    startBtn.classList.add('is-loading');


    // Меняем заголовок арены
    if (title) title.textContent = 'МАТЧ СКОРО НАЧНЁТСЯ';

    
    setTimeout(() => {
      startBtn.classList.remove('is-loading');
      startGame();
    }, 800);
  });


    // Слушатели клавиатуры
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup',   onKeyUp);

    // Цикл
    gameLoop();

    console.log('🎮 Игра запущена. Управление: ↑/↓ или W/S');
  }

  function stopGame() {
    state.running = false;
    if (state.rafId) cancelAnimationFrame(state.rafId);
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('keyup',   onKeyUp);
    console.log('⏹ Игра остановлена');
  }

  // --- 7. Обработчик кнопки --------------------------------
  startBtn.addEventListener('click', () => {
    startBtn.textContent = 'Загрузка...';
    startBtn.classList.add('is-loading');
    
    setTimeout(() => {
      startBtn.classList.remove('is-loading');
      startGame();
    }, 800);
  });

  // --- 8. Отладка из консоли -------------------------------
  window.gameDebug = {
    start: startGame,
    stop: stopGame,
    state,
  };

});