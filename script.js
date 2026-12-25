// ============================================================
//  Ping Pong Arena — script.js
//  Пока обрабатываем только одну кнопку — «Начать игру».
//  Остальные элементы (поиск, войти, уведомления, подписка)
//  добавим позже отдельными блоками.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Находим нужные элементы -------------------------
  const startBtn = document.querySelector('.start-btn');
  const arena    = document.querySelector('.arena');
  const title    = document.querySelector('.arena-title');

  // Если кнопки на странице нет — выходим, чтобы не падать
  if (!startBtn) return;

  // --- 2. Состояние игры ----------------------------------
  let isRunning = false;

  // --- 3. Обработчик кнопки -------------------------------
  function onStartClick() {
    if (isRunning) return;      // защита от двойного клика
    isRunning = true;

    // Визуальный отклик
    startBtn.disabled = true;
    startBtn.textContent = 'Загрузка...';
    startBtn.classList.add('is-loading');
<<<<<<< HEAD

    // Меняем заголовок арены
    if (title) title.textContent = 'МАТЧ СКОРО НАЧНЁТСЯ';
=======
    
    setTimeout(() => {
      startBtn.classList.remove('is-loading');
      startGame();
    }, 800);
  });
>>>>>>> 72209a3 (просто)

    // Имитация загрузки (потом тут будет запуск игры)
    setTimeout(() => {
      startBtn.textContent = 'Играем!';
      startBtn.classList.remove('is-loading');
      startBtn.classList.add('is-playing');

      // TODO: здесь будет запуск игры
      console.log('🎮 Игра запущена (пока заглушка)');
    }, 1200);
  }

  // --- 4. Вешаем слушатель --------------------------------
  startBtn.addEventListener('click', onStartClick);

  // --- 5. (на будущее) сброс состояния --------------------
  // Позволяет из консоли вернуть кнопку в исходное состояние:
  //   resetStartButton()
  window.resetStartButton = function () {
    isRunning = false;
    startBtn.disabled = false;
    startBtn.textContent = 'Начать игру';
    startBtn.classList.remove('is-loading', 'is-playing');
    if (title) title.textContent = 'ГОТОВ К МАТЧУ?';
  };

});