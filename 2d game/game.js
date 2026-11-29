(() => {
  "use strict";

  const GAME_WIDTH = 1280;
  const GAME_HEIGHT = 720;
  const canvas = document.getElementById("game-canvas");

  if (!(canvas instanceof HTMLCanvasElement)) {
    console.error('SwitchRunner could not start: canvas element "#game-canvas" was not found.');
    return;
  }

  const context = canvas.getContext("2d");
  if (!context) {
    console.error("SwitchRunner could not start: a 2D canvas context is unavailable.");
    return;
  }

  canvas.width = GAME_WIDTH;
  canvas.height = GAME_HEIGHT;

  function resizeCanvas() {
    const scale = Math.min(
      window.innerWidth / GAME_WIDTH,
      window.innerHeight / GAME_HEIGHT
    );

    canvas.style.width = `${Math.floor(GAME_WIDTH * scale)}px`;
    canvas.style.height = `${Math.floor(GAME_HEIGHT * scale)}px`;
  }

  function render() {
    const background = context.createLinearGradient(0, 0, GAME_WIDTH, GAME_HEIGHT);
    background.addColorStop(0, "#182440");
    background.addColorStop(1, "#263e61");
    context.fillStyle = background;
    context.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    context.fillStyle = "#72e0c1";
    context.font = "700 64px system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("SwitchRunner", GAME_WIDTH / 2, GAME_HEIGHT / 2 - 30);

    context.fillStyle = "#d5def2";
    context.font = "24px system-ui, sans-serif";
    context.fillText("Canvas game foundation ready", GAME_WIDTH / 2, GAME_HEIGHT / 2 + 38);
  }

  let isRunning = false;

  function gameLoop() {
    if (!isRunning) {
      return;
    }

    render();
    window.requestAnimationFrame(gameLoop);
  }

  function startGameLoop() {
    if (isRunning) {
      return;
    }

    isRunning = true;
    window.requestAnimationFrame(gameLoop);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  startGameLoop();
})();