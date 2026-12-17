(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SnakeRules = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- 冻结的规则与手感数值 ----------
  var COLS = 20;
  var ROWS = 16;
  var CELL = 8;
  var INITIAL_LENGTH = 3;
  var SCORE_PER_FOOD = 10;
  var SPEED_UP_EVERY = 50;
  var SPEED_STEP_MS = 10;
  var INITIAL_STEP_MS = 140;
  var MIN_STEP_MS = 80;
  var MAX_QUEUE = 2;
  var MAX_SCORE = (COLS * ROWS - INITIAL_LENGTH) * SCORE_PER_FOOD;
  var HI_KEY = 'gb-snake-hi';
  var MUTE_KEY = 'gb-snake-muted';
  var PALETTE = Object.freeze({
    L0: '#0f380f',
    L1: '#306230',
    L2: '#8bac0f',
    L3: '#9bbc0f'
  });

  function createSnake() {
    return [
      { x: 8, y: 8 },
      { x: 7, y: 8 },
      { x: 6, y: 8 }
    ];
  }

  function cellKey(x, y) {
    return x + ',' + y;
  }

  function sameCell(a, b) {
    return a.x === b.x && a.y === b.y;
  }

  function isUnitDirection(nx, ny) {
    return (nx === 0 && (ny === -1 || ny === 1)) ||
      (ny === 0 && (nx === -1 || nx === 1));
  }

  // 在空格中随机放置食物；无空格（满屏）返回 null
  function placeFood(snake, rng) {
    var random = typeof rng === 'function' ? rng : Math.random;
    var occupied = Object.create(null);
    var i;
    for (i = 0; i < snake.length; i++) {
      occupied[cellKey(snake[i].x, snake[i].y)] = true;
    }
    var free = [];
    for (var y = 0; y < ROWS; y++) {
      for (var x = 0; x < COLS; x++) {
        if (!occupied[cellKey(x, y)]) free.push({ x: x, y: y });
      }
    }
    if (!free.length) return null;
    var idx = Math.floor(random() * free.length);
    if (!(idx >= 0)) idx = 0;
    if (idx >= free.length) idx = free.length - 1;
    return free[idx];
  }

  function createGame(rng) {
    var snake = createSnake();
    return {
      snake: snake,
      dir: { x: 1, y: 0 },
      queue: [],
      food: placeFood(snake, rng),
      score: 0,
      stepMs: INITIAL_STEP_MS
    };
  }

  function stepMsForScore(score) {
    var s = Number(score) || 0;
    if (s < 0) s = 0;
    return Math.max(MIN_STEP_MS, INITIAL_STEP_MS - Math.floor(s / SPEED_UP_EVERY) * SPEED_STEP_MS);
  }

  function levelForScore(score) {
    return 1 + Math.floor((INITIAL_STEP_MS - stepMsForScore(score)) / SPEED_STEP_MS);
  }

  // 入队转向：禁止反向、重复方向，队列最多保留 2 个转向；成功返回 true
  function queueTurn(queue, dir, nx, ny) {
    if (!isUnitDirection(nx, ny)) return false;
    if (queue.length >= MAX_QUEUE) return false;
    var last = queue.length ? queue[queue.length - 1] : dir;
    if (nx === -last.x && ny === -last.y) return false;
    if (nx === last.x && ny === last.y) return false;
    queue.push({ x: nx, y: ny });
    return true;
  }

  // 推进一格。撞墙/撞已死时返回 died 事件且不移动蛇身；满屏时 win=true 且 food=null
  function stepGame(game, rng, options) {
    options = options || {};
    var nextDir = game.queue.length ? game.queue[0] : game.dir;
    var head = {
      x: game.snake[0].x + nextDir.x,
      y: game.snake[0].y + nextDir.y
    };
    var events = {
      moved: false,
      died: false,
      cause: null,
      ate: false,
      foodEaten: null,
      scoreGained: 0,
      score: game.score,
      newRecord: false,
      speedUp: false,
      stepMs: game.stepMs,
      win: false,
      length: game.snake.length
    };

    // 撞墙
    if (head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS) {
      events.died = true;
      events.cause = 'wall';
      return events;
    }

    var grow = !!game.food && sameCell(head, game.food);
    // 不吃食物时尾巴会让位；吃食物时尾巴不动，撞尾也算死
    var limit = grow ? game.snake.length : game.snake.length - 1;
    for (var i = 0; i < limit; i++) {
      if (sameCell(game.snake[i], head)) {
        events.died = true;
        events.cause = 'self';
        return events;
      }
    }

    // 提交移动
    if (game.queue.length) game.dir = game.queue.shift();
    game.snake.unshift(head);
    events.moved = true;

    if (grow) {
      var oldStep = game.stepMs;
      events.ate = true;
      events.foodEaten = { x: head.x, y: head.y };
      game.score += SCORE_PER_FOOD;
      events.scoreGained = SCORE_PER_FOOD;
      events.score = game.score;
      events.newRecord = game.score > (Number(options.hi) || 0);
      game.stepMs = stepMsForScore(game.score);
      events.stepMs = game.stepMs;
      events.speedUp = game.stepMs < oldStep;
      game.food = placeFood(game.snake, rng);
      events.win = game.food === null;
    } else {
      game.snake.pop();
    }

    events.length = game.snake.length;
    return events;
  }

  return {
    COLS: COLS,
    ROWS: ROWS,
    CELL: CELL,
    INITIAL_LENGTH: INITIAL_LENGTH,
    SCORE_PER_FOOD: SCORE_PER_FOOD,
    SPEED_UP_EVERY: SPEED_UP_EVERY,
    SPEED_STEP_MS: SPEED_STEP_MS,
    INITIAL_STEP_MS: INITIAL_STEP_MS,
    MIN_STEP_MS: MIN_STEP_MS,
    MAX_QUEUE: MAX_QUEUE,
    MAX_SCORE: MAX_SCORE,
    HI_KEY: HI_KEY,
    MUTE_KEY: MUTE_KEY,
    PALETTE: PALETTE,
    createSnake: createSnake,
    createGame: createGame,
    placeFood: placeFood,
    stepMsForScore: stepMsForScore,
    levelForScore: levelForScore,
    queueTurn: queueTurn,
    stepGame: stepGame,
    sameCell: sameCell,
    isUnitDirection: isUnitDirection
  };
});
