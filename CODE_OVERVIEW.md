# 团队仓库代码概览

> 盘点时间：2026-12-16。基线提交：`gameboy-snake` `8e77f48`；`github-trending-digest` `7892d72`。下文路径均相对各自仓库根目录。

## 一、gameboy-snake

### 1. 项目定位与技术栈

- **做什么**：仿 Game Boy 掌机外观的单页贪吃蛇小游戏，中文界面，包含液晶屏像素画、实体按键风格控制区、计分/最高分、暂停/重开、音效与循环背景音乐。
- **技术栈**：纯 HTML5 + CSS3 + 原生 JavaScript（IIFE、`var` 风格），无框架、无第三方依赖、无外部图片/音频资源。
- **浏览器能力**：Canvas 2D（160×128 逻辑分辨率）、`requestAnimationFrame`、Web Audio API（本地合成方波/三角波）、`localStorage`（最高分）。
- **语言/构建**：无 TypeScript、无打包器、无 `package.json`；内联脚本已通过 `node --check` 语法检查。

### 2. 目录与模块结构

仓库只有一个受版本控制的文件：

```text
gameboy-snake/
└── index.html   # 796 行；样式 + 结构 + 脚本全部内联
```

`index.html` 内部按区块组织：

| 区块 | 行号 | 内容 |
| --- | --- | --- |
| 样式 | L7-L326 | 机身 `.device`、屏幕 `.screen`/`.hud`、覆盖层 `.overlay`、十字键 `.dpad`、A/B 键、SELECT/START、两档缩放媒体查询 |
| DOM 结构 | L330-L383 | 掌机外壳、`#lcd` Canvas、`#score`/`#hi`、`#overlay`、`data-dir` 方向按钮、`#btnA/#btnB/#btnSelect/#btnStart` |
| 常量与状态 | L389-L408 | 棋盘 20×16、单元格 8px、最高分键 `gb-snake-hi`、状态机 `state`（`ready/running/paused/over`）、动画计时 `acc/lastTime` |
| 最高分与覆盖层 | L410-L443 | `readHi/writeHi`、`updateHud`、`showOverlay/hideOverlay` |
| 音频 | L445-L554 | `ensureAudio`、`beep`、`sfxEat/sfxStart/sfxOver`、`startMusic/stopMusic`、`toggleSound`；旋律与贝斯序列 `LEAD/BASS`（L452-L453） |
| 游戏逻辑 | L556-L678 | `placeFood`、`reset`、`start/restart`、`pause/resume`、`gameOver`、`primary`、`turn`、`step` |
| 渲染 | L681-L714 | `draw`：清屏、食物菱形、蛇身与蛇头眼睛 |
| 主循环 | L717-L737 | `frame(t)`：固定时间步累加，单帧 `dt` 上限 200ms |
| 输入绑定 | L739-L786 | 键盘、方向键 `pointerdown`、A/B/START/SELECT 事件 |
| 启动 | L788-L793 | `reset()` → `state='ready'` → 显示开始覆盖层 → 启动 `requestAnimationFrame` |

### 3. 关键入口与数据流

唯一入口是 `index.html`，加载后由 L788-L793 的自执行函数启动：

```text
键盘 / 触屏按钮
  ├─ 方向键、WASD、方向按钮 ──> turn() ──> 方向队列 queue（最多缓存 2 个，禁止反向）
  ├─ A / START / Space / Enter ─> primary() ─> start / pause / resume / restart
  ├─ B / R ────────────────────> restart() ─> start()
  └─ M / SELECT ───────────────> toggleSound()

frame(t)
  └─ 固定步长累计 ──> step()（每 stepMs 一次）
        ├─ 取队首方向、计算新蛇头
        ├─ 撞墙 / 撞自身判定 ──> gameOver()
        ├─ 吃到食物：+10 分、更新最高分、提速、重新放食物；无空位则进入 PERFECT 结算
        └─ 未吃到：蛇尾出队
  └─ draw() 每帧重绘 Canvas
```

- **状态与规则**：初始蛇长 3，每颗食物 +10 分；步进间隔从 140ms 起，每 50 分减少 10ms，最低 80ms（L666）。填满全盘时显示 `PERFECT!`（L670-L674）。
- **持久化**：最高分写入 `localStorage['gb-snake-hi']`，读取/写入均有 `try/catch` 兜底（L410-L422）。
- **音频**：首次用户操作时懒创建 `AudioContext`；音效走 `sfxGain`，音乐由 40ms 定时器提前 0.15s 调度 `LEAD/BASS` 音符（L518-L538）。
- **尺寸耦合**：Canvas 在 HTML 中写死 `width="160" height="128"`，与脚本中 `COLS=20 / ROWS=16 / CELL=8` 对应；修改棋盘尺寸时需同步改 HTML 属性和 CSS 布局。

### 4. 本地运行与构建

- **无需安装依赖或构建**：直接用浏览器打开 `index.html` 即可运行。
- 也可在仓库根目录起静态服务器：`python3 -m http.server 8000`，访问 `http://localhost:8000/`。
- 仓库内没有测试脚本、Lint 配置或 CI。

### 5. 值得注意的现状

- **完成度**：单文件可玩原型，核心玩法、暂停/重开、最高分、音效音乐均已实现；但没有任何自动化测试或浏览器回归用例。
- **工程化缺位**：没有 `README.md`、`package.json`、`.gitignore`、许可证或贡献说明；样式约 320 行、结构约 50 行、脚本约 410 行全部挤在一个文件，修改界面、逻辑、音频容易相互影响。
- **可维护性**：游戏状态是 IIFE 内的模块级变量（`snake/dir/queue/food/state/...`），`step()` 直接改状态并触发 DOM/音频/存储副作用，逻辑与表现耦合，难以单测；没有模块拆分或类型约束。
- **响应式较粗糙**：机身固定 380px 宽，仅在 `max-height: 690px` 和 `max-width: 420px` 时用 `transform: scale()` 整体缩放（L318-L325），布局占位不随缩放变化，且 `body` 设置 `overflow-x: hidden` 可能裁切边缘；移动端只提供屏幕方向键，没有滑动手势。
- **功能细节**：静音状态不持久化，界面无静音标识；`BATTERY` 指示灯只是装饰；键盘 `P` 可暂停/继续但底部提示文案未列出（L382）；最高分仅存本机浏览器。
- **音频小瑕疵**：`stopMusic()` 只清除定时器，已提前调度的 Web Audio 音符（约 0.15s 窗口）在暂停或静音后仍可能余音；运行中按重开不会重置音乐进度（`startMusic()` 发现已有定时器直接返回）。不影响主流程。

---

## 二、github-trending-digest

### 1. 项目定位与技术栈

- **做什么**：GitHub Trending 中文摘要的**生成结果归档仓库**，按日榜/月榜保存 JSON 原始数据和 Markdown 可读摘要，并维护一个索引页。
- **生成方式**：`README.md` 明确说明内容由外部工具 `dsh-github-trending` 生成并推送；**本仓库不包含生成器源码、配置或 CI 工作流**，属于只读数据产物。
- **技术栈**：无运行时代码。数据为 JSON（`schema: 3`）和带 YAML Front Matter 的 Markdown；摘要语言为中文（`summaryLang: "zh"`、`summarySource: "model"`），数据来源标记为 `source: "trending-html"`，内容摘要算法标记为 `contentHashAlgo: "jcs-sha256-v1"`，生成核心版本 `coreVersion: "0.13.4"`。

### 2. 目录与模块结构

```text
github-trending-digest/
├── README.md                                # 3 行，仅说明由 dsh-github-trending 生成推送
└── trending/
    ├── index.md                             # 索引表：日榜 3 条 + 月榜 1 条
    ├── daily/2026-11/
    │   ├── 2026-11-24.{json,md}             # 71 个仓库
    │   ├── 2026-11-26.{json,md}             # 72 个仓库
    │   └── 2026-11-28.{json,md}             # 73 个仓库（最新）
    └── monthly/2026/
        └── 2026-11.{json,md}                # 49 个仓库，degraded=true
```

没有 `src/`、`scripts/`、测试、依赖清单、Schema 文件或 `.github/`；`trending/` 下共 9 个文件：4 个快照 JSON、4 个对应 Markdown，加 1 个 `index.md`。

### 3. 关键文件与数据模型

- **人类入口**：`trending/index.md`，列出日榜/月榜的日期、数量、是否降级和摘要链接。
- **机器入口/最新快照**：`trending/daily/2026-11/2026-11-28.json`；月榜为 `trending/monthly/2026/2026-11.json`。
- **JSON 顶层字段**：`schema`、`date`、`period`（`daily|monthly`）、`languages`、`count`、`degraded`、`contentHash`、`contentHashAlgo`、`coreVersion`、`generatedAt`、`repos`。
- **`repos[]` 单条字段**：`fullName`、`url`、`description`（上游原文）、`language`、`stars`、`starsInPeriod`（周期新增 Star）、`forks`、`rank`、`source`、`summary`（中文模型摘要）、`summaryLang`、`summarySource`。
- **Markdown 结构**：YAML Front Matter（`date/period/languages/count/degraded/contentHash/coreVersion/generatedAt`，与 JSON 元数据一致，`generatedAt` 截到秒）→ `# 日期 趋势摘要` → `## all`、`## typescript`、`## python`、`## go`、`## rust` 表格（仓库链接、Stars、周期新增、中文摘要）。

各快照概况：

| 快照 | period | `date` | `count` | `degraded` | Markdown 各节行数 |
| --- | --- | --- | ---: | --- | --- |
| `daily/2026-11/2026-11-24` | daily | 2026-11-24 | 71 | false | all 16 / ts 17 / py 23 / go 12 / rust 14 |
| `daily/2026-11/2026-11-26` | daily | 2026-11-26 | 72 | false | all 16 / ts 17 / py 24 / go 12 / rust 14 |
| `daily/2026-11/2026-11-28` | daily | 2026-11-28 | 73 | false | all 16 / ts 18 / py 23 / go 13 / rust 14 |
| `monthly/2026/2026-11` | monthly | 2026-11-25 | 49 | true | all 19 / ts 0 / py 17 / go 21 / rust 0 |

### 4. 数据流与使用方式

从仓库内容与 README 可还原的链路：

```text
外部 dsh-github-trending（本仓库不可见）
  抓取 GitHub Trending HTML（trending-html）
    → 生成中文模型摘要（summarySource=model）
    → 合并去重为 repos[]，生成 JSON（含 contentHash）
    → 渲染 Markdown 摘要与 trending/index.md
    → 提交并推送（如 7892d72 "chore(trending): daily 2026-11-28 (#4)"）

本仓库消费者
  → 读 JSON 取结构化榜单（推荐以 repos[] 为唯一规范数据）
  → 读 Markdown 直接浏览摘要
  → 读 index.md 找历史快照
```

- JSON 中 `count == repos.length`，`rank` 均为连续 `1..N`，核心字段无缺失；`all` 是总榜前 16（月榜前 19）名，`repos[]` 是所有语言抓取结果合并去重后的全集（日榜还包含 `c/c++/html/shell` 等非目标语言仓库）。
- Markdown 的 `all` 与各语言表会重复收录同一仓库；**下游程序应以 JSON `repos[]` 为准**，不要拼接 Markdown 各节计数。
- 本地没有可执行的生成/构建步骤；阅读时用任意 Markdown/JSON 查看器即可，或 `python3 -m http.server 8000` 作静态文件浏览。重新生成内容需要在外部 `dsh-github-trending` 环境完成。

### 5. 值得注意的现状

- **纯产物仓库**：生成器、抓取逻辑、模型摘要提示词、校验规则、CI 均不在本仓库，README 只有 3 行；这里无法复现生成，也无法在仓库内修复生成问题，只能消费或手工补数据。
- **索引链接失效**：`trending/index.md` 位于 `trending/` 目录，但链接写成 `(trending/daily/2026-11/2026-11-28.md)` 等，标准相对路径会解析到不存在的 `trending/trending/daily/...`；4 个本地链接全部断开，README 也未链接到索引页。
- **月榜降级且 Markdown/JSON 不一致**：
  - `monthly/2026/2026-11.md` 提示“rust, typescript 抓取失败”，这两节为空表；但 `2026-11.json` 仍有 7 条 `language: "typescript"` 和 2 条 `language: "rust"` 记录（JSON 共 49 条，其中 python 16 条）。
  - 同文件 Markdown 的 `## python` 表有 17 行，包含 `TauricResearch/TradingAgents`，而 JSON 中该仓库的 `language` 是 `typescript`；即 Markdown 分节与 JSON 语言字段不一致，原因需查仓外生成器。
  - `languages` 字段在降级时仍固定列出 `[all, typescript, python, go, rust]`，消费者必须结合 `degraded` 和空节判断。
- **展示层小问题**：
  - 月榜 Markdown 表头仍写“今日新增”，实际展示的是周期新增 `starsInPeriod`（月增量），语义不符。
  - 负增长被格式化为 `+-22`、`+-55`：见 `daily/2026-11/2026-11-28.md` 的 `Tencent/LoopForge`（L92）与 `appwrite/appwrite`（L44）。
- **归档不连续**：日榜只有 11-24、11-26、11-28，缺少 11-25 与 11-27；月榜文件名是 `2026-11`，但 `date`/索引日期是快照日 2026-11-25，不是自然月末。
- **缺少契约与校验**：没有 Schema 文件、字段说明、测试或 CI；`schema: 3`、`jcs-sha256-v1` 等约定只能从样本推断，后续若下游要接入需自行固化校验。
