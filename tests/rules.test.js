'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('../js/rules.js');

function snakeAt(cells) {
  return cells.map(([x, y]) => ({ x, y }));
}

function makeGame(cells, dir, food, extra) {
  return Object.assign({
    snake: snakeAt(cells),
    dir: { x: dir[0], y: dir[1] },
    queue: [],
    food: food ? { x: food[0], y: food[1] } : null,
    score: 0,
    stepMs: R.INITIAL_STEP_MS
  }, extra || {});
}

test('冻结常量与原版数值一致', () => {
  assert.equal(R.COLS, 20);
  assert.equal(R.ROWS, 16);
  assert.equal(R.CELL, 8);
  assert.equal(R.INITIAL_LENGTH, 3);
  assert.equal(R.SCORE_PER_FOOD, 10);
  assert.equal(R.SPEED_UP_EVERY, 50);
  assert.equal(R.INITIAL_STEP_MS, 140);
  assert.equal(R.MIN_STEP_MS, 80);
  assert.equal(R.SPEED_STEP_MS, 10);
  assert.equal(R.MAX_QUEUE, 2);
  assert.equal(R.MAX_SCORE, 3170);
  assert.equal(R.HI_KEY, 'gb-snake-hi');
  assert.equal(R.MUTE_KEY, 'gb-snake-muted');
  assert.deepEqual(R.PALETTE, {
    L0: '#0f380f',
    L1: '#306230',
    L2: '#8bac0f',
    L3: '#9bbc0f'
  });
});

test('初始对局：蛇身、方向、分数、速度、空队列与合法食物', () => {
  const game = R.createGame(() => 0);
  assert.deepEqual(game.snake, [
    { x: 8, y: 8 },
    { x: 7, y: 8 },
    { x: 6, y: 8 }
  ]);
  assert.deepEqual(game.dir, { x: 1, y: 0 });
  assert.deepEqual(game.queue, []);
  assert.equal(game.score, 0);
  assert.equal(game.stepMs, 140);
  assert.deepEqual(game.food, { x: 0, y: 0 });

  const last = R.createGame(() => 0.999999);
  assert.deepEqual(last.food, { x: 19, y: 15 });

  const mid = R.createGame(() => 0.5);
  assert.ok(mid.food.x >= 0 && mid.food.x < R.COLS);
  assert.ok(mid.food.y >= 0 && mid.food.y < R.ROWS);
  assert.ok(!mid.snake.some((s) => R.sameCell(s, mid.food)));
});

test('placeFood 只落在空格，满屏时返回 null，并夹紧越界随机数', () => {
  const snake = snakeAt([[0, 0], [1, 0], [2, 0]]);
  const first = R.placeFood(snake, () => 0);
  assert.deepEqual(first, { x: 3, y: 0 });

  const clampedLow = R.placeFood(snake, () => -0.5);
  assert.deepEqual(clampedLow, { x: 3, y: 0 });

  const clampedHigh = R.placeFood(snake, () => 1);
  assert.deepEqual(clampedHigh, { x: 19, y: 15 });

  const full = [];
  for (let y = 0; y < R.ROWS; y++) {
    for (let x = 0; x < R.COLS; x++) full.push({ x, y });
  }
  assert.equal(R.placeFood(full, () => 0), null);
});

test('速度曲线：每 50 分提速 10ms，最低 80ms，等级封顶 7', () => {
  const cases = [
    [0, 140, 1],
    [40, 140, 1],
    [50, 130, 2],
    [90, 130, 2],
    [100, 120, 3],
    [150, 110, 4],
    [200, 100, 5],
    [250, 90, 6],
    [300, 80, 7],
    [310, 80, 7],
    [3170, 80, 7],
    [-20, 140, 1]
  ];
  for (const [score, stepMs, level] of cases) {
    assert.equal(R.stepMsForScore(score), stepMs, `score=${score}`);
    assert.equal(R.levelForScore(score), level, `score=${score}`);
  }
});

test('转向队列：禁止反向/同向/非法方向，最多 2 个，且支持连续两次合法转向', () => {
  const dir = { x: 1, y: 0 };

  let q = [];
  assert.equal(R.queueTurn(q, dir, -1, 0), false, '禁止直接反向');
  assert.equal(R.queueTurn(q, dir, 1, 0), false, '重复方向无意义');
  assert.equal(R.queueTurn(q, dir, 0, 0), false, '非法方向');
  assert.equal(R.queueTurn(q, dir, 2, 0), false, '非法方向');
  assert.deepEqual(q, []);

  assert.equal(R.queueTurn(q, dir, 0, -1), true);
  assert.deepEqual(q, [{ x: 0, y: -1 }]);
  assert.equal(R.queueTurn(q, dir, 0, 1), false, '不能与已排队方向相反');
  assert.equal(R.queueTurn(q, dir, 0, -1), false, '不能重复已排队方向');

  assert.equal(R.queueTurn(q, dir, -1, 0), true, '连续两次转向可形成掉头');
  assert.deepEqual(q, [{ x: 0, y: -1 }, { x: -1, y: 0 }]);
  assert.equal(R.queueTurn(q, dir, 0, 1), false, '队列已满');
  assert.equal(q.length, 2);

  const q2 = [];
  assert.equal(R.queueTurn(q2, dir, 0, 1), true);
  assert.equal(R.queueTurn(q2, dir, 1, 0), true, '下→左是合法掉头路径');
  assert.deepEqual(q2, [{ x: 0, y: 1 }, { x: 1, y: 0 }]);
});

test('普通移动：头进尾出，长度与分数不变；队列转向按顺序生效', () => {
  const game = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [0, 0]);
  const ev = R.stepGame(game, () => 0, { hi: 0 });
  assert.equal(ev.moved, true);
  assert.equal(ev.died, false);
  assert.equal(ev.ate, false);
  assert.equal(ev.newRecord, false);
  assert.equal(ev.win, false);
  assert.equal(ev.length, 3);
  assert.deepEqual(game.snake, [
    { x: 6, y: 5 }, { x: 5, y: 5 }, { x: 4, y: 5 }
  ]);
  assert.equal(game.score, 0);

  const turning = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [0, 0]);
  turning.queue = [{ x: 0, y: -1 }, { x: -1, y: 0 }];
  const ev1 = R.stepGame(turning, () => 0);
  assert.deepEqual(turning.dir, { x: 0, y: -1 });
  assert.deepEqual(turning.snake[0], { x: 5, y: 4 });
  assert.deepEqual(turning.queue, [{ x: -1, y: 0 }]);
  assert.equal(ev1.length, 3);

  const ev2 = R.stepGame(turning, () => 0);
  assert.deepEqual(turning.dir, { x: -1, y: 0 });
  assert.deepEqual(turning.snake[0], { x: 4, y: 4 });
  assert.deepEqual(turning.queue, []);
  assert.equal(ev2.length, 3);
});

test('吃食物：加分、增长（尾巴不动）、重算速度、重放食物、判断新纪录', () => {
  const game = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [6, 5]);
  const ev = R.stepGame(game, () => 0, { hi: 0 });
  assert.equal(ev.moved, true);
  assert.equal(ev.ate, true);
  assert.equal(ev.foodEaten.x, 6);
  assert.equal(ev.foodEaten.y, 5);
  assert.equal(ev.scoreGained, 10);
  assert.equal(ev.score, 10);
  assert.equal(ev.length, 4);
  assert.equal(ev.newRecord, true);
  assert.equal(ev.speedUp, false);
  assert.equal(ev.stepMs, 140);
  assert.equal(ev.win, false);
  assert.equal(game.score, 10);
  assert.equal(game.stepMs, 140);
  assert.deepEqual(game.snake, [
    { x: 6, y: 5 }, { x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }
  ]);
  assert.ok(game.food);
  assert.ok(!game.snake.some((s) => R.sameCell(s, game.food)));

  const notRecord = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [6, 5]);
  assert.equal(R.stepGame(notRecord, () => 0, { hi: 10 }).newRecord, false);

  const record = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [6, 5]);
  assert.equal(R.stepGame(record, () => 0, { hi: 9 }).newRecord, true);
});

test('加速事件只在跨过 50 分档位时触发，最低 80ms 后不再触发', () => {
  const crossing = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [6, 5], { score: 40 });
  const ev = R.stepGame(crossing, () => 0, { hi: 0 });
  assert.equal(ev.score, 50);
  assert.equal(ev.speedUp, true);
  assert.equal(ev.stepMs, 130);
  assert.equal(crossing.stepMs, 130);

  const noCross = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [6, 5], { score: 10 });
  assert.equal(R.stepGame(noCross, () => 0).speedUp, false);

  const toMin = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [6, 5], { score: 290, stepMs: 90 });
  const evMin = R.stepGame(toMin, () => 0, { hi: 0 });
  assert.equal(evMin.score, 300);
  assert.equal(evMin.speedUp, true);
  assert.equal(evMin.stepMs, 80);

  const atCap = makeGame([[5, 5], [4, 5], [3, 5]], [1, 0], [6, 5], { score: 310, stepMs: 80 });
  const evCap = R.stepGame(atCap, () => 0, { hi: 0 });
  assert.equal(evCap.score, 320);
  assert.equal(evCap.speedUp, false);
  assert.equal(evCap.stepMs, 80);
});

test('撞墙：四个方向都判死，且不移动蛇身、不丢队列', () => {
  const cases = [
    { cells: [[19, 5], [18, 5], [17, 5]], dir: [1, 0] },
    { cells: [[0, 5], [1, 5], [2, 5]], dir: [-1, 0] },
    { cells: [[5, 0], [5, 1], [5, 2]], dir: [0, -1] },
    { cells: [[5, 15], [5, 14], [5, 13]], dir: [0, 1] }
  ];
  for (const c of cases) {
    const game = makeGame(c.cells, c.dir, [10, 10]);
    const before = JSON.stringify(game.snake);
    const ev = R.stepGame(game, () => 0);
    assert.equal(ev.died, true);
    assert.equal(ev.cause, 'wall');
    assert.equal(ev.moved, false);
    assert.equal(JSON.stringify(game.snake), before);
    assert.equal(game.score, 0);
  }

  const queued = makeGame([[5, 0], [4, 0], [3, 0]], [1, 0], [10, 10]);
  queued.queue = [{ x: 0, y: -1 }, { x: -1, y: 0 }];
  const ev = R.stepGame(queued, () => 0);
  assert.equal(ev.died, true);
  assert.equal(ev.cause, 'wall');
  assert.deepEqual(queued.dir, { x: 1, y: 0 });
  assert.deepEqual(queued.queue, [{ x: 0, y: -1 }, { x: -1, y: 0 }]);
  assert.deepEqual(queued.snake[0], { x: 5, y: 0 });
});

test('撞自己：不吃食物时尾巴会让位，吃食物时撞尾也算死', () => {
  // 头撞身体中段
  const bodyHit = makeGame([[5, 5], [5, 6], [5, 7]], [0, 1], [10, 10]);
  const evBody = R.stepGame(bodyHit, () => 0);
  assert.equal(evBody.died, true);
  assert.equal(evBody.cause, 'self');
  assert.equal(evBody.moved, false);
  assert.deepEqual(bodyHit.snake[0], { x: 5, y: 5 });

  // 头进入当前尾巴格：不吃食物时允许（尾巴让位）
  const tailFollow = makeGame([[5, 5], [5, 6], [6, 6], [6, 5]], [1, 0], [10, 10]);
  const evFollow = R.stepGame(tailFollow, () => 0);
  assert.equal(evFollow.died, false);
  assert.equal(evFollow.moved, true);
  assert.equal(evFollow.ate, false);
  assert.equal(evFollow.length, 4);
  assert.deepEqual(tailFollow.snake, [
    { x: 6, y: 5 }, { x: 5, y: 5 }, { x: 5, y: 6 }, { x: 6, y: 6 }
  ]);

  // 同一格但有食物：尾巴不动，判撞自己
  const tailEat = makeGame([[5, 5], [5, 6], [6, 6], [6, 5]], [1, 0], [6, 5]);
  const evTailEat = R.stepGame(tailEat, () => 0);
  assert.equal(evTailEat.died, true);
  assert.equal(evTailEat.cause, 'self');
  assert.equal(tailEat.score, 0);
  assert.deepEqual(tailEat.food, { x: 6, y: 5 });
  assert.equal(tailEat.snake.length, 4);
});

test('满屏通关：吃掉最后一颗食物触发 win、food 为 null、蛇长 320', () => {
  const snake = [];
  for (let y = 0; y < R.ROWS; y++) {
    for (let x = 0; x < R.COLS; x++) {
      if (x === 0 && y === 0) continue; // 唯一空格放食物
      snake.push({ x, y });
    }
  }
  // 头部放在 (1,0)，朝左进入 (0,0)
  const headIdx = snake.findIndex((s) => s.x === 1 && s.y === 0);
  const head = snake.splice(headIdx, 1)[0];
  snake.unshift(head);

  const game = {
    snake,
    dir: { x: -1, y: 0 },
    queue: [],
    food: { x: 0, y: 0 },
    score: R.MAX_SCORE - 10,
    stepMs: R.MIN_STEP_MS
  };
  const ev = R.stepGame(game, () => 0, { hi: 0 });
  assert.equal(ev.died, false);
  assert.equal(ev.ate, true);
  assert.equal(ev.win, true);
  assert.equal(ev.score, R.MAX_SCORE);
  assert.equal(ev.newRecord, true);
  assert.equal(ev.speedUp, false);
  assert.equal(game.food, null);
  assert.equal(game.snake.length, R.COLS * R.ROWS);
});
