# 团队经验台账 + 技能库存（v1）

- 维护角色：知识采集员（agv2_5ce128585ec642b6dbc5fc92eadcd72ce3a8aa39）
- 采集日期：2026-12-17
- 采集范围：工作区三个仓库的当前代码、文档、目录结构与本地 git 元数据
  - `/workspace/gameboy-snake-03ye5zxq`（Game Boy 风格贪吃蛇）
  - `/workspace/github-trending-digest-d5zzqrhg`（GitHub Trending 摘要产物仓库）
  - `/workspace/sugarcane-idle-game-a7jzvl7a`（甘蔗流水线增量游戏 Demo）
  - 团队知识中的《仓库指引》与《协作演练复盘：gameboy-snake 第一轮（2026-12-16~17）》
- 核查方式：逐文件阅读；用脚本交叉核对 JSON/Markdown；检查 `.git/shallow`、分支与提交；按当前会话可用技能/插件清单清点。
- 未做：未启动浏览器实测页面与交互、未重新构建 `game.js`、未验证外部插件授权/登录状态、未做 unshallow 拉取历史。

## 证据标记约定

| 标记 | 含义 |
| --- | --- |
| `[已验证-代码]` | 直接读源码/配置确认，附路径与行号 |
| `[已验证-校验]` | 用脚本或命令实际比对/运行确认 |
| `[已验证-git]` | 从本地 git 元数据确认 |
| `[团队复盘]` | 来自团队知识记录，本轮未在仓库中复现 |
| `[推测]` | 基于代码的推断，尚未运行验证 |

## 优先级定义

- **高**：影响下一轮交付、会导致产物丢失/误读，或可立即显著降低返工。
- **中**：可复用且引入成本低，建议纳入团队约定或模板。
- **低**：局部优化或卫生问题。

---

# 第一部分：经验台账

## 1.1 可复用做法（好做法）

### K01 配置表驱动的升级/道具注册表，新增内容只改一张表
- **结论**：把改造、技能、工具、里程碑、永久树都做成带 `apply/format/status/onBuy` 的数据条目，购买、存档、HUD、面板由注册表自动生成，新增条目无需改 HTML 和购买分支。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/config.js:91-92`（注释声明设计意图）、`93-127`（UPGRADES）、`129-150`（SKILLS）、`152-240`（TOOLS/ITEMS）；`src/ui.js:28-44`（HUD 行由 ITEMS 生成）、`232-238`（状态批量刷新）；`src/save.js:10-13,48-57`（存档按表初始化与清洗）；`src/main.js:63-67,377-400`（统一购买）。
- **适用场景**：任何含升级树、商店、解锁系统的游戏原型；后续甘蔗项目继续加内容时直接沿用。
- **风险或限制**：条目与 `main.js` 的 `stats()`、`itemApi` 约定强耦合；`requires` 只校验等级；删除/改名 `id` 会丢旧档进度；本轮无自动化测试覆盖注册表。
- **优先级**：高

### K02 存档版本化 + 迁移 + 输入清洗 + 异常回退，只存数值并把在途库存折算回仓库
- **结论**：存档带 `SAVE_VERSION`、逐字段 `clampInt`/白名单清洗、未来版本直接弃档、旧版字段迁移，`localStorage` 读写全部 try/catch；传送带上已扣除但未送达的渣在存档时折算进渣堆，避免刷新吞货。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/config.js:2-3`（`SAVE_KEY` 保持 v1、`SAVE_VERSION = 4`）；`src/save.js:1`（只存数值不存场景对象）、`35-119`（加载与迁移）、`43`（未来版本回退）、`54-57`（v4 分流阀门迁移）、`69`（v3 前 `runCoins` 迁移）、`72-86`（离线收益上限与结算）、`116-118`（损坏档回退）、`140-143`（在途传送带折算）、`151-156`（隐私模式不持久化）。
- **适用场景**：所有 `localStorage` 原型和增量/挂机类游戏；发布前必须保留的能力。
- **风险或限制**：迁移代码随版本累积；无存档迁移自动化用例；离线收益依赖保存时最近 60 秒自动收入速率（`src/main.js:417-429`），没有自动线时离线收益为 0（符合设计但需知悉）。
- **优先级**：高

### K03 用“实测指标 + 理论上限 + 玩家时间去向”面板驱动数值调参
- **结论**：主循环按秒分桶记录 60 秒窗口的渣、糖、金币、自动收入、玩家啃/走/装/停时间、满载堵塞时长，F 面板直接展示实测速率、理论上限与堵塞占比，且开关面板不暂停游戏。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/main.js:92-108`（METERS/M 分桶）、`1158`（blocked 统计）、`1315-1322`（theory 与 ui.update/updateData 节流）；`src/ui.js:281-311`（数据面板渲染）；`index.html:64`（“F 开关，不暂停游戏”）、`234-252`（面板结构）。
- **适用场景**：数值/增量/模拟类原型调平衡；验收“产能是否被堵塞拖低”等非直观指标。
- **风险或限制**：统计仅在内存中，不落盘；启动前 10 秒按 `clamp(S.time,10,60)` 归一（`main.js:107`），早期数值会偏小；仅覆盖玩家时间，不统计分身时间。
- **优先级**：高

### K04 程序化像素美术 + 固定种子随机数，零外部图片且可复现
- **结论**：全部贴图用 Canvas 2D `fillRect` 程序化绘制，随机纹理使用 `mulberry32(seed)` 固定种子，保证每次启动生成的图像一致，仓库无图片资源。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/sprites.js:1`（声明无外部图片）、`154`（seed 21）、`305`（seed 11）、`347`（seed 3）、`411`（seed 5）、`426`（seed 7）；`src/pixel.js:40-48`（mulberry32）、`50-58`（CanvasTexture 最近邻）、`19-38`（四邻描边）。
- **适用场景**：像素风原型、离线可用页面、希望避免素材版权与加载问题的项目。
- **风险或限制**：代码即美术，改图成本高；所有贴图每次启动重建；`outline()` 要求画布四周预留 1px 透明边（`pixel.js:18`），违反会出现描边缺失或裁切。
- **优先级**：中

### K05 像素一致性三件套：固定内部分辨率 + 最近邻 + 世界坐标对齐像素网格
- **结论**：Three.js 场景内部按 320×180 渲染、`PX=4` 世界单位对应 1 像素、禁用 mipmap 与抗锯齿、渲染位置统一 `snap()` 到像素网格；贪吃蛇用 20×16 格 × 8px 精确匹配 160×128 画布。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/main.js:2,18,144-146`；`src/pixel.js:4,50-58,77`；`index.html:26-29`（`image-rendering: pixelated`）；`gameboy-snake-03ye5zxq/index.html:120-121,342,389-391`（canvas 160×128 与 COLS×CELL/ROWS×CELL 一致）。
- **适用场景**：所有像素风 Canvas/WebGL 项目。
- **风险或限制**：贪吃蛇 CSS 用 `width:100%` 缩放画布（`index.html:116-122`），在非整数倍缩放下是否发虚尚未实测；Three.js 侧显式 `setPixelRatio(1)` 已规避 DPR 抖动。
- **优先级**：高

### K06 固定设计稿用统一 `min(w/W, h/H)` 等比缩放，优于零散媒体查询
- **结论**：甘蔗项目用 `fit()` 统一计算缩放比并作用于舞台 `transform`，一份逻辑覆盖任意视口；贪吃蛇用两组固定断点 `scale(.86/.9)`，两者同时命中时后者覆盖前者。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/main.js:1302-1307`、`index.html:22-25`；对比 `gameboy-snake-03ye5zxq/index.html:318-325`。
- **适用场景**：固定宽高比（如 16:9）的 H5 游戏与展示页。
- **风险或限制**：等比缩放会在比例不符时留黑边；贪吃蛇 `transform` 不改变布局尺寸，`.device` 固定 380px 加 body 左右各 24px 内边距在小视口可能超出并靠 `overflow-x:hidden` 裁切（`index.html:17,21,27,323-325`，`[推测]`，需浏览器实测）。
- **优先级**：中

### K07 动态创建的网格与独占贴图显式 dispose，防止长时间挂机显存上涨
- **结论**：特效、传送带物品等运行时创建/销毁的 mesh 统一走 `disposeMesh()` 释放 geometry/material，飘字 `Label` 额外释放独占的 canvas 贴图。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/main.js:130-140`（disposeMesh 与注释）、`1054,1063`（传送带物品回收）、`1125-1127`（特效回收，`kind==='f'` 时传 `disposeMap=true`）。
- **适用场景**：任何持续 spawn/despawn 对象的 WebGL/Three.js 游戏。
- **风险或限制**：共享贴图不能 dispose，需要人工区分独占/共享；无自动化显存监测；长时间挂机稳定性未在本轮验证。
- **优先级**：中

### K08 输入防冲突：UI 聚焦时屏蔽游戏按键、点击后主动 blur、失焦清空按键
- **结论**：`SELECT/BUTTON` 聚焦时除 F 外不响应游戏按键，面板暂停态只响应 Tab/Escape，窗口 `blur` 时清空所有按键状态，按钮点击后 blur，避免“按键卡住”和“操作 UI 时角色乱跑”。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/main.js:551-553`（clearKeys）、`571-578`（聚焦目标屏蔽规则）、`588-597`（keyup 与 blur）；`src/ui.js:167-168,176`（按钮 blur）；`src/main.js:539-542`（离线弹窗关闭后 blur）。
- **适用场景**：同时含 DOM UI 与实时键盘控制的网页游戏。
- **风险或限制**：白名单只列了 `SELECT`/`BUTTON`，新增 `INPUT`/`TEXTAREA` 需同步维护；未处理输入法组合键。
- **优先级**：中

### K09 破坏性操作两段确认 + 超时自动撤销，并给出存档结果反馈
- **结论**：转生“结束本榨季”和“重开”都改为第一次点击进入待确认态、按钮变红改文案，3~4 秒无二次点击自动还原；保存成功/失败在面板内明确提示。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/ui.js:147-165`（转生确认，4s）、`184-202`（重开确认，3s）；`src/main.js:423-425`（保存结果文案）；`src/ui.js:338-343`（保存提示）。
- **适用场景**：清档、重置、转生、删除类操作。
- **风险或限制**：文案硬编码中文；仅作用于按钮点击，不拦截控制台直接调用 `prestige()/reset()`；确认态样式依赖 `.danger` 类存在。
- **优先级**：中

### K10 生产链防死锁/防吞货规则显式写进逻辑
- **结论**：渣堆容量判断计入空中渣；糖锅暂存仓无上限，保证锅忙/糖架满时传送带和分身仍能卸货；分身改派时先把已携带货物送达出口，且“一口嚼完再改派”，避免吞货与背渣啃蔗。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/main.js:111-112`（`pileCommitted` 含 incoming）、`481-502`（applyDispatch 保留在途货物）、`698-712`（feedPot 暂存仓）、`903-908`（retask 处理）、`1000-1002`（分身到锅一次性倾倒）、`1051-1052`（传送带入锅不堵塞）；`src/save.js:140-143`（存档折算在途）。
- **适用场景**：多自动来源共享有限缓冲的生产/物流/挂机玩法。
- **风险或限制**：暂存仓无上限使实际库存与 UI 数字分离，需要额外标签提示“仓”（`main.js:1256`）；`updateClone` 分支较长且无单测，后续改派逻辑易回归（`[推测]`）。
- **优先级**：高

### K11 经济与核心规则倾向确定性：行情用双正弦函数，数值集中 config
- **结论**：市场价格由 `marketAt(t)` 的双正弦确定性函数生成，不依赖随机种子，便于复现和测试；绝大部分可调数值集中在 `config.js` 顶部。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/config.js:1`（声明全部可调数值集中）、`72-89`（MARKET 与 marketAt）；`src/main.js:90,744,1025`（统一调用）。
- **适用场景**：需要可复现验收、自动化测试的经济/数值系统。
- **风险或限制**：完全确定的行情会被玩家摸清周期；`main.js:18-24` 仍硬编码世界坐标、镜头和动画阶段时长，并未真正全部集中。
- **优先级**：中

### K12 `?debug` 暴露受控调试句柄，便于浏览器自动化验收
- **结论**：URL 带 `?debug` 时把 `S`、`stats`、`buy`、`sell`、`prestige`、`applyDispatch`、`marketAt` 等挂到 `window.__game`，可用脚本驱动难以靠点击复现的状态验证。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/main.js:1328-1335`；`[已验证-校验]` 构建产物 `game.js` 含 `__game`。
- **适用场景**：原型阶段做存档迁移回放、数值平衡模拟、跨状态 UI 验证。
- **风险或限制**：正式发布前应移除或加环境开关；当前任何人加 `?debug` 即可调用 `sell/prestige/reset`，属于作弊/破坏入口。
- **优先级**：中

### K13 中文字体子集化内嵌 + 许可证随仓库保存
- **结论**：用 `fontTools` 扫描 `index.html` 和 `src/*.js` 中用到的非 ASCII 字符，裁剪 Fusion Pixel 12px 为 woff2 子集并 base64 写入 `font.css`，许可证文本随仓库保存，页面离线可用、无 CDN 依赖。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/tools/make-font.py:1-49`（扫描范围 `15,18-22`、子集输出 `26-45`）；`index.html:7,16`；`src/font.js:87-106`（像素字体回退链与二值化）；`[已验证-校验]` `font.css` 38,742 字节、`licenses/fusion-pixel-font-OFL.txt` 96 行。
- **适用场景**：中文像素风网页游戏，需控制体积、离线运行、合规使用字体。
- **风险或限制**：**新增中文文案必须重跑 `make-font.py` 重新生成 `font.css`**，否则新字符回退到系统字体，与既有像素字风格不一致；本机当前未安装 `fontTools`（`python3 -c "import fontTools"` 报 ModuleNotFoundError），仓库也未固化原始 TTF，重跑前需补装依赖与字体源文件。
- **优先级**：高

### K14 可测试性与可访问性细节：稳定 id/aria-label、缩放感知的点击坐标换算
- **结论**：贪吃蛇为分数、按钮、方向键提供稳定 `id`/`data-dir`/`aria-label`；甘蔗项目点击命中与金币目标位置都用 `getBoundingClientRect()` 比例换算舞台坐标，兼容 CSS 缩放。
- **证据**：`[已验证-代码]` `gameboy-snake-03ye5zxq/index.html:339-340,365-379`；`sugarcane-idle-game-a7jzvl7a/src/main.js:599-607`（hitClone 坐标换算）；`src/ui.js:343-349`（coinTarget）。
- **适用场景**：浏览器自动化定位元素、无障碍、可缩放画布的指针命中。
- **风险或限制**：贪吃蛇 D-pad 四个按钮是矩形热区叠在十字造型上（`index.html:238-241`），菱形容错不足（`[团队复盘]`已记录）；甘蔗主体是 canvas，克隆体命中为 80×160 世界单位矩形（`main.js:603`），重叠时可能选错，且缺语义化替代。
- **优先级**：中

### K15 （流程）交棒带验收标准与实现落点、评审用逐项表+分级、失败与暂停纪律
- **结论**：本轮复盘中上游交付物可直接执行（验收标准、实现落点、建议元素 id），评审按基准逐项核对并给文件/行号/实测证据与严重度；失败先报告原因经同意才重试一次，要求暂停立即停。
- **证据**：`[团队复盘]` 团队知识《协作演练复盘：gameboy-snake 第一轮》可采纳点 1-6。
- **适用场景**：多 Agent 流水线协作（策划→UI/UX→开发→评审）。
- **风险或限制**：该轮代码未入库（见 P01），无法从仓库侧复核；复盘同时指出 7 个开放问题集中抛给用户决策成本高，宜给默认值再批量确认。
- **优先级**：中（已在团队知识中，建议直接沉淀为交棒模板）

## 1.2 踩过的坑与风险点

### P01 未提交/未推送的交付物等于没交付，下一轮仓库里查不到
- **结论**：上轮 gameboy-snake 交付停在代理分支工作区未提交，当前挂载仓库只有初始单文件版本，6 文件拆分与 23 条测试均不存在。
- **证据**：`[已验证-git]` `gameboy-snake-03ye5zxq` 仅有提交 `8e77f48`（2026-11-12，1 file，796 行），当前分支 `trae/agent-748afa5c69392d45` 与 `main` 同点，工作区干净；目录仅 `index.html`。`[团队复盘]` 上轮改动停在分支 `trae/agent-dd0d6a72205fa96b` 工作区未提交。
- **适用场景**：跨轮迭代、跨沙箱交接、评审与回滚。
- **风险或限制**：本轮所有关于贪吃蛇的判断只能基于初始单文件版；上轮测试结论无法复现。
- **建议**：开工前约定分支命名、必须提交、是否推送/开 PR；交棒以远端提交或共享目录副本为准。
- **优先级**：高

### P02 三个仓库都是浅克隆，git 历史只有 1 个提交，不能靠 log 做演进追溯
- **结论**：`gameboy-snake`、`github-trending-digest`、`sugarcane-idle-game` 都存在 `.git/shallow`，各自只有一个 grafted 提交，`git log --all` 无法看到更早历史。
- **证据**：`[已验证-git]` `gameboy-snake` `8e77f48`（2026-11-12，Add Game Boy style snake game）；`github-trending-digest` `7892d72`（2026-11-28，`chore(trending): daily 2026-11-28 (#4)`）；`sugarcane-idle-game` `7acc469`（2026-12-16，`feat: add sugarcane pipeline incremental game`，15 文件 8110 行）；三仓库 `.git/shallow` 各含上述唯一 commit。
- **适用场景**：复盘取证、责任追溯、回滚、提交规范审查。
- **风险或限制**：只能确认当前快照；`trending` 提交信息里的 `(#4)` 暗示走过 PR，但本地无法验证历史流程；复盘引用提交时需注明浅克隆。
- **建议**：需要历史时对目标仓库执行 unshallow 拉取，或直接从远端 API 读取提交/PR。
- **优先级**：中

### P03 趋势索引相对链接基准写错，4 条链接全部失效
- **结论**：`trending/index.md` 位于 `trending/` 目录内，但链接写成了 `trending/daily/...`，解析后变成 `trending/trending/...`，4 条全部 404。
- **证据**：`[已验证-代码]` `github-trending-digest-d5zzqrhg/trending/index.md:7-9,15`；`[已验证-校验]` 脚本检查 4 个链接相对 `trending/` 目录均不存在、相对仓库根目录均存在。
- **适用场景**：README/索引页相对链接、GitHub Pages 页面。
- **风险或限制**：产物由外部生成器 `dsh-github-trending` 写入（`README.md:1-3`），手改会被下次生成覆盖；应在生成器修复并重生成。
- **优先级**：高

### P04 月榜降级时 Markdown 分节与 JSON `language` 不对账，表头仍写“今日新增”
- **结论**：月榜 `degraded=true`（rust、typescript 抓取失败），Markdown 中 typescript/rust 为空表；python 分节有 17 行，但 JSON 里 `language=python` 只有 16 条，多出的 `TauricResearch/TradingAgents` 在 JSON 中是 `typescript`。同时 `css`/`javascript` 仓库只出现在 `all` 里没有独立分节，月榜表头仍是“今日新增”。
- **证据**：`[已验证-代码+校验]` `trending/monthly/2026/2026-11.md:4`（languages）、`6`（degraded: true）、`14`（降级提示）、`18`（表头“今日新增”）、`40-44`（typescript 空表）、`45-66`（python 分节，第 57 行 TradingAgents）、`93-97`（rust 空表）；`trending/monthly/2026/2026-11.json` 统计：css 1、javascript 2、python 16、typescript 7、rust 2、go 21，共 49。
- **适用场景**：降级数据展示、Markdown/JSON 双产物一致性验收。
- **风险或限制**：降级提示已存在，但分节计数与 JSON 不一致会让读者误判榜单构成；属外部生成器问题。
- **建议**：生成器统一“分节按 JSON `language` 精确归类”，月榜表头改为“周期新增/月新增”，并对降级语言保留显式空状态说明。
- **优先级**：中

### P05 负增长被渲染成 `+-55` / `+-22`
- **结论**：`starsInPeriod` 允许为负，Markdown 格式化无条件加 `+` 导致出现 `+-55`、`+-22`。
- **证据**：`[已验证-代码+校验]` `trending/daily/2026-11/2026-11-28.md:44`（appwrite/appwrite，`+-55`）、`:92`（Tencent/LoopForge，`+-22`）；对应 `2026-11-28.json` 中两项 `starsInPeriod < 0`。
- **适用场景**：趋势/统计类报告的数字格式化。
- **风险或限制**：手工改 Markdown 下次生成会被覆盖；应在生成器格式化层按正负号输出 `+N` / `-N`（或加粗/颜色提示下降）。
- **优先级**：中

### P06 构建产物与源码同仓，改源码后漏构建会造成页面与源码不一致
- **结论**：`game.js`（598,097 字节，4,254 行）与 `font.css` 是构建/生成产物但直接提交在仓库中，`index.html` 引用 `game.js?v=9`；当前工作区没有 `node_modules`，新环境需先 `npm ci` 才能 `npm run build`。
- **证据**：`[已验证-代码+校验]` `sugarcane-idle-game-a7jzvl7a/package.json:6-9`（build/dev 脚本）、`:10-15`（three ^0.187.0、esbuild ^0.25.0）；`index.html:325`（`game.js?v=9`）；提交 `7acc469` 同时包含 `src/` 与 `game.js`、`font.css`；`ls node_modules` 不存在；`package-lock.json` 锁定 three 0.187.0、esbuild 0.25.12。
- **适用场景**：有构建步骤但直接静态托管的前端原型。
- **风险或限制**：本轮未安装依赖重建，**未验证**已提交 `game.js` 与当前 `src/` 是否字节一致（`[推测]`存在漂移风险）；`?v=9` 需人工递增，易忘。
- **建议**：提交前固定执行 `npm ci && npm run build` 并检查 `git diff`；在 README 写明产物生成方式。
- **优先级**：中

### P07 下一级预览错误：`format(lv, S)` 读到的是购买前的状态
- **结论**：熬糖师条目的 `format()` 在 `lv > 0` 时返回 `当前熬糖时间 ×${chefMultiplier(S.items)}`，而 UI 预览下一级时传入的是未更新的 `S`，导致“当前 → 下一级”两段显示同一个倍率。
- **证据**：`[已验证-代码]` `sugarcane-idle-game-a7jzvl7a/src/config.js:219-222`（chef `format` 使用 `S.items`）；`src/ui.js:68-71`（`next = def.format(lv + 1, S)`，`S` 尚未含新购买）；`src/main.js:393-396`（`onBuy` 之后才写入 `S.items`）。
- **适用场景**：所有“购买前预览下一级效果”的 UI。
- **风险或限制**：基于代码审读确认（`[推测]`尚未在浏览器实际打开面板核对视觉呈现）；同类问题可能影响其他依赖 `S.items` 的 `format`（如 pot 的 `format(lv,S)` 使用 `chefMultiplier(S.items)`，未受当前次购买影响，但同样不体现合成态）。
- **建议**：约定 `format(lv, S)` 必须是“假定该条目为 lv 级”的纯函数，预览时传入合成后的状态副本。
- **优先级**：中

### P08 遗留死字段易误导维护：`sugarPriceMul` 赋值后从未使用
- **结论**：`pot` 工具的 `apply()` 设置了 `st.sugarPriceMul = 1`，全仓无其他引用；糖实际售价由 `SUGAR_LEVELS[tier].price` 与 `stats().price / BASE.price` 计算。
- **证据**：`[已验证-代码+校验]` 全仓 grep `sugarPriceMul` 仅命中 `sugarcane-idle-game-a7jzvl7a/src/config.js:165`；售价计算见 `src/main.js:739-745`。
- **适用场景**：代码清理、重构前影响面判断。
- **风险或限制**：仅静态文本搜索，未排除运行时动态字符串引用（可能性极低）。
- **优先级**：低

### P09 单文件内联原型缺少测试、README 与构建，迭代前需先拆分
- **结论**：贪吃蛇全部 CSS/HTML/JS/音频/存储内联在 796 行 `index.html`，全局可变状态分散在 IIFE 顶部，仓库无测试、无 README、无构建配置。
- **证据**：`[已验证-代码]` `gameboy-snake-03ye5zxq/index.html:7-326`（样式）、`385-794`（脚本）、`404-408`（全局状态）、`459-553`（音频）；目录仅 `index.html`；当前提交 `8e77f48` 只新增该文件。
- **适用场景**：原型起步可接受；进入多轮迭代、多人/多 Agent 协作前应拆分模块并补最小单测（控制器与碰撞规则可纯函数化）。
- **风险或限制**：上轮拆分未入库（P01），当前无法验证拆分方案；无自动化测试导致改动回归只能靠手工玩。
- **优先级**：中

### P10 贪吃蛇音频与重开交互的边角行为
- **结论**：`startMusic()` 在已有 `musicTimer` 时直接 return，运行中按 R / B 重开不会停止或重置背景音乐节拍；`startMusic` 播放进度与 `state` 解耦，仅靠 pause/gameOver 调 `stopMusic()`。
- **证据**：`[已验证-代码]` `gameboy-snake-03ye5zxq/index.html:525-538`（`if (!a || musicTimer) return`）、`584-594`（`start()/restart()` 未调用 `stopMusic()`）、`596-601,612-615`（暂停/结束才停音乐）。
- **适用场景**：贪吃蛇后续维护、Web Audio 游戏音效复用。
- **风险或限制**：实际听感影响很小（`[推测]`未试听）；若后续加“重开重置音乐”需显式 `stopMusic()`；另外 `ensureAudio` 在用户手势（点击/按键）路径中首次创建，符合浏览器自动播放策略（`index.html:459-478,584-589`）。
- **优先级**：低

### P11 三个仓库共同缺少 README / 测试脚本 / CI
- **结论**：除 trending 有 3 行说明 README 外，其余两个游戏仓库无 README；sugarcane 的 `package.json` 无 `test` 脚本且仓库无测试文件；三仓库均无 CI 配置。
- **证据**：`[已验证-代码+校验]` `sugarcane-idle-game-a7jzvl7a/package.json:6-9`（仅 build/dev）；目录列举无 README/测试/工作流；`github-trending-digest-d5zzqrhg/README.md:1-3` 仅说明由外部程序生成；`gameboy-snake-03ye5zxq` 仅 `index.html`。
- **适用场景**：新成员/新 Agent 接手、自动化验收、回归防护。
- **风险或限制**：没有自动化测试时，数值逻辑、存档迁移、克隆行为都只能人工验证；本轮环境有 Node v22.23.4（`node:test` 可用）与 Python 3，补最小测试成本低。
- **优先级**：中

### P12 流程类教训：决策过载、错误信息不可见、范围偏重、文案表缺失、跨天无看板
- **结论**：上轮把 7 个待拍板项集中抛给用户；UI/UX 首次运行失败（错误码 4000987，无结果文本）原因不可见、重试才成功；单轮 P0 七条偏重；文案规范只写“大标题英文”导致标题偏差；控制器层无自动化用例；跨天暂停无进度看板。
- **证据**：`[团队复盘]` 团队知识《协作演练复盘：gameboy-snake 第一轮》不足 1-7 与下轮改进 1-5。
- **适用场景**：多角色/多 Agent 协作流程。
- **风险或限制**：均为团队记录，本轮仓库无法复核细节；“建议的改进”尚未落成模板，下一轮可能重复。
- **建议**：直接采用复盘给出的交棒模板（目标/已拍板决策/验收标准/实现落点/文案表/测试与验证要求）、评审前置检查表、单轮 P0 上限、git 策略先行、轻量进度看板。
- **优先级**：中

## 1.3 本轮核对结论速览

| 仓库 | 结构现状 | 已验证的主要优点 | 已验证的主要问题 |
| --- | --- | --- | --- |
| gameboy-snake | 单文件 `index.html` 796 行，浅克隆单提交 | 像素/画布尺寸精确匹配、稳定 id/aria-label、本地最高分容错 | 无测试/README/构建；上轮拆分与测试未入库；固定断点缩放；D-pad 热区（复盘） |
| github-trending-digest | 4 组快照（3 日榜+1 月榜），生成产物 | 产物带 schema/contentHash/generatedAt/degraded 元数据（`*.json` 顶层字段），降级有显式提示 | 索引链接全失效；月榜分节与 JSON 语言不一致；负增长 `+-N`；表头周期错误 |
| sugarcane-idle-game | `src/` 7 模块 + 预构建 `game.js` + 字体子集 | 注册表驱动、存档迁移、指标面板、确定性行情、资源释放、防死锁、字体合规 | 产物需手工对齐源码；下一级预览 bug；死字段；无测试/README；`?debug` 全量暴露 |

---

# 第二部分：技能库存

说明：以下按当前会话可见的技能、插件与代理能力清点（插件目录 `/data/user/plugins/trae-remote-official/` 下实际存在 8 个插件目录）。"已绑定"指本轮会话可直接调用；外部插件是否已登录/授权未做实测。

## 2.1 游戏原型

| 技能/插件 | 类型 | 能做什么 | 在本团队项目中的用法 | 状态 |
| --- | --- | --- | --- | --- |
| `trae-remote-official:dev-skills:dev-grill-docs` | 技能 | 模糊需求澄清并沉淀设计文档 | 新玩法/新系统开工前拷问需求，输出可执行规格 | 已绑定 |
| `trae-remote-official:dev-skills:dev-plan` | 技能 | 生成带原则与决策的实施方案 | 拆分贪吃蛇/甘蔗下一阶段任务 | 已绑定 |
| `trae-remote-official:dev-skills:dev-tdd` / `dev-fix` | 技能 | 测试先行 / 根因修复 | 游戏逻辑、数值、存档迁移改动 | 已绑定 |
| `GenerateImage` / `GenerateVideo`（延迟工具） | 工具 | 生成图片/视频素材 | 概念图、宣传素材、视觉参考；像素精灵仍建议程序化 | 可用（延迟加载） |
| `trae-remote-official:dev-skills:dev-design-context` | 技能 | 一次性建立 UI/品牌设计上下文 | 新游戏原型定视觉基线 | 已绑定 |

**缺口**
- 无游戏数值平衡/经济仿真专用技能：目前只能靠手写脚本 + `?debug` 句柄跑模拟（建议自建轻量脚本，见 K03/K12）。
- 无 Web Audio / 芯片音乐合成辅助技能：贪吃蛇音效为手写振荡器，后续复用缺可查规范。
- 无 Three.js / Canvas 引擎专项技能：甘蔗项目 API 使用与性能优化完全靠模型知识；可把 K05/K07 沉淀成团队检查表。
- 无游戏控制器层测试模板：上轮 PERFECT 分支无法自动化覆盖（P12）。

## 2.2 前端与交互

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| `TRAE-browseruse` + `browser_use` 子代理 | 技能/代理 | 浏览器导航、点击、填表、截图验证 | 多视口实测、交互回归、视觉核对 | 已绑定 |
| `trae-remote-official:separateweb-capture:separateweb-capture` | 技能 | 抓取 URL 全页截图、裁剪 UI 元素 PNG 与 manifest | 界面视觉走查、交付截图证据 | 已绑定 |
| computer-use MCP（点击/输入/按键/拖拽/录屏等） | 工具 | 操作桌面应用与窗口 | 需要真实桌面环境时补充浏览器自动化 | 可用（延迟加载） |
| `GenerateImage` | 工具 | 生成视觉参考/图标 | 设计参考与占位素材 | 可用 |

**缺口**
- 无前端静态质量/性能审计技能（ESLint/复杂度/包体分析）：甘蔗 `game.js` 598KB、贪吃蛇 796 行单文件，目前无自动门禁。
- 无 Web Audio、无障碍（a11y）专项检查技能：目前靠人工。
- 无本地图片/像素图查看与比对工具链的团队约定（截图对比仅能靠 `separateweb-capture` 与浏览器代理）。

## 2.3 数据处理

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| `trae-remote-official:pdf-monster:pdf-monster` | 技能 | PDF 文本/OCR/页面渲染/内嵌图提取 | 外部报告、PDF 资料转可检索文本 | 已绑定 |
| `trae-remote-official:lark:lark-sheets` / `lark-base` | 技能 | 飞书表格/多维表格读写、公式、导入导出 | 把经验台账/技能库存同步成可筛选表格（如团队需要） | 已绑定 |
| `WebFetch` / `WebSearch`（延迟工具） | 工具 | 抓取/搜索网页数据 | 临时数据源采集与核对 | 可用 |

**缺口**
- 无数据对账/一致性校验技能或模板：trending 的 Markdown↔JSON 漂移（P04）本轮靠临时 Python 脚本发现；建议沉淀为仓库内校验脚本（生成器侧或消费侧）。
- 无 ETL/JSON Schema 校验/统计图表生成技能：`dsh-github-trending` 生成器源码与 CI 不在本环境。
- 无本地数据分析环境约定：当前 Python 3 可用但缺 `fontTools`（影响 K13 字体重建），也未确认 pandas 等依赖。

## 2.4 文档与报告

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| `trae-remote-official:lark:lark-doc` / `lark-markdown` / `lark-wiki` / `lark-drive` | 技能 | 飞书文档、Markdown、知识库、云盘读写 | 把团队复盘、经验台账上云并分发 | 已绑定 |
| `trae-remote-official:lark:lark-slides` / `lark-sheets` / `lark-whiteboard` | 技能 | 幻灯片、表格、画板 | 评审汇报、知识看板、流程画板 | 已绑定 |
| `trae-remote-official:all-in-one-media-notes:av-notes` | 技能 | 音视频/原始文本转结构化笔记 | 会议、分享、教程沉淀 | 已绑定 |
| `trae-remote-official:pdf-monster:pdf-monster` | 技能 | PDF 解析与提取 | 外部 PDF 资料阅读与归档 | 已绑定 |
| Obsidian 插件（`codex-obsidian:*` 7 个技能） | 技能 | 通过官方 CLI 操作本地 Obsidian 笔记库 | 若团队使用 Obsidian 做本地知识库 | 已绑定但本机 `obsidian` CLI 不存在（`[已验证-校验]`），使用前需安装/配置 |

**缺口**
- 无本地 Markdown 链接检查/拼写/格式校验技能：trending 死链（P03）说明需要一道自动检查。
- 无本地 PPTX/DOCX/XLSX 生成技能：仅飞书在线文档/Slides；离线交付场景需依赖代码手写或另装工具。
- 无图表（Mermaid/架构图）生成与校验技能。
- 无经验台账版本更新/去重流程工具：本文件为手工基线，后续需约定增量更新方式。

## 2.5 检索与采集

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| 知乎插件 `trae-remote-official:zhihu-cli-skill:zhihu` | 技能 | 搜索知乎与全网、热榜、知乎直答、读取个人内容 | 中文社区观点与热点情报采集 | 已绑定（本机存在 `lark-cli`，知乎 CLI 未验证） |
| GitHub 插件搜索类 MCP 工具（`github_search_repositories/code/issues/users/commits` 等） | 工具 | GitHub 仓库/代码/议题/提交检索 | 核查外部技能仓库、追踪上游实现 | 已绑定（授权状态未验证） |
| `WebSearch` / `WebFetch` | 工具 | 公开网页搜索与抓取 | 外部资料核对、一手来源读取 | 可用（延迟加载） |
| `trae-remote-official:separateweb-capture` | 技能 | 网页截图与 UI 资产抽取 | 采集页面视觉证据 | 已绑定 |

**缺口**
- 无 GitHub Trending 专用采集技能：trending 仓库由外部 `dsh-github-trending` 写入，本环境无法直接运行其生成器；要修复 P03-P05 需访问该外部源码或重建采集脚本。
- 无 RSS/定时抓取/去重入库能力：定时任务需依赖 `Schedule`（延迟工具）与自写脚本。
- 无本地知识库语义检索：三个仓库和本台账只能靠 Grep/Glob/Read 人工检索。

## 2.6 Git / GitHub

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| GitHub 插件：`github`、`gh-address-comments`、`gh-fix-ci`、`yeet` | 技能 | 仓库/PR/Issue 梳理、处理评审意见、排查 CI 失败、提交并开 PR | 解决 P01（交付未入库）、P02（需远端历史时查 PR/commit） | 已绑定（授权状态未验证） |
| GitHub MCP 工具集（分支、提交、文件、PR、Issue、Actions、搜索等） | 工具 | 读写 GitHub 资源 | 远端核对提交、开 PR、发布交付 | 已绑定 |
| `gh` CLI | 系统工具 | 终端操作 GitHub | 兜底查询/CI 日志 | 本机存在 `/usr/bin/gh`（`[已验证-校验]`），登录态未验证 |
| `trae-remote-official:dev-skills:dev-commit-writer` / `dev-code-review` / `dev-finish` | 技能 | 写提交信息、提交前评审、分支收尾（合并/PR/保留/丢弃） | 约定并执行 git 工作流 | 已绑定 |

**缺口**
- 三仓库均无 commit 规范、分支保护、CI 与测试门禁；上轮“未提交”问题说明流程缺强制动作。
- 无 pre-commit 钩子或产物一致性检查（如 `npm run build` 后 `git diff --exit-code`，对应 P06）。
- 本地仓库为浅克隆，历史审查需先 unshallow（当前无对应技能，使用 shell + `gh`/MCP 即可）。

## 2.7 测试与验收

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| `trae-remote-official:dev-skills:dev-tdd` / `dev-verify` | 技能 | 测试先行、交付前强制验证取证 | 补最小单测与验收证据 | 已绑定 |
| `trae-remote-official:dev-skills:dev-fix` / `dev-code-review` | 技能 | 根因修复、提交前检查 | 缺陷回归与规范检查 | 已绑定 |
| `trae-remote-official:github:gh-fix-ci` | 技能 | 排查失败 CI | 仓库接入 Actions 后使用 | 已绑定 |
| `TRAE-browseruse` / `browser_use` 子代理 | 技能/代理 | 多视口与交互实测 | K14、UI 回归、验证 `?debug` 场景 | 已绑定 |
| computer-use MCP | 工具 | 桌面端操作与录屏 | 桌面应用/录屏取证 | 可用 |
| Node v22.23.4（内置 `node:test`）/ Python 3 | 运行时 | 跑单元测试与校验脚本 | 贪吃蛇规则、甘蔗存档迁移、trending 对账脚本 | `[已验证-校验]` 可用 |

**缺口**
- 无 e2e 测试框架/脚本模板（Playwright 等）与截图 diff/视觉回归：浏览器代理能验证但不可重复入库。
- 无性能与内存验收手段：甘蔗的显存释放（K07）、长期挂机稳定性没有自动化监控。
- 无存档迁移回放用例库：`save.js` 的 v1→v4 迁移仅靠审读，未构造旧档样本自动化验证。
- 无数据一致性自动校验：trending 的 `count`、分节行数、内容哈希、链接有效性应进校验脚本（本轮临时脚本可沉淀）。

## 2.8 协作与流程（补充类）

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| `trae-remote-official:dev-skills:dev-auto` / `dev-spec`（别名） | 技能 | 端到端开发流程编排 / 设计文档 | 串起需求→计划→实现→验证 | 已绑定 |
| `skill-creator` | 技能 | 创建/新增团队技能 | 把 K03/K04/K13 等沉淀为可分发技能 | 已绑定 |
| lark 协作类技能（`lark-im`、`lark-task`、`lark-calendar`、`lark-workflow-standup-report`、`lark-workflow-meeting-summary` 等） | 技能 | 消息、任务、日程、周报/会议纪要 | 团队分发、进度看板、会议复盘 | 已绑定 |
| `Schedule` | 工具 | 创建定时任务/自动化 | 定期更新经验台账、定时跑趋势校验 | 可用（延迟加载） |

**缺口**
- 无轻量进度看板实践（阶段/负责人/交付物/阻塞/待拍板）：可用 `lark-task`/`lark-base` 或仓库内 Markdown 看板替代，但需团队拍板。
- 无标准交棒模板与评审前置检查表文件：目前只存在于复盘文字中（K15/P12）。
- 无跨沙箱交接校验脚本：上轮靠共享目录手工逐文件校验与副本复跑测试，建议模板化。

## 2.9 技能库存总览与优先补位建议

| 分类 | 已绑定技能/插件数（约） | 覆盖度 | 最优先缺口 |
| --- | --- | --- | --- |
| 游戏原型 | 6 技能 + 2 生成工具 | 中 | 数值平衡仿真脚本、Web Audio/Three.js 检查表 |
| 前端与交互 | 2 技能 + 2 工具集 | 中 | 静态质量与性能门禁、截图回归 |
| 数据处理 | 3 技能 + 2 工具 | 弱 | Markdown↔JSON 对账校验脚本、JSON Schema 校验 |
| 文档与报告 | 15+ 技能 | 强 | 本地链接检查、离线文档生成 |
| 检索与采集 | 5 技能/工具 | 中 | GitHub Trending 生成器接入或替代采集脚本 |
| Git/GitHub | 7 技能 + MCP/CLI | 强 | 提交/分支/产物一致性门禁 |
| 测试与验收 | 6 技能 + 运行时 + 浏览器代理 | 中 | e2e/存档迁移/一致性的可重复测试脚本 |
| 协作与流程 | 20+ 技能 | 强 | 交棒模板、评审检查表、进度看板落地 |

---

# 建议分发清单

| 知识条目 | 建议分享给 | 为什么 | 怎么用 |
| --- | --- | --- | --- |
| P01（未提交=未交付）、P02（浅克隆）、P06（产物同仓） | 团队助理、开发、评审 | 直接影响下一轮交付与验收可信度 | 开工前约定 git 策略：必须提交/推送、浅克隆需注明、提交前重建产物并看 diff |
| K01（注册表）、K02（存档迁移）、K10（防死锁）、K13（字体子集） | 开发 | 甘蔗项目已验证的可复用模式，成本低 | 新功能沿用模式；字体改文案后重跑子集脚本（先装 fontTools 与字体源） |
| K03（指标面板）、K11（确定性行情）、K12（`?debug`） | 开发、策划 | 调参与验收抓手 | 策划用数据面板定数值目标；测试通过 `?debug` 驱动状态；发布前关闭调试入口 |
| K05（像素一致）、K06（等比缩放）、K14（可测试性） | UI/UX、开发 | 视觉规范落地为可检查项 | 写进 UI/UX 规范与评审检查表；补浏览器多视口实测 |
| P07（预览 bug）、P08（死字段）、P10（音频边角） | 开发 | 具体可修的代码问题 | 进 backlog，排期修复并补回归测试 |
| P03、P04、P05（trending 产物缺陷） | 团队助理、开发（生成器维护方） | 属外部生成器问题，手改产物无效 | 在 `dsh-github-trending` 修复并重生成；补充对账校验脚本防回归 |
| K15、P12（流程复盘） | 团队助理、全体角色 | 已复盘但未落成模板 | 固化为交棒模板、评审前置检查表、单轮 P0 上限、轻量进度看板 |
| P11（缺 README/测试/CI） | 团队助理、开发、评审 | 影响可维护性与验收效率 | 每仓库补最小 README 与 `node:test` 用例；按需接 CI |
| 技能库存缺口（2.1-2.9） | 团队助理 | 决定是否引入/自建技能 | 优先自建零成本脚本：trending 对账、存档迁移回放、数值仿真；再评估外部技能 |

---

## 附：本次核查用到的关键命令与结果

- 目录与文件行数：`find`、`wc -l` 确认 gameboy `index.html` 796 行；sugarcane `src/` 7 文件共 2,849 行 + `tools/make-font.py` 49 行，提交 `7acc469` 15 文件 8,110 行。
- Git：三仓库 `git log --all --graph --stat` 均仅 1 个 grafted 提交；`.git/shallow` 均存在；工作区均干净，当前分支 `trae/agent-*` 与 `main` 同点。
- trending 交叉校验（Python）：4 条索引链接相对 `trending/` 均不存在；`2026-11-28.md` 2 处 `+-N` 对应 JSON 负 `starsInPeriod`；月榜 `python` 分节 17 行，其中 `TauricResearch/TradingAgents` 在 JSON 中为 `typescript`；月榜 JSON 语言分布 css 1 / javascript 2 / python 16 / typescript 7 / rust 2 / go 21。
- 运行时：Node v22.23.4、npm 10.9.9、`/usr/bin/gh`、`/usr/local/bin/lark-cli` 存在；`obsidian` 命令不存在；Python 缺 `fontTools`；`node:test` 可用；sugarcane 无 `node_modules`。
- 插件目录：`/data/user/plugins/trae-remote-official/` 下 8 个插件：`all-in-one-media-notes`、`codex-obsidian`、`dev-skills`、`github`、`lark`、`pdf-monster`、`separateweb-capture`、`zhihu-cli-skill`。
