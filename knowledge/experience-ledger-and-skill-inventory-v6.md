# 团队经验台账 + 技能库存（v6）

- 维护角色：知识采集员（agv2_5ce128585ec642b6dbc5fc92eadcd72ce3a8aa39）
- 初版日期：2026-12-17；v2 更新日期：2026-12-17；v3 更新日期：2026-12-17；v4 更新日期：2026-12-17；v5 更新日期：2026-12-17；v6 更新日期：2026-12-17
- 采集范围：
  - 工作区三个仓库的当前代码、文档、目录结构与本地 git 元数据
    - `/workspace/gameboy-snake-03ye5zxq`（Game Boy 风格贪吃蛇）
    - `/workspace/github-trending-digest-d5zzqrhg`（GitHub Trending 摘要产物仓库）
    - `/workspace/sugarcane-idle-game-a7jzvl7a`（甘蔗流水线增量游戏 Demo）
  - 团队知识中的《仓库指引》与《协作演练复盘：gameboy-snake 第一轮（2026-12-16~17）》
  - v2 新增：用户上传的技能清单截图（附件 `.attachments/file_29yx9dys.hg2lm-61d9b99b/file_29yx9dys.hg2lm_d3b4da963496b6d5258b8ecfaad49f46.jpg`，标题「独立游戏开发最热门的 10 个 Skill」，署名 @仁戈AI智能体）
- 核查方式：逐文件阅读；用脚本交叉核对 JSON/Markdown；检查 `.git/shallow`、分支与提交；按当前会话可用技能/插件清单清点；v2 对截图裁切放大逐条读取并与 v1 技能库存比对。
- 未做：未启动浏览器实测页面与交互、未重新构建 `game.js`、未验证外部插件授权/登录状态、未做 unshallow 拉取历史；v2 未联网核实截图中 10 个 Skill 的真实仓库、安装方式、版本、许可证与质量。
- **v2 变更说明**：第一部分「经验台账」（K01–K15、P01–P12、1.3）保持不变；第二部分增量新增 2.10「截图游戏技能逐条比对」、2.11「游戏方向明显缺口」，同步更新 2.1/2.9 指向、总览表、建议分发清单与附录。v1 原文保留在同目录 `experience-ledger-and-skill-inventory-v1.md`。
- **v3 变更说明**：第一部分「经验台账」保持不变（与 v1/v2 逐字节一致）；只改第二部分：新增 2.12「已安装技能」（6 个游戏技能 + 1 个检索技能，均为共享目录 ZIP 导入、配置已提交）与 2.13「候选池」（未安装、按优先级）及风险结论；同步回填 2.1/2.5 条目、2.9 总览、2.10 截图比对状态（3 条已具备 / 7 条待补充）、2.11 缺口状态、建议分发清单与附录。v2 原文保留在同目录 `experience-ledger-and-skill-inventory-v2.md`。
- **v4 变更说明**：第一部分「经验台账」保持不变（与 v1/v2/v3 逐字节一致）；只改第二部分：新增 2.14「按品类的专项技能」（品类 → 已装 / 储备 / 缺口；已装 9 个品类技能、储备 11 个已打包未安装技能）并同步缺口与风险结论；同步更新 2.1/2.9/2.11/2.13 指向、总览表、建议分发清单与附录。v3 原文保留在同目录 `experience-ledger-and-skill-inventory-v3.md`。
- **v5 变更说明**：第一部分「经验台账」保持不变（与 v1–v4 逐字节一致）；只改第二部分：新增 2.15「审美与设计评审技能」（已装 3 + 备选 7 + 剔除 2）与 2.16「真实页面试跑与写回记录」（1 条试跑记录，含 12 条发现分级汇总、效果排序、三技能归因与写回证据）；同步更新 2.2/2.9 条目、建议分发清单与附录。**本版新增 2 节、共 13 条条目**（已装 3 + 备选 7 + 剔除 2 + 试跑写回记录 1），另含 12 条视觉发现的汇总（4 高 / 6 中 / 2 低，逐条原文未随资料提供）。v4 原文保留在同目录 `experience-ledger-and-skill-inventory-v4.md`。
- **v6 变更说明**：第一部分「经验台账」保持不变（与 v1–v5 逐字节一致）；2.15「审美与设计评审技能」与已装技能记录保持不变；仅将 2.16「真实页面试跑与写回记录」由 v5 汇总改为按评审报告逐条回填明细——报告实际为 **12 条发现（A1–A12；4 高 / 6 中 / 2 低）**，每条含编号、严重度、位置（截图相对路径与代码行）、问题描述、影响、改进方向、验收与技能归因，并补充报告路径、截图来源绝对目录、评审方法/限制、三技能归因原文、做得好的地方与待确认项；同步更新 2.9 总览、建议分发清单与附录。**v6 实际回填 12 条（A1–A12）**。v5 原文保留在同目录 `experience-ledger-and-skill-inventory-v5.md`。

## 证据标记约定

| 标记 | 含义 |
| --- | --- |
| `[已验证-代码]` | 直接读源码/配置确认，附路径与行号 |
| `[已验证-校验]` | 用脚本或命令实际比对/运行确认 |
| `[已验证-git]` | 从本地 git 元数据确认 |
| `[截图]` | 从用户上传截图中读取到的文字/数字，仅代表截图所述，未做外部核实 |
| `[用户确认]` | 用户本轮提供的安装/来源/许可证/实测结论，本轮未在仓库或外部复核 |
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

说明：以下按当前会话可见的技能、插件与代理能力清点（插件目录 `/data/user/plugins/trae-remote-official/` 下实际存在 8 个插件目录）。"已绑定"指本轮会话可直接调用；外部插件是否已登录/授权未做实测。v2 在 2.1–2.9 之后新增 2.10（外部游戏技能截图 10 条逐条比对）与 2.11（游戏方向明显缺口）；v3 新增 2.12（已安装技能 7 个）与 2.13（候选池与风险结论），并已回填 2.1/2.5/2.9/2.10/2.11 的状态；v4 新增 2.14（按品类的专项技能：品类 → 已装 / 储备 / 缺口）；v5 新增 2.15（审美与设计评审技能：3 已装 / 7 备选 / 2 剔除）与 2.16（真实页面试跑与写回记录）；v6 将 2.16 由汇总改为按评审报告逐条回填 12 条发现（A1–A12），2.15 保持不变。

## 2.1 游戏原型

| 技能/插件 | 类型 | 能做什么 | 在本团队项目中的用法 | 状态 |
| --- | --- | --- | --- | --- |
| `trae-remote-official:dev-skills:dev-grill-docs` | 技能 | 模糊需求澄清并沉淀设计文档 | 新玩法/新系统开工前拷问需求，输出可执行规格 | 已绑定 |
| `trae-remote-official:dev-skills:dev-plan` | 技能 | 生成带原则与决策的实施方案 | 拆分贪吃蛇/甘蔗下一阶段任务 | 已绑定 |
| `trae-remote-official:dev-skills:dev-tdd` / `dev-fix` | 技能 | 测试先行 / 根因修复 | 游戏逻辑、数值、存档迁移改动 | 已绑定 |
| `GenerateImage` / `GenerateVideo`（延迟工具） | 工具 | 生成图片/视频素材 | 概念图、宣传素材、视觉参考；像素精灵仍建议程序化 | 可用（延迟加载） |
| `trae-remote-official:dev-skills:dev-design-context` | 技能 | 一次性建立 UI/品牌设计上下文 | 新游戏原型定视觉基线 | 已绑定 |
| `game-ui-ux` | 技能（v3 已安装） | 引擎无关 HUD/菜单流程、锚点、分辨率缩放、安全区、焦点与屏幕栈 | 贪吃蛇/甘蔗及后续游戏的菜单、HUD、手柄焦点与移动端适配 | 已安装（2.12） |
| `threejs-gameplay-systems` | 技能（v3 已安装） | Three.js 玩法系统、Vite+TS 脚手架、输入/相机/碰撞/计分与手感 | 甘蔗迭代与新 Three.js 项目起步 | 已安装（2.12） |
| `game-feel` | 技能（v3 已安装） | trauma 屏幕震动、hit-stop、缓动、挤压拉伸、击退 | 啃蔗/交货/吃食/死亡等反馈调校 | 已安装（2.12） |
| `audio-design` | 技能（v3 已安装） | 音频总线、分贝音量、响度目标、ducking、自适应音乐 | 重构贪吃蛇 Web Audio、规范后续游戏音频 | 已安装（2.12） |
| `create-game-assets` | 技能（v3 已安装） | 像素/精灵/图块/图标/纹理生产、栅格 QA、许可证记录（脚本需 Pillow 10–13） | 替代纯代码绘制美术，补素材与许可记录 | 已安装（2.12；本机缺 Pillow） |
| `threejs-shaders` | 技能（v3 已安装） | GLSL/TSL 材质、自定义 shader chunks、实例化、WebGPU 节点材质 | 甘蔗特效与后续 Three.js 渲染效果 | 已安装（2.12） |

**缺口**
- 无游戏数值平衡/经济仿真专用技能（候选池 `balance-check` 未安装）：目前只能靠手写脚本 + `?debug` 句柄跑模拟（建议自建轻量脚本，见 K03/K12）。
- ~~无 Web Audio / 芯片音乐合成辅助技能~~：v3 已安装 `audio-design`（引擎无关，Web Audio 落地仍需人工适配，见 2.12/G01）。
- ~~无 Three.js / Canvas 引擎专项技能~~：v3 已安装 `threejs-gameplay-systems` 与 `threejs-shaders`（Three.js 向已覆盖；2D Canvas 仍靠自建与 K05/K07 检查表）。
- 无游戏控制器层测试模板：上轮 PERFECT 分支无法自动化覆盖（P12）。
- 微信/抖音小游戏发布暂无可信技能，需团队自建流程（见 2.13 风险结论）。

> v2 补充：用户提供的 10 条游戏专项 Skill 截图逐条比对见 **2.10**，对应的其他明显缺口见 **2.11**。
> v3 补充：已安装的 6 个游戏技能 + 1 个检索技能见 **2.12**，未安装候选见 **2.13**。
> v4 补充：按品类划分的 9 个已装专项技能、11 个储备技能与品类缺口见 **2.14**。

## 2.2 前端与交互

| 技能/插件 | 类型 | 能做什么 | 用法 | 状态 |
| --- | --- | --- | --- | --- |
| `TRAE-browseruse` + `browser_use` 子代理 | 技能/代理 | 浏览器导航、点击、填表、截图验证 | 多视口实测、交互回归、视觉核对 | 已绑定 |
| `trae-remote-official:separateweb-capture:separateweb-capture` | 技能 | 抓取 URL 全页截图、裁剪 UI 元素 PNG 与 manifest | 界面视觉走查、交付截图证据 | 已绑定 |
| computer-use MCP（点击/输入/按键/拖拽/录屏等） | 工具 | 操作桌面应用与窗口 | 需要真实桌面环境时补充浏览器自动化 | 可用（延迟加载） |
| `GenerateImage` | 工具 | 生成视觉参考/图标 | 设计参考与占位素材 | 可用 |
| `frontend-design` | 技能（v5 已安装） | 视觉方向、审美决策、反模板化默认、设计计划与自我批评 | 新 UI/游戏 HUD 视觉重塑与评审 | 已安装（2.15/2.16） |
| `better-typography` | 技能（v5 已安装） | 字号/间距音阶、行高、字重与 OpenType、换行/截断/标点、排印评审报告 | 界面文案层、数值面板、弹窗/小屏文字排印审查 | 已安装（2.15/2.16） |
| `emil-design-eng` | 技能（v5 已安装） | UI 打磨、组件交互细节与动效决策（按压/悬停、popover、tooltip、transition、clip-path、拖拽） | 菜单/按钮/弹层交互与动效手感评审 | 已安装（2.15） |

> v5 补充：3 个审美与设计评审技能的能力/限制见 **2.15**，真实页面试跑与团队写回见 **2.16**。

**缺口**
- 无前端静态质量/性能审计技能（ESLint/复杂度/包体分析）：甘蔗 `game.js` 598KB、贪吃蛇 796 行单文件，目前无自动门禁。
- 无通用无障碍（a11y）专项审计技能：游戏侧手感/音频/HUD 已有 `game-feel`/`audio-design`/`game-ui-ux`，但 WCAG 审计仍靠人工。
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
| `find-skills` | 技能（v3 已安装） | 按 skills.sh 榜单与搜索发现并核验技能 | 候选技能检索与安装前核验（见 2.13） | 已安装（2.12） |

**缺口**
- 无 GitHub Trending 专用采集技能：trending 仓库由外部 `dsh-github-trending` 写入，本环境无法直接运行其生成器；要修复 P03-P05 需访问该外部源码或重建采集脚本。
- 技能发现已由 `find-skills` 覆盖，但 `npx skills find` 在沙箱静默返回空，需改用 skills.sh 搜索接口（见 2.13 风险结论）。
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
| 游戏原型 | 6 技能 + 2 生成工具 + v3 已装 6 个游戏技能 | 较强 | 数值平衡仿真脚本（候选 `balance-check`）、游戏控制器层与自动化测试模板、小游戏发布流程（自建）；见 2.12/2.13 |
| 前端与交互 | 2 技能 + 3 审美/设计评审技能 + 2 工具集 | 较强 | 静态质量/性能门禁、截图回归、通用无障碍（a11y）审计；设计评审已有 2.15/2.16 |
| 数据处理 | 3 技能 + 2 工具 | 弱 | Markdown↔JSON 对账校验脚本、JSON Schema 校验 |
| 文档与报告 | 15+ 技能 | 强 | 本地链接检查、离线文档生成 |
| 检索与采集 | 6 技能/工具（含 `find-skills`） | 中 | 技能发现与核验已覆盖；GitHub Trending 生成器接入或替代采集脚本仍缺；`npx skills find` 改用 skills.sh 检索接口 |
| Git/GitHub | 7 技能 + MCP/CLI | 强 | 提交/分支/产物一致性门禁 |
| 测试与验收 | 6 技能 + 运行时 + 浏览器代理 | 中 | e2e/存档迁移/一致性的可重复测试脚本 |
| 协作与流程 | 20+ 技能 | 强 | 交棒模板、评审检查表、进度看板落地 |
| 游戏专项（v2 截图清单 2.10，v3 回填） | 3 已具备 / 7 待补充 | 中 | 原 4 条高优中 3 条已由已装技能覆盖（`threejs-gameplay-systems`、`game-ui-ux`、`create-game-assets`）；剩余 #6 `threejs-game-ui-designer` 进候选池；Unity/Godot/片头视频仍低优先 |
| 候选池（v3 新增 2.13） | 0 已安装（10+ 候选） | — | 高：`threejs-fundamentals`、`balance-check`；中：`threejs-game-ui-designer`、`pixelcore`、`pixelfx`、`game-setup-and-config`；低：`godot-gdscript`、`itch-publish`、`unity-cli`（许可受限）、`threejs-aaa-vfx-builder` |
| 品类专项技能（v4 已装 2.14） | 9 已安装（Apache-2.0） | 较强（按品类） | 增量/放置缺引擎无关高质量技能；多人联机只有 Godot/Unity 专用版本；详见 2.14 |
| 储备技能（v4 2.14，已打包未安装） | 11 个（9 Godot LGPL-3.0 + 1 Unity + 1 Roblox） | 未启用 | 引入前核对许可证（LGPL-3.0 义务、Unity Companion License 仅限 Unity 项目）、引擎匹配与版本基准 |
| 审美与设计评审（v5 新增 2.15） | 3 已装 + 7 备选 + 2 剔除 | 中偏强（文字排印与视觉方向较强；交互动效待真实交互场景验证） | 7 个备选均未安装/未核实来源与许可证；`web-design-guidelines` 无许可证与 `brand-guidelines` 仅 Anthropic 规范已剔除；3 个已装技能需保留团队 addendum 并在升级时重放 |
| 真实页面试跑与写回（v5 新增 2.16；v6 回填逐条明细） | 1 次试跑 / 12 条发现已逐条回填（A1–A12：4 高 / 6 中 / 2 低） | 评审明细完整 | 各条修复与复测状态未跟踪；真机安全区、键盘焦点态、长时动态观察仍待验证（见 2.16.6） |

## 2.10 外部游戏技能清单比对（截图 10 条，v2 新增；v3 回填状态）

**来源与口径**

- `[截图]` 来源：用户上传截图（附件 `.attachments/file_29yx9dys.hg2lm-61d9b99b/file_29yx9dys.hg2lm_d3b4da963496b6d5258b8ecfaad49f46.jpg`），画面标题「独立游戏开发最热门的 10 个 Skill」，署名 `@仁戈AI智能体`，正文称“整理了独立游戏开发相关的 Skill，帮你匹配开发工具、搭建网页游戏，也能辅助性能测试、界面设计和素材……”。
- `[截图]` 截图只列出「序号 / 技能名 / 一句中文说明 / 右侧热度数字」，**未给出仓库地址、作者、安装方式、版本、许可证**；本轮也未联网核实这些 Skill 是否真实存在、可安装、质量如何（`未验证`）。热度数字口径未知（`[推测]`为使用量或热度排序），因此优先级按“与本团队项目的适配度 + 缺口严重度”判定，不按截图热度排序。
- `[截图]` 数字可读性：第 1–3、7–10 行清晰；第 4、5 行被头像浮层遮挡不可读；第 6 行被水印轻微遮挡，读作 5,043（存疑）。
- **判定口径**：「已具备」= 当前会话绑定的技能/插件中存在同名或等价**专用**技能；「待补充」= 没有专用技能。通用工具（`GenerateImage`/`GenerateVideo`、浏览器代理、`dev-*` 流程技能）可部分替代的，仍记「待补充」并在“现有覆盖 / 差距”列注明部分替代，避免高估库存。

| # | 截图技能名 | 截图说明（原文） | 截图数字 | 状态 | 现有覆盖 / 差距 | 优先级 | 主要用途与建议动作 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `router` | 根据项目引擎和当前任务匹配合适的开发技能。 | 18,322 | 待补充 | 无技能路由能力；`dev-auto` 只按固定 dev 流程编排，不会按引擎/任务选技能。v3 已装 `find-skills` 只负责发现/安装与核验，不是运行时路由；团队可用技能变多后人工挑选成本上升 | 中 | 主要用途：按“项目引擎 + 当前任务”自动匹配技能。建议先给技能打引擎/阶段标签，技能数量继续增长后再评估引入或自建轻量路由 |
| 2 | `game-engine` | 借助模板搭建 2D 或 3D 网页游戏。 | 13,767 | 待补充 | 无通用游戏脚手架技能；`threejs-gameplay-systems`（v3 已装）自带 Three.js 的 Vite+TS starter scaffold，可部分覆盖 3D 网页游戏；2D Canvas 与通用模板仍缺，现有两项目可作参考（贪吃蛇单文件 Canvas、甘蔗 `package.json` + `src/` 7 模块 + esbuild） | 中 | 主要用途：2D/3D 网页游戏起步模板与目录约定。建议先沉淀团队自有模板（复用 K01/K05/K06），评估 `threejs-gameplay-systems` 脚手架能否直接复用 |
| 3 | `unity-ecs-patterns` | 优化 Unity 游戏逻辑，让大量游戏对象高效运行。 | 12,932 | 待补充 | 当前团队两个项目分别为原生 Canvas 与 THREE.js，无 Unity 项目；候选池 `unity-cli` 受 Unity Companion License 限制（2.13） | 低 | 主要用途：Unity ECS/DOTS 数据导向写法与大量对象性能优化。暂不引入，等出现 Unity 项目再评估（注意许可边界） |
| 4 | `game-developer` | 实现核心玩法，并测试跨平台性能和联机稳定性。 | 被头像遮挡 | 待补充 | v3 已装 `game-feel`/`audio-design`/`game-ui-ux` 覆盖玩法手感、音频、UI 部分；单测/浏览器验收由 `dev-tdd`/`dev-verify`/`TRAE-browseruse` 部分覆盖；跨平台性能基准与联机稳定性仍无专用手段（对应 2.7 与 2.11 G04/G10） | 中 | 主要用途：核心玩法开发 + 跨端性能/联机稳定性测试。建议先拆出“玩法评审清单”和“性能基准脚本”，联机项目立项前再专项评估 |
| 5 | `godot-master` | 规划 Godot 项目的系统分工，明确哪些模块能读写游戏状态。 | 被头像遮挡 | 待补充 | 无 Godot 项目与已装技能；候选池有 `godot-gdscript`（低优先，2.13）；模块分层/状态读写边界可参考甘蔗 `config/save/main` 分层（K01/K02），但无引擎侧能力 | 低 | 主要用途：Godot 项目架构规划、模块职责与状态读写权限。暂不引入，等出现 Godot 项目再评估 |
| 6 | `threejs-game-ui-designer` | 为 Three.js 游戏设计适配不同屏幕的菜单和状态栏。 | 5,043（水印遮挡，存疑） | 待补充（候选池） | v3 已装 `game-ui-ux` 覆盖通用 HUD/菜单、锚点、分辨率缩放、安全区、焦点与屏幕栈；Three.js 专项菜单/状态栏适配仍无专用技能，已入候选池（2.13） | 中（v3 由高调为中） | 主要用途：Three.js 多屏菜单/状态栏适配。若 `game-ui-ux` + 甘蔗现有 DOM HUD 已够用则跳过；出现 Three.js 专属 UI 需求时先核验候选池该技能 |
| 7 | `threejs-gameplay-systems` | 搭建网页游戏的玩法循环，调校操作手感和关卡难度。 | 4,955 | **已具备**（v3 已安装） | v3 已安装同名技能 `threejs-gameplay-systems`（MIT，2.12）：Three.js 玩法系统、Vite+TS 脚手架、架构、核心循环、关卡/遭遇、实体、输入、相机、碰撞物理、计分与手感 | 高（落地） | 主要用途：网页游戏主循环、输入手感、难度曲线。优先用于新 Three.js 项目或甘蔗重构评估；与 K03 指标面板、K11 确定性数值配合 |
| 8 | `game-ui-design` | 按游戏类型设计菜单和状态栏，兼顾电视、掌机和手机上的可读性。 | 4,849 | **已具备**（等价：`game-ui-ux`） | v3 已安装 `game-ui-ux`（Apache-2.0，2.12），覆盖 HUD/菜单流程、HUD 可读性、控制器焦点导航、子菜单、事件驱动 HUD、安全区、跨屏缩放与锚点；非截图同名技能，属等价覆盖 | 高（落地） | 主要用途：多端（TV/掌机/手机）菜单、状态栏与焦点/屏幕栈规范。用 `game-ui-ux` 要求补齐贪吃蛇上轮遗留的 UI/UX 检查项（P12） |
| 9 | `pixel-art-sprites` | 绘制像素角色、逐帧动画和可无缝拼接的地图素材。 | 3,691 | **已具备**（等价：`create-game-assets`） | v3 已安装 `create-game-assets`（Apache-2.0，2.12），覆盖像素/精灵/图块/图标/纹理生产、风格指南、栅格 QA 与许可证记录；非截图同名技能，属等价覆盖。脚本需 Pillow 10–13，本机 Python 当前无 Pillow（`[已验证-校验]`） | 高（落地） | 主要用途：像素角色、动画、瓦片地图生产。先补装 Pillow 10–13，再替代 K04 纯代码绘制并建立素材许可记录（G07） |
| 10 | `co-op-game-intro-generator` | 先用预览图确认风格，再生成双人合作游戏的片头视频。 | 3,647 | 待补充 | 无专用技能；`GenerateImage` + `GenerateVideo` 可手工组合“预览图→片头视频”，缺双人合作片头模板 | 低 | 主要用途：宣传片/片头视频，非核心玩法。暂不专项引入，需要时用现有生成工具 + ffmpeg 脚本替代 |

**比对小结（v3 更新）**

- v3 复核后：**3 条「已具备」 / 7 条「待补充」**。已具备的 3 条中，#7 为同名已安装技能（`threejs-gameplay-systems`），#8、#9 为已安装等价技能覆盖（`game-ui-ux`、`create-game-assets`），均属 2.12 的 6 个游戏技能。
- 原 4 条高优先级中 3 条已由已安装技能覆盖；剩余 #6 `threejs-game-ui-designer` 的通用部分已由 `game-ui-ux` 覆盖，优先级由高调为中并进入候选池（2.13）。
- 仍待补充：`router`（中）、`game-engine`（中，Three.js 脚手架部分由已装技能覆盖）、`game-developer`（中，手感/音频/UI 部分已覆盖）、`threejs-game-ui-designer`（中，候选池）、`unity-ecs-patterns`（低）、`godot-master`（低）、`co-op-game-intro-generator`（低）。
- 安装前核验要求（v3 强化）：来源仓库与作者可追溯、LICENSE 明确、脚本依赖可见（如 Pillow 10–13）、不执行未知代码、与本团队“离线可运行”的原型偏好不冲突；另须注意 skills.sh 榜单滞后与刷量风险（见 2.13 风险结论）。

## 2.11 游戏方向明显缺口（除截图 10 条之外，v2 新增；v3 回填状态）

| 编号 | 缺口 | 现状与证据 | 影响 | 优先级 | 建议动作 |
| --- | --- | --- | --- | --- | --- |
| G01 | 游戏音频 / Web Audio 规范与音乐管线 | `[已验证-代码]` 贪吃蛇 Web Audio 振荡器与 8-bit 旋律全部手写（`gameboy-snake-03ye5zxq/index.html:445-554`），运行中重开不重置节拍（P10）。v3 已安装 `audio-design`（总线、分贝音量、响度目标、ducking、自适应音乐，2.12），能力已具备，但尚未落地到 Web Audio 代码 | 音效/音乐难复用、无混音与静音/暂停统一规范 | 中（v3 由高调为中，技能已具备待落地） | 用 `audio-design` 总线/响度规范重构贪吃蛇 Web Audio（节拍调度、静音、暂停恢复、移动端解锁），把 P10 纳入回归 |
| G02 | 数值平衡与自动化仿真 | `[已验证-代码]` 甘蔗有 60 秒分桶指标面板（K03，`src/main.js:92-108`）与确定性行情（K11），但只内存统计、无 headless 仿真脚本；v3 候选池有 `balance-check`（未安装，2.13） | 升级成本/产出/堵塞曲线只能手动试 | 高 | 先基于 `stats()` 纯函数与 `?debug` 句柄写 Node 仿真脚本，输出单位时间产出、里程碑耗时与瓶颈；同时核验候选 `balance-check` |
| G03 | 可重复的游戏自动化测试 | `[已验证-代码]` 三仓库无测试脚本/CI（P11）；贪吃蛇控制器层与 PERFECT 分支无覆盖（P12）；甘蔗存档 v1→v4 迁移无样本回放 | 回归依赖手工玩，重构风险高 | 高 | 用 Node `node:test` 补规则/存档迁移/购买与解锁测试；评估 Playwright 固化浏览器验收 |
| G04 | 性能与内存验收 | `[已验证-代码]` 甘蔗仅靠 `disposeMesh()` 手工释放（K07，`src/main.js:130-140`），无 FPS/显存/对象数监控；长时间挂机未验证 | 挂机/移动端性能问题不可量化 | 中 | 加帧率与对象计数采样；写 10 分钟挂机脚本检查内存曲线 |
| G05 | 多端输入与适配（触屏/手柄/可访问性） | `[已验证-代码+团队复盘]` 贪吃蛇 D-pad 为矩形热区（`index.html:238-241`，复盘记录热区容错不足）；甘蔗仅键盘 + canvas 点击（`src/main.js:571-607`）。v3 已装 `game-ui-ux` 覆盖控制器焦点导航、安全区与屏幕栈（2.12），但虚拟摇杆/手柄映射/触控热区抽象仍缺 | 移动端/手柄体验与无障碍缺口 | 中 | 用 `game-ui-ux` 的焦点/安全区/屏幕栈规范先改 UI，再抽象输入层（动作→按键/指针/手柄映射） |
| G06 | 构建发布与缓存一致性 | `[已验证-代码+校验]` `game.js`/`font.css` 与源码同仓、`game.js?v=9` 手工维护（P06，`index.html:325`）；无 CI；`threejs-gameplay-systems` 自带 Vite+TS 脚手架可作新项目参考（2.12）；候选 `itch-publish` 未安装；微信/抖音小游戏发布暂无可信技能 | 页面与源码漂移、发布不可重复 | 中 | 提交前 `npm ci && npm run build` 并检查 `git diff`；版本查询串自动注入；微信/抖音小游戏发布流程团队自建（见 2.13 风险结论） |
| G07 | 素材/字体/音频版权合规管理 | `[已验证-代码]` 已有 OFL 字体与 `licenses/`（K13），但无素材来源台账与许可证检查流程；v3 已装 `create-game-assets` 提供栅格 QA 与许可证记录能力（2.12） | 引入外部像素素材/音频/字体时有合规风险 | 中 | 用 `create-game-assets` 的记录能力建素材清单（来源 URL、作者、许可证、是否可商用），纳入评审检查表 |
| G08 | 引擎/框架选型与模板库 | `[已验证-代码]` 现有项目分别用单文件 Canvas 与 THREE.js + esbuild，无选型文档；v3 已装 `threejs-gameplay-systems` 提供 Vite+TS 脚手架（2.12），候选池有 `game-setup-and-config`（Phaser 官方）、`threejs-fundamentals`（2.13） | 每个新游戏从零决定技术栈与目录 | 中 | 写一页选型矩阵（2D 轻量 Canvas / 3D THREE.js / Phaser / Unity / Godot 的触发条件），把甘蔗骨架抽成模板 |
| G09 | 文案表 / 本地化 / 关卡内容管线 | `[已验证-代码+团队复盘]` 文案硬编码在 HTML/JS（如 `src/ui.js`、`index.html`），无文案表与 i18n；复盘指出文案规范缺失导致标题偏差（P12） | 多语言与内容扩展成本高、文案易走样 | 中 | 先建文案表再写 UI；把可调关卡/波次/数值配置化 |
| G10 | 联机、后端与反作弊 | `[已验证-代码]` 当前两游戏均单机；`?debug` 全量暴露 `sell/prestige/reset`（K12，`src/main.js:1328-1335`） | 若做联机/排行榜，缺服务端校验与防作弊 | 低 | 联机立项前单独评估；任何对外发布前关闭或限制 `?debug` |
| G11 | 视频/片头与宣传素材剪辑 | `[已验证-校验]` 仅有 `GenerateVideo` 工具，无剪辑/转码技能；本机有 `/usr/bin/ffmpeg` | 宣传素材制作效率一般 | 低 | 用 `GenerateImage`→`GenerateVideo`→`ffmpeg` 脚本化，暂不专项引入 |
| G12 | 技能治理与路由 | 本库存为手工维护，无技能标签/路由；v3 已装 `find-skills` 覆盖技能发现与安装前核验（2.12），但不做运行时按任务路由；候选池暂无 `router` | 技能增多后难按任务匹配，易重复选型 | 中 | 每次库存更新附版本记录；给技能打“引擎/阶段/角色”标签；用 `find-skills` + skills.sh 检索接口核验候选，按需再评估路由 |
| G13 | 增量 / 放置品类缺引擎无关高质量技能（v4 新增） | `[用户确认]` v4 已装 9 个品类技能中不含增量/放置；储备仅有 `godot-genre-idle-clicker`（Godot 专用、LGPL-3.0、已打包未安装，2.14） | 甘蔗这类放置/增量玩法缺品类方法论与评审清单 | 中 | 先把甘蔗已验证做法（K02 离线收益与版本迁移、K11 确定性行情、K03 指标面板）整理为团队内部增量/放置检查表；若转 Godot 项目再评估储备技能 |
| G14 | 多人联机缺引擎无关技能（v4 新增） | `[用户确认]` 储备仅有 `godot-multiplayer`（Godot 专用、LGPL-3.0）与 `build-multiplayer-game`（Unity 官方、Unity Companion License，仅限 Unity 项目），均未安装且无引擎无关/Web 联机版本 | 若做 Three.js/网页联机需自建方案与验收 | 低 | 联机立项前先定引擎与服务端方案；注意 Unity 许可仅限 Unity 项目、LGPL 义务与反作弊/`?debug` 暴露问题（K12/G10） |

## 2.12 已安装技能（v3 新增：6 个游戏技能 + 1 个检索技能）

**安装状态与证据口径**

- `[用户确认]` 以下 7 个技能均已安装并可用：6 个游戏技能（`game-ui-ux`、`threejs-gameplay-systems`、`game-feel`、`audio-design`、`create-game-assets`、`threejs-shaders`）+ 1 个检索技能（`find-skills`）；均为**共享目录 ZIP 导入、配置已提交**。技能描述同时与当前会话 Skill 列表一致。
- 许可证与来源仓库为 `[用户确认]` 信息，本轮未联网核对仓库 LICENSE 文件；安装后的技能代码目录/配置文件提交记录未在本轮重新读取（`未复核`）。
- 使用原则：优先用已安装技能覆盖 2.10/2.11 对应缺口；引用技能产出时保留来源与许可证说明，禁止把受限许可证（如 Unity Companion License）当作普通开源分发（见 2.13）。

> v4 补充：v4 新装 9 个品类专项技能（同为 `gamedev-skills/awesome-gamedev-agent-skills`，Apache-2.0）不重复列入本表，统一见 **2.14「按品类的专项技能」**。

| 技能名 | 分类 | 来源仓库 / 许可证 | 能力范围 | 团队项目用途 | 限制与注意事项 |
| --- | --- | --- | --- | --- | --- |
| `game-ui-ux` | 游戏 UI/交互（引擎无关） | `gamedev-skills/awesome-gamedev-agent-skills` · Apache-2.0 | HUD/菜单流程、跨屏缩放、锚点、可读血条、控制器焦点导航与子菜单、事件驱动 HUD、安全区、屏幕栈 | 贪吃蛇与甘蔗及后续游戏的菜单、HUD、焦点顺序、手柄导航、移动端安全区；等价覆盖 2.10 #8 `game-ui-design` | 引擎无关，不含 Three.js 专用组件；落地到甘蔗 DOM HUD 与贪吃蛇纯 DOM 需人工适配 |
| `threejs-gameplay-systems` | 游戏原型 / Three.js 玩法 | `majidmanzarpour/threejs-game-skills` · MIT | Three.js 可玩玩法系统、Vite+TS starter scaffold、架构与设计简报、核心循环、关卡/遭遇设计、实体、输入、相机、碰撞物理、计分与目标、kinesthetic game feel（hitstop、trauma 等） | 新 Three.js 项目起步与甘蔗迭代评估；同名覆盖 2.10 #7 | 脚手架为 Vite+TS，甘蔗现有 esbuild + 原生 JS，接入或迁移前需评估构建与目录改造成本；不覆盖 2D Canvas |
| `game-feel` | 游戏手感（引擎无关） | `gamedev-skills/awesome-gamedev-agent-skills` · Apache-2.0 | trauma 屏幕震动、hit-stop、缓动 tween、挤压拉伸、击退 | 甘蔗啃蔗/熬糖/交货反馈，贪吃蛇吃食/死亡反馈；与 K03 指标面板配合调参 | 引擎无关，需自行接入主循环；与 `threejs-gameplay-systems` 的 game feel 部分有重叠，约定主用其一避免两套参数 |
| `audio-design` | 游戏音频（引擎无关） | 同 `gamedev-skills` · Apache-2.0 | 音频总线布局、分贝音量滑块、响度目标、对白 ducking、自适应音乐、SFX 变化；附 Godot/Unity/FMOD/Wwise 映射 | 重构贪吃蛇手写 Web Audio（`index.html:445-554`）、建立 BGM/SFX 总线与静音/暂停规范；对应缺口 G01 | 映射偏引擎/中间件，Web Audio 落地需人工映射；仍需修复 P10 运行中重开不重置音乐节拍 |
| `create-game-assets` | 美术素材生产 | 同 `gamedev-skills` · Apache-2.0 | 风格指南、精灵、像素画、tileset、图标、纹理的规划/生成/来源与一致性校验、栅格 QA、许可证记录 | 替代 K04 纯代码绘制与参考图，等价覆盖 2.10 #9 `pixel-art-sprites`；支撑 G07 素材许可记录 | 脚本需 Pillow 10–13；**本机 Python 3 当前未安装 Pillow**（`python3 -c "import PIL"` 报 `ModuleNotFoundError`，`[已验证-校验]`），使用前需补装；AI 生成素材需检查假透明、像素网格与许可证 |
| `threejs-shaders` | Three.js 渲染/着色器 | `CloudAI-X/threejs-skills` · MIT | 自定义 GLSL 顶点/片元着色器、uniforms/varyings、shader chunks、扩展内置材质、实例化属性；节点材质 TSL/WebGPU | 甘蔗糖浆/水/发光等特效，后续 Three.js 项目的后处理与实例化渲染 | 按较新 Three.js 基准编写；甘蔗 `package-lock.json` 锁定 three 0.187.0，引入前核对 API 兼容性与 WebGPU 支持范围 |
| `find-skills` | 检索与采集 / 技能治理 | `vercel-labs/skills` · MIT | 按 skills.sh 榜单与搜索发现技能并核验 | 候选技能检索与安装前核验（2.13）；补强 2.5 技能发现与 G12 部分 | `npx skills find` 在沙箱静默返回空，需改用 skills.sh 搜索接口；榜单有滞后与刷量可能，须核对仓库当前目录与许可证（见 2.13 风险结论） |

## 2.13 候选池（v3 新增：未安装，按优先级）

说明：以下技能截至 v3 **未安装**。除用户提供的名称、来源提示外，具体能力为依据名称/上下文的推断（`[推测]`），引入前须用 `find-skills` 或 skills.sh 搜索接口核验源仓库当前目录、最近提交、LICENSE 与依赖。

> v4 补充：v4 另有 11 个**已打包、未安装**的储备技能（9 个 Godot 专用 LGPL-3.0 + 1 个 Unity 官方 + 1 个 Roblox/Luau 专用），不混入本候选池，按品类列于 **2.14**。候选池中的 `godot-gdscript` 与这批储备 Godot 品类技能互补。

| 优先级 | 候选技能 | 已知信息 / 推断用途 | 建议引入条件与动作 |
| --- | --- | --- | --- |
| 高 | `threejs-fundamentals` | `[推测]` Three.js 基础能力（场景/渲染/材质/交互基础），与已装 `threejs-gameplay-systems`、`threejs-shaders` 配套 | 下一个 Three.js 项目或甘蔗重构前优先核验；确认与已装技能是否重叠、许可证与版本基准 |
| 高 | `balance-check` | `[推测]` 数值/平衡检查，对应 G02 数值平衡与自动化仿真缺口 | 引入前确认输入格式（配置/公式/模拟数据）、能否离线运行；若不适配甘蔗/贪吃蛇，则先自建 Node 仿真脚本 |
| 中 | `threejs-game-ui-designer` | 截图第 6 条：Three.js 游戏多屏菜单/状态栏；通用 HUD/菜单/安全区/焦点已由 `game-ui-ux` 覆盖，Three.js 专项适配仍缺 | 出现 Three.js 专属多屏 UI 需求时评估；若 `game-ui-ux` + 现有 DOM HUD 已够用则跳过 |
| 中 | `pixelcore` | `[推测]` 像素素材/像素绘制核心能力；已装 `create-game-assets` 已覆盖像素/精灵/图块生产 | 与 `create-game-assets` 对比产出质量、脚本依赖与许可证后再决定，避免重复建设 |
| 中 | `pixelfx` | `[推测]` 像素风特效/动画能力 | 有像素特效需求时评估；否则用 `game-feel` + 程序化绘制（K04） |
| 中 | `game-setup-and-config`（Phaser 官方） | Phaser 项目初始化与配置；来源为 Phaser 官方 | 仅当选用 Phaser 做 2D 项目时引入；当前团队栈为 Canvas/Three.js，先做选型（G08） |
| 低 | `godot-gdscript` | `[推测]` Godot GDScript 开发能力 | 出现 Godot 项目并通过选型后引入（对应 G08/2.10 #5） |
| 低 | `itch-publish` | `[推测]` itch.io 发布流程 | 有 itch.io 发布需求时引入；Web 发布可先用现有脚本/CI 方案 |
| 低 | `unity-cli` | `[推测]` Unity 命令行/编辑器自动化；**Unity Companion License，仅限 Unity 项目** | 仅限 Unity 项目；许可证不能当普通开源分发，引入前确认使用与再分发边界 |
| 低 | `threejs-aaa-vfx-builder` | `[推测]` 高规格 VFX 构建 | 仅当项目定位需要高品质 VFX 时评估包体、性能与许可证 |
| 低 | 其他（截图中的 `router`、`game-engine`、`unity-ecs-patterns`、`godot-master`、`co-op-game-intro-generator` 等） | 未安装，仍未入候选或后续补充；`find-skills` 可持续发现新候选 | 按 2.10 的优先级与项目触发条件决定，不按榜单热度盲引 |

**风险结论（v3 同步写入，必须遵守）**

1. **Unity Companion License 不能当普通开源分发**：`unity-cli` 等 Unity 相关技能/代码受 Unity Companion License 约束，仅限 Unity 项目使用，不能按 MIT/Apache-2.0 类普通开源资产再分发或混入非 Unity 项目；引入前确认使用与分发边界（`[用户确认]`，未做法务核实）。
2. **微信/抖音小游戏发布暂无可信技能**：目前没有可信技能覆盖微信/抖音小游戏发布，建议团队自建发布流程与检查清单（构建产物、分包、平台审核、真机调试），不要依赖未核验技能（`[用户确认]`；对应 G06）。
3. **`npx skills find` 在沙箱静默返回空**：自动化/脚本中不要以空输出判定“无技能”，需改用 skills.sh 搜索接口（`[用户确认]`，用户/团队实测，本轮未复测）。
4. **skills.sh 榜单存在滞后与刷量可能**：榜单与热度只作发现线索；安装前必须核对源仓库当前目录结构、最近提交、LICENSE、脚本依赖（如 `create-game-assets` 需 Pillow 10–13）以及是否会执行未知代码（`[用户确认]`；与 v2 引入前检查一致）。
5. **已安装技能的许可证保留义务**：`game-ui-ux`/`game-feel`/`audio-design`/`create-game-assets` 为 Apache-2.0，`threejs-gameplay-systems`/`threejs-shaders`/`find-skills` 为 MIT；对外分发衍生内容时保留版权与许可声明，具体以各源仓库 LICENSE 原文为准（`[用户确认]`来源信息，未逐仓库复核）。

## 2.14 按品类的专项技能（v4 新增：品类 → 已装 / 储备 / 缺口）

**口径与来源**

- `[用户确认]` **已装 9 个品类技能**：全部来自 `gamedev-skills/awesome-gamedev-agent-skills`，许可证 Apache-2.0；与当前会话 Skill 列表一致。品类标签（用户提供）：`card-game`（deckbuilder）、`tower-defense`、`visual-novel`、`dialogue-systems`（visual-novel）、`puzzle`、`platformer`、`rpg`、`survival-crafting`（simulation）、`fps-shooter`（shooter-action）。
- `[用户确认]` **储备 11 个（已打包、未安装）**：
  - Godot 专用 9 个：`godot-genre-card-game`、`godot-genre-idle-clicker`、`godot-genre-tower-defense`、`godot-genre-puzzle`、`godot-genre-platformer`、`godot-rpg-stats`、`godot-genre-simulation`、`godot-combat-system`、`godot-multiplayer`；许可证 **LGPL-3.0**，安装量 386–662，最近提交 2026-08 至 2026-09。
  - Unity 官方 1 个：`build-multiplayer-game`，许可证 **Unity Companion License**（仅限 Unity 项目）。
  - Roblox 1 个：`roblox-simulator-economy`，**Luau 专用**（仅适用于 Roblox/Luau 生态）。
- 以上来源、许可证、安装量、提交时间均为用户本轮提供（`[用户确认]`）；本轮未联网复核仓库、安装包内容或版本基准。下表中已装技能的能力描述依据当前会话 Skill 列表中的技能说明与用户提供的品类标签归纳；储备技能未安装、无技能说明，仅按名称与品类归位（`[推测]`）。

| 品类 | 已装（可用，Apache-2.0） | 储备（已打包、未安装） | 缺口 / 备注 |
| --- | --- | --- | --- |
| 卡牌 / 牌组构筑（deckbuilder） | `card-game`（标签：deckbuilder；卡牌数据化、统一效果解释器、牌堆区域、触发栈、可复现洗牌） | `godot-genre-card-game`（Godot 专用，LGPL-3.0） | 通用设计已覆盖；Godot 专用实现仅储备，Web/Three.js 需用 `card-game` 方法自建 |
| 塔防（tower-defense） | `tower-defense`（路线/迷宫寻路、波次节奏、索敌优先级、护甲/飞行克制、金币经济与波次曲线检查器） | `godot-genre-tower-defense`（Godot 专用，LGPL-3.0） | 通用设计已覆盖；Godot 专用实现仅储备 |
| 视觉小说 / 分支叙事（visual-novel） | `visual-novel`（Ren'Py 或任意引擎、路线/结局、随处存档、backlog、仅已读跳过、打字机文本）；`dialogue-systems`（标签：visual-novel；Ink/Yarn Spinner/JSON 分支对话、条件、变量、本地化 ID、bark 触发、死路检查） | 无 | 无 Godot/Ren'Py 专用储备；`dialogue-systems` 明确不负责纯台词写作与 backlog（按技能描述） |
| 解谜（puzzle） | `puzzle`（网格/逻辑谜题、match-3 连锁、推箱子、唯一解网格 nonogram/Sudoku、精确撤销与求解器校验关卡） | `godot-genre-puzzle`（Godot 专用，LGPL-3.0） | 通用设计已覆盖；Godot 专用实现仅储备 |
| 平台跳跃（platformer） | `platformer`（2D 平台跳跃移动与关卡、跳跃/冲刺教学、间隙尺度、检查点、蹬墙、单向平台、coyote time、跳跃缓冲、可变跳高） | `godot-genre-platformer`（Godot 专用，LGPL-3.0） | 通用设计已覆盖；Godot 专用实现仅储备 |
| RPG | `rpg`（属性修正栈、经验曲线、伤害公式、装备栏/稀有度/词缀、任务） | `godot-rpg-stats`（Godot 专用，LGPL-3.0） | 通用设计已覆盖；Godot 数值专用实现仅储备 |
| 生存建造 / 模拟（simulation） | `survival-crafting`（标签：simulation；采集、配方与科技树、负重、腐败、饥饿与温度、基地建造） | `godot-genre-simulation`（Godot 专用，LGPL-3.0） | 通用设计已覆盖；Godot 专用实现仅储备；放置/增量另见下行 |
| 射击 / 动作（shooter-action） | `fps-shooter`（标签：shooter-action；命中判定 hitscan/投射物、TTK、伤害衰减、后坐力模式、ADS 灵敏度、延迟补偿命中） | `godot-combat-system`（Godot 专用，LGPL-3.0） | 通用 FPS 设计已覆盖；Godot 战斗系统仅储备 |
| 增量 / 放置（idle / incremental） | 无 | `godot-genre-idle-clicker`（Godot 专用，LGPL-3.0） | **缺口：没有引擎无关的高质量技能**；团队可先沉淀甘蔗经验（K02 离线收益与存档迁移、K11 确定性行情、K03 指标面板）为内部检查表 |
| 多人联机（multiplayer） | 无 | `godot-multiplayer`（Godot 专用，LGPL-3.0）；`build-multiplayer-game`（Unity 官方，Unity Companion License，仅限 Unity 项目） | **缺口：只有 Godot 或 Unity 专用版本，无引擎无关/Web 联机技能**；且两者均未安装 |
| Roblox / Luau 模拟经营 | 无 | `roblox-simulator-economy`（Roblox，Luau 专用） | 仅适用于 Roblox/Luau；团队当前无 Roblox 项目，跨引擎不适用 |

**品类盘点小结（v4）**

- 已装 9 个品类技能覆盖 8 个品类（视觉小说占 2 个：`visual-novel` + `dialogue-systems`）；储备 11 个中 9 个是 Godot 专用、1 个 Unity 专用、1 个 Roblox/Luau 专用，**均未安装**。
- 明确缺口 2 个品类（无引擎无关技能）：**增量/放置**、**多人联机**；另有 Roblox/Luau 仅储备专用技能，团队当前不适用。
- 已装的 8 个品类技能为引擎无关设计方法（“in any engine”），可直接用于策划/评审；落地到 Web/Canvas/Three.js 仍需开发实现与测试（对应 G03）。

**品类技能风险结论（v4 同步写入，必须遵守）**

1. **增量/放置没有引擎无关的高质量技能**：储备只有 Godot 专用 `godot-genre-idle-clicker`（LGPL-3.0，未安装）；当前甘蔗类放置项目缺直接可用技能，建议把甘蔗已验证做法沉淀为团队内部检查表（K02/K03/K11），不要高估现有技能覆盖（`[用户确认]`）。
2. **多人联机只有 Godot 或 Unity 专用版本**：储备的 `godot-multiplayer`（Godot）与 `build-multiplayer-game`（Unity 官方）均未安装且绑定各自引擎；做 Three.js/网页联机需自建方案与验收（`[用户确认]`；对应 G14）。
3. **LGPL 脚本若复制进闭源游戏需评估义务**：9 个 Godot 储备技能为 LGPL-3.0；若把这些脚本复制/内嵌进闭源游戏，需评估 LGPL-3.0 下的分发、源码提供与可替换性等义务，不能按 MIT/Apache-2.0 直接使用；引入前需法务/团队确认（`[用户确认]`许可信息；未做法务核实）。
4. **Unity 限制仅用于 Unity 项目**：`build-multiplayer-game` 等 Unity 官方技能受 Unity Companion License 约束，仅限 Unity 项目使用，不能当作普通开源资产再分发或混入非 Unity 项目（`[用户确认]`；与 2.13 风险结论一致）。
5. **品类技能的版本基准需按项目实际核对**：技能可能面向特定引擎/版本/框架（如 Godot 4.x、Ren'Py、Ink/Yarn、Godot 插件 API 等），接入前须核对引擎版本、API、依赖与现有项目（甘蔗 three 0.187.0 + esbuild + 原生 JS、贪吃蛇原生 Canvas）兼容性，不要直接假定可用（`[用户确认]`提示 + `[推测]`风险）。
6. **储备不等于可用**：11 个储备技能仅“已打包、未安装”，安装量（386–662）与提交时间（2026-08 至 2026-09）只作参考，安装前仍按 2.13 要求核对仓库当前目录与 LICENSE（`[用户确认]` + `[推测]`）。

## 2.15 审美与设计评审技能（v5 新增：3 已装 / 7 备选 / 2 剔除）

**口径与核实**

- `[已验证-技能清单]` 当前会话 Skill 列表已可调用 `frontend-design`、`better-typography`、`emil-design-eng` 三个技能；`[已验证-本机]` 安装目录 `/data/user/skills/frontend-design`、`/data/user/skills/better-typography`、`/data/user/skills/emil-design-eng` 均存在，含 `SKILL.md` 与 LICENSE 文件。
- `[已验证-本机]` 许可证原文头部：`frontend-design/LICENSE.txt` 为 Apache License 2.0；`better-typography/LICENSE` 与 `emil-design-eng/LICENSE` 为 MIT License。来源仓库归属为 `[用户提供]`（`anthropics/skills`、`jakubkrehel/skills`、`emilkowalski/skills`），未联网核对远程仓库。
- 三者均为通用网页/界面设计评审技能，不是游戏专用技能；游戏 HUD/像素字体场景由团队 addendum 补充（见 2.16）。

### 2.15.1 已装技能（可直接调用）

| 技能 | 来源 / 许可证 | 覆盖能力 | 适用场景 | 限制 | 当前状态 / 团队改动 |
| --- | --- | --- | --- | --- | --- |
| `frontend-design` | `anthropics/skills` · Apache-2.0 | 视觉方向与审美决策：先产出设计计划（4–6 个命名色、字体角色、布局概念与 ASCII 线框、设计原则），对照 brief 检视是否落入常见模板默认（奶油底+衬线、近黑底+荧光点缀、报纸栏、SaaS 卡片、模板化 chrome 等）再动手；强调克制、聚焦一个记忆点与自我批评；关注移动端、键盘焦点、减少动效、可访问配色；包含错误/空态与界面文案语气指导 | 新页面/新游戏 UI 的视觉方向、现有界面重塑、评审“是否模板化/缺少识别度”；概念期与改版期 | 偏网页/界面审美指导，不是静态质量、性能或无障碍审计器；默认面向 Web 技术栈（CSS/组件），游戏 Canvas、HUD、横屏小屏需转译或团队 addendum；验证依赖真实页面/截图，不能替代真机测试 | 已安装；已追加游戏 HUD/横屏小屏场景说明 5 条；含 `TEAM-CHANGES.md`（见 2.16） |
| `better-typography` | `jakubkrehel/skills` · MIT | 文本渲染设定与评审：字号/间距音阶、行高、字重与可变字体/OpenType 特性、换行/截断/标点、细节与无障碍、评审报告格式；要求用“测量值而非偏好”，按严重度阶梯写发现，无法验证项标 `Not verified`；附 `css-cheat-sheet.md`、`spacing-and-sizing.md`、`wrapping-and-punctuation.md`、`variable-fonts-and-opentype.md`、`details-and-accessibility.md`、`reporting.md` 等参考 | 界面文案与数值面板排印、弹窗/按钮/标签文字、多视口换行与截断审查、中文与像素字体 UI 的字号/行高/对齐评审；设计与打磨期均可 | 以 CSS/Web 排版为主（含 Tailwind 对照），默认规则假设现代网页字体加载；不负责文案内容（属 `better-writing`）、语义标题结构（`better-accessibility`）、空间 RTL（`better-layout`）、对比度测量（`better-colors`）；像素字体若直接套默认模块化音阶/小数行高会不适配，须用团队 addendum 的整数网格规则 | 已安装；已追加像素字体适配说明 4 条；含 `TEAM-CHANGES.md`（见 2.16） |
| `emil-design-eng` | `emilkowalski/skills` · MIT | Emil Kowalski 设计工程哲学：UI 打磨、组件设计、交互与动效决策及“看不见的细节”——按压/悬停态、popover 原点、tooltip 时机、transition 与 keyframes 取舍、clip-path 技巧、拖拽细节等；主张品味靠训练、细节累积 | 菜单/按钮/弹层等组件的交互细节、动效取舍与打磨评审；生产期后段与打磨期最合适，也可用于组件实现前决策 | 偏交互与动效工艺，对整体视觉方向、信息层级与排印系统覆盖较少；本次甘蔗静态最终快照试跑效果排第三（2.16）；无团队 addendum / `TEAM-CHANGES.md`；不替代无障碍、性能与功能测试 | 已安装；原包未改 |

**组合使用建议**

1. **先定方向**：`frontend-design` 出设计计划/视觉方向，避免模板感；需要新视觉概念时再用 `GenerateImage` 做参考。
2. **再修排印**：`better-typography` 处理字号、行高、截断、换行、弹窗字号与标签配对；像素字体必须同时遵守团队 addendum（整数网格、原生像素尺寸、像素对齐）。
3. **后磨交互**：`emil-design-eng` 处理按钮/菜单/弹层的按压、悬停、过渡与拖拽细节，最好在可交互环境里实测。
4. 游戏 UI 还需叠加 `game-ui-ux`（2.12）处理 HUD 布局、安全区、焦点与屏幕栈；`frontend-design` 的团队 addendum 已补充 HUD 权重与横屏安全区约束（见 2.16）。

### 2.15.2 备选（未安装，来源/许可证/能力均未核实）

| 备选技能 | 定位（按名称推断，`[推测]`） | 当前状态与建议 |
| --- | --- | --- |
| `design-taste-frontend` | 前端设计品味/审美方向指导 | 备选未安装、`[未核实]`；与 `frontend-design` 可能重叠，先对比差异再决定是否引入 |
| `canvas-design` | 画布/图形设计（不确定指 HTML Canvas 视觉还是 AIGC 画布设计） | 备选；用途、来源与许可证需先核实，避免与游戏 Canvas 渲染混为一谈 |
| `impeccable` | 细节打磨/完成度提升（信息不足） | 备选；需先读仓库说明与限制，确认是否与 `emil-design-eng` 重叠 |
| `shot-composition` | 截图/画面构图评审 | 备选；若含构图评分方法，可用于游戏截图与宣传图评审，先核实来源与许可证 |
| `visual-design-foundations` | 视觉设计基础（色彩、层级、网格等） | 备选；可作为 `frontend-design` 的互补基础训练，评估是否值得常驻 |
| `web-design-reviewer` | Web 设计评审 | 备选；与本次视觉评审场景接近，可评估能否补足逐项检查清单 |
| `theme-factory` | 主题/配色方案生成 | 备选；需核实是否适配游戏 UI 主题与像素调色板约束 |

### 2.15.3 已剔除（不纳入库存）

| 技能 | 剔除原因 | 说明 |
| --- | --- | --- |
| `web-design-guidelines` | **无许可证**（`[用户提供]`） | 授权不明，不能合规引入或随团队分发；若后续上游补充明确许可证，可重新评估 |
| `brand-guidelines` | **仅 Anthropic 自家规范**（`[用户提供]`） | 只适用于 Anthropic 品牌场景，不适用于团队多项目与游戏项目；直接套用也可能让界面风格单一（`[推测]`） |

---

## 2.16 真实页面试跑与写回记录（v5 新增；v6 按评审报告回填逐条明细）

### 2.16.1 试跑概况与证据来源

| 项目 | 内容 |
| --- | --- |
| 试跑角色 | 视觉评审师（`[用户提供]`） |
| 评审对象 | `sugarcane-idle-game` P0 交付快照（报告标明 baseline `7cb36e0f…`，含 `index.html` / `game.js` / `src/` / `README.md`）；报告内代码行号指向 `sugarcane-p0-final/index.html`，**不是当前工作区源码行号**（`[已验证-报告]`） |
| 评审方式 | 静态服务器 + Chromium 157（headless，CDP 驱动，DSF=1），真实页面、真实交互、真实截图；未改动任何产品代码（`[已验证-报告]`） |
| 覆盖视口 | 1280×720（桌面）、1920×1080、1440×900、844×390（手机横屏）、568×320（窄横屏）、390×844（竖屏） |
| 触发场景 | 首屏、改造面板（含工具滚动、永久树）、结算弹窗、离线弹窗、手机面板、竖屏提示 |
| 评审报告 | 绝对路径 `/trae/shared/agv2_3a06024aaa4114844bbe02b2a21fed30672cc931/visual-review/视觉评审-甘蔗流水线-P0.md`（`[已验证-本机]`） |
| 截图来源目录 | 绝对路径 `/trae/shared/agv2_3a06024aaa4114844bbe02b2a21fed30672cc931/visual-review/visual-review-assets/`，共 **15 张** PNG（`01-desktop-1280.png` … `15-touch-cane-crop.png`），报告引用的文件均已核对存在（`[已验证-本机]`）。**本节所有 `visual-review-assets/...` 路径均为相对评审报告目录的路径**，不是相对本库存文档所在目录 |
| 报告结论 | **可以交付（无阻断问题）**；4 条高优先级集中在「移动端控件遮挡」与「永久树信息读不全」。移动端建议先修 A2 再对外宣称“移动端支持” |
| 发现总数 / 分级 | **12 条：A1–A12；高 4（A1–A4）/ 中 6（A5–A10）/ 低 2（A11–A12）**（`[已验证-报告]`） |
| 三技能效果排序 | **`better-typography` > `frontend-design` > `emil-design-eng`**（`[已验证-报告]` 归因表；仅代表本次静态快照试跑） |
| 写回结果 | `better-typography` 与 `frontend-design` 两包已追加团队适配说明并新增 `TEAM-CHANGES.md`，原仓库与哈希已记录；`emil-design-eng` 原包未改（`[已验证-本机]`，详见 2.16.7） |
| 评审自身限制 | Chromium headless + SwiftShader，未上真机；未验证刘海/圆角安全区、软键盘、音频、帧率；所有截图为 DSF=1 的 CSS 像素（`[已验证-报告]`） |

### 2.16.2 发现总览（12 条）

| 编号 | 严重度 | 标题 | 证据截图（相对报告目录）与代码位置 | 技能归因 |
| --- | --- | --- | --- | --- |
| A1 | 高 | 永久树 5 卡：列宽被文本撑歪，购买按钮盖住描述，底部还裁 1px | `visual-review-assets/12-legacy-crop.png`、`visual-review-assets/02-panel-1280.png`；`index.html` `#legacy`/`.legacy-item`/`.legacy-buy` L326–L332 | `better-typography`（主） |
| A2 | 高 | 手机窄横屏：动作键压住商户，方向键压住甘蔗/角色脚下 | `visual-review-assets/09-mobile-568.png`、`visual-review-assets/14-touch-merchant-crop.png`、`visual-review-assets/15-touch-cane-crop.png`；`#touch-move`/`.tmove-btn`/`#touch-action` L197–L230、移动端定位 L398–L414 | `emil-design-eng`（触控手感部分，边际）；遮挡坐标来自实测 |
| A3 | 高 | 手机面板单列 19 项，2741px 内容塞进 314px 视口 | `visual-review-assets/07-mobile-panel-844.png`、`visual-review-assets/08-mobile-panel-bottom.png`；`html.is-mobile.is-landscape .cols` L443、`html.is-mobile .item` L463 | 无三技能直接归因（实测数字）；信息架构可由 `frontend-design`/`game-ui-ux` 复核（`[推测]`） |
| A4 | 高 | 常驻 HUD 与弹窗共用同一套“重边框 + 硬阴影”，首屏焦点被数据卡夺走 | `visual-review-assets/01-desktop-1280.png`；`#hud` L104–L108、`.sheet` L260–L263、`.dialog-card` L349–L352、`.offline-card` L339 | `frontend-design`（主） |
| A5 | 中 | 字号 9 档，5 档不在 12px 像素网格上；外框还按 1.125/1.5 缩放 | `visual-review-assets/07-mobile-panel-844.png`、`visual-review-assets/11-desktop-1440.png`；`font.css` 首行注明“Fusion Pixel 12px 子集”；`index.html` 字号统计 12(40)/14(27)/16(7)/18(11)/20(6)/22(1)/24(16)/30(1)/36(3)（报告未给统计行号） | `better-typography`（主） |
| A6 | 中 | 行高与字号脱节：标题被自己的行高裁掉上边框 | `visual-review-assets/13-title-crop.png`；`#title` L46–L50 | `better-typography`（主） |
| A7 | 中 | 对比度两处踩线：禁用价格 2.02:1、12px 次要文字 4.08:1 | `visual-review-assets/02-panel-1280.png`（左侧价格列）、`visual-review-assets/05-offline-1280.png`（右侧 HUD 小字）；`.buy:disabled` L298、`#hud .sub` L120、`:root --muted #8a7aa8` L12 | `better-typography`（可读性部分）；数值来自实测 |
| A8 | 中 | 结算/离线弹窗正文 12px，标题 30/36px，桌面比手机还小 | `visual-review-assets/04-settlement-1280.png`、`visual-review-assets/05-offline-1280.png`；`.dialog-title` L353、`.dialog-body` L354、`#offline-text` L341、移动端覆盖 L518/L528 | `better-typography`（主） |
| A9 | 中 | 工具列表 300px 内嵌滚动，静止看不到滚动条，滚到边界切半行 | `visual-review-assets/03-panel-tools-scroll.png`、`visual-review-assets/02-panel-1280.png`（右下）；`#tools` L275、`.sheet-body` L272 | `emil-design-eng`（滚动可发现性） |
| A10 | 中 | 手机 HUD：chip 无分隔、速率项无标签、还压住画布顶部 | `visual-review-assets/06-mobile-844.png`、`visual-review-assets/09-mobile-568.png`；`#hud-mobile`/`.hchip` L158–L169、L595 | `better-typography`（标签与数值配对）+ `frontend-design`（HUD 信息组织） |
| A11 | 低 | “已满级”印章旋转 4°，像素字被重采样，权重还高过条目效果 | `visual-review-assets/02-panel-1280.png`（右上/右下）；`.stamp` L299、`.legacy-item .stamp` L332 | `emil-design-eng`（印章细节） |
| A12 | 低 | 按压/动效语言不统一：确认按钮无按下态，闪烁 2Hz 无 reduced-motion | `visual-review-assets/02-panel-1280.png`、`visual-review-assets/04-settlement-1280.png`；`.buy:active` L297、`#btn-panel:active` L175、`.tmove-btn.pressed` L213、`#touch-action.pressed` L227 vs `.dialog-btn` L356–L361（无 `:active`）、`.st-close` L75–L79、`#btn-reset` L97–L101、`.sheet-head button` L267–L271；动画 L61/L63/L116/L155/L165 | `emil-design-eng`（主） |

### 2.16.3 逐条发现明细（A1–A12）

> 以下代码位置均为报告所引 `sugarcane-p0-final/index.html` 行号；截图路径均相对评审报告目录（来源绝对目录见 2.16.1）。

#### A1 · 永久树 5 卡：列宽被文本撑歪，购买按钮盖住描述，底部还裁 1px — 高

- **位置 / 证据**：截图 `visual-review-assets/12-legacy-crop.png`、`visual-review-assets/02-panel-1280.png`；代码 `#legacy` / `.legacy-item` / `.legacy-buy`（L326–L332）
- **问题描述**：`#legacy { grid-template-columns: repeat(5, 1fr) }` 的 `1fr` 受 `minmax(auto, 1fr)` 影响，被 `white-space: nowrap` 的描述撑成不等宽（实测 5 个 `.desc` 宽 **149 / 149 / 252 / 188 / 149**）；`.legacy-buy` 绝对定位 `right: 3px; top: 3px`，描述只留 `padding-right: 48px`，按钮实际宽度超过预留，盖住“资金 **+1500**”“效率 **+10%**”“熬糖锅 **Lv.1**”尾部；所有 `.legacy-item .desc` 为 `font-size:12px; line-height:14px; overflow:hidden`，实测 `scrollHeight 15 / clientHeight 14`，每行底部固定裁 1px。
- **影响**：永久树是本作唯一跨局成长决策，5 条效果里 3 条读不全；玩家只能凭名称猜数值，直接抬高转生决策成本。
- **改进方向**：`.legacy-item { min-width: 0 }`；描述改 `white-space: normal`（两行）或 `text-overflow: ellipsis` + `title`；购买按钮改为卡片底部独立一行，或把 `padding-right` 加到按钮实测宽度（约 64px）；行高提到 18px。
- **验收**：1280 面板底部 5 张卡等宽；5 条描述完整显示或带省略号且 hover/长按可见全文；无 1px 裁字。
- **技能归因**：`better-typography`（nowrap、裁切、1px 行高的直接来源）。

#### A2 · 手机窄横屏：动作键压住商户，方向键压住甘蔗/角色脚下 — 高

- **位置 / 证据**：截图 `visual-review-assets/09-mobile-568.png`、`visual-review-assets/14-touch-merchant-crop.png`、`visual-review-assets/15-touch-cane-crop.png`；代码 `#touch-move` / `.tmove-btn` / `#touch-action`（L197–L230）、移动端定位 L398–L414
- **问题描述**：568×320 下画布铺满视口，两个 64×64 方向键落在 (12,316)/(84,316)，右侧 80×80 动作键落在 (476,230)；裁切里商户躯干、摊位下半部被动作键整块盖住，左方向键压住甘蔗基座与角色脚下。844×390 时画布 640×360 居中（x=102–742），动作键 x=752 才刚好避开——**只有 844 这一档不遮挡**，667/736/812/896 等常见横屏都会压到世界。
- **影响**：商户是唯一的卖货出口，被按钮吞掉后“按钮=卖货”的空间关联断了；甘蔗基座被压住时也影响“我该站哪”的判断。
- **改进方向**：控件位置按 `#game` 的 `getBoundingClientRect()` 反推，限制在画布左右黑边或画布下方；窄屏可缩小画布到 1.5× 并留控件带；实在要覆盖，至少把按钮底色调透明、加 1px 描边，不遮精灵主体。
- **验收**：568×320、667×375 截图中商户与甘蔗完整可见；所有触控热区 ≥44px 不变。
- **技能归因**：`emil-design-eng`（触控手感部分，边际收益）；具体遮挡坐标来自页面实测，不是技能直接产出。团队后续已把“动作键避让可交互对象”写入 `frontend-design` addendum（见 2.16.7）。

#### A3 · 手机面板单列 19 项，2741px 内容塞进 314px 视口 — 高

- **位置 / 证据**：截图 `visual-review-assets/07-mobile-panel-844.png`、`visual-review-assets/08-mobile-panel-bottom.png`；代码 `html.is-mobile.is-landscape .cols { grid-template-columns: 1fr }`（L443）、`html.is-mobile .item`（L463）
- **问题描述**：面板总内容高 **2741px**（19 项 × 82px + 新榨季/永久树/页脚），可视滚动区仅 **314px**，首屏只能看到 2.5 项；按 82px/项计算，从“身体改造”到“钻石糖架”要约 **7 屏**滚动。
- **影响**：升级是高频操作，每次都要长滚动；滚动中条目名与价格分离，比较成本高；844 的宽度容得下两列，单列把横向空间浪费掉了。
- **改进方向**：≥720px 宽用 2 列（`repeat(2, minmax(0,1fr))`），或把“身体改造 / 技能 / 工具”做成三个分段/标签页；条目内把“描述 + 效果”合并为一行，把 82px 压到 64px 左右。
- **验收**：844×390 首屏至少看到 6 个条目；从顶部滚到底 ≤3 屏。
- **技能归因**：未列入三技能直接归因；2741px/314px 等数字来自页面实测（报告明确标注为“通用经验/实测，非技能结论”）；信息架构层面可由 `frontend-design` / `game-ui-ux` 复核（`[推测]`）。

#### A4 · 常驻 HUD 与弹窗共用同一套“重边框 + 硬阴影”，首屏焦点被数据卡夺走 — 高

- **位置 / 证据**：截图 `visual-review-assets/01-desktop-1280.png`；代码 `#hud`（L104–L108）、`.sheet`（L260–L263）、`.dialog-card`（L349–L352）、`.offline-card`（L339）
- **问题描述**：HUD 在 1280×720 下是 **268×554**（占屏高 77%），4px 奶油边框 + `6px 6px 0` 黑阴影；面板 `.sheet` 是 4px + 10px 阴影，弹窗 4px + 8px 阴影——三层容器几乎同权。首屏里最亮、最重、最规整的矩形是右上数据卡，而不是甘蔗、人物或流水线。
- **影响**：玩家第一眼读到 14 行数字，游戏“黄昏工厂 + 砍蔗流水线”主张被压到背景；UI 的 3–4px 边框与世界的 1px ink 描边是两套语言，像“网页控件贴在像素画上”。
- **改进方向**：常驻 HUD 降为 2px 边框、去掉硬阴影或降到 3px，只保留 4 行核心（金币/渣堆/背包/速率），其余折叠进“数据”；弹窗保留重边框拉开层级；更进一步可把 HUD 做成世界里的木牌/铁牌（与商户摊位同材质），让 UI 借用美术语言。
- **验收**：1280 首屏第一眼落在角色/甘蔗；HUD 视觉重量低于任何弹窗；缩到 268 宽仍能读。
- **技能归因**：`frontend-design`（容器语言/层级/首屏焦点；“同一套容器 recipe 重复 6 次”的检查判断由它促成）。

#### A5 · 字号 9 档，5 档不在 12px 像素网格上；外框还按 1.125/1.5 缩放 — 中

- **位置 / 证据**：截图 `visual-review-assets/07-mobile-panel-844.png`（14px 说明行偏虚）、`visual-review-assets/11-desktop-1440.png`（`matrix(1.125)`）；`font.css` 首行注明“Fusion Pixel **12px** 子集”；`index.html` 字号统计 12(40)/14(27)/16(7)/18(11)/20(6)/22(1)/24(16)/30(1)/36(3)（报告未给具体行号）
- **问题描述**：12/24/36 是 1×/2×/3×，清晰；14(1.167×)/16(1.33×)/20(1.67×)/22(1.83×) 是小数倍，18(1.5×) 与 30(2.5×) 是半像素倍，重采样最明显。桌面舞台在 1440 下整体 `scale(1.125)`、1920 下 `scale(1.5)`，连 12/24 也会被二次重采样。
- **影响**：像素字边缘出现灰边、竖笔粗细不均，手机面板 14px 说明文字与 18px 条目标题最明显；像素风格可信度被削弱。
- **改进方向**：字号收敛到 12/24/36（必要时 48），手机用 24/12 两档；桌面舞台按整数倍缩放（1×/2×）并居中留黑边，或把舞台按 2× 设计、显示时 0.5 缩放。
- **验收**：1280、1440、1920 三档截图里标题与条目名竖笔无灰边；手机面板 14px 文本消失（并入 12 或 24）。
- **技能归因**：`better-typography`（12px 网格与字号档位）；报告注明其模块化音阶（1.25 比例）不适用于像素字体，实际改用“整数倍网格”判断，这一适配后续已写入 `better-typography` 团队 addendum（见 2.16.7）。

#### A6 · 行高与字号脱节：标题被自己的行高裁掉上边框 — 中

- **位置 / 证据**：截图 `visual-review-assets/13-title-crop.png`；代码 `#title`（L46–L50）
- **问题描述**：`#title b { font-size:24px; line-height:20px }`，实测字形框 `(18,0,120,32)`、容器 `(8,4,140,29)`——文字向上溢出 4px，正好盖住 2px 上边框并贴到屏幕顶。另有 `.item .name 24/25`（1.04）、`.item .desc 12/15`（1.25）、`.hud .sub 12/16`（1.33）等紧行高。
- **影响**：左上角标题看起来“被削顶”“贴边”，是首屏最容易被注意到的瑕疵；12px 中文在 1.25 行高下，下一行几乎贴住上一行字脚。
- **改进方向**：标题容器加 4px 上内边距或 `line-height:28px`；正文说明统一 12/18（1.5），24px 名称行高 30；永久树描述单独修（见 A1）。
- **验收**：标题四边完整、距屏幕顶 ≥6px；所有 12px 说明行行高 ≥18px。
- **技能归因**：`better-typography`（行高/标题溢出）。

#### A7 · 对比度两处踩线：禁用价格 2.02:1、12px 次要文字 4.08:1 — 中

- **位置 / 证据**：截图 `visual-review-assets/02-panel-1280.png` 左侧价格列、`visual-review-assets/05-offline-1280.png` 右侧 HUD 小字；代码 `.buy:disabled`（L298）、`#hud .sub`（L120）、`:root --muted #8a7aa8`（L12）
- **问题描述**：开局 0 金币时所有购买按钮禁用，价格用 `#8a7aa8` 画在 `#5a4a78` 上，实测 **2.02:1**，截图里 20/30/35 几乎糊成背景；HUD 的“近 N 秒实测 · 理论上限”、行情、存档状态用 12px `#8a7aa8` 画在 `#2a1c3d` 上，实测 **4.08:1**，低于 AA 的 4.5。
- **影响**：新手第一屏最需要读的“价格/差距”和“速率解释”恰恰最难读；报告说明这不是合规问题（禁用态有豁免），而是可读性问题。
- **改进方向**：禁用态只降按钮背景与边框，价格保持 `--cream`/`--coin`；或把差价用红/绿标出；`--muted` 提到约 `#a292c0`（对 panel 约 5.2:1），或把 HUD 解释行从 12px 提到 14px。
- **验收**：禁用价格在 100% 截图里可直接读出；HUD 小字对比 ≥4.5:1。
- **技能归因**：`better-typography`（可读性分析部分）；2.02:1 / 4.08:1 等数值来自页面实测。

#### A8 · 结算/离线弹窗正文 12px，标题 30/36px，桌面比手机还小 — 中

- **位置 / 证据**：截图 `visual-review-assets/04-settlement-1280.png`、`visual-review-assets/05-offline-1280.png`；代码 `.dialog-title`（L353）、`.dialog-body`（L354）、`#offline-text`（L341）、移动端覆盖 L518/L528
- **问题描述**：桌面结算正文 12px/20px，标题 30px/36px；离线正文 12px，标题 36px——3:1 的跳档，中间没有 16–18px。移动端反而把正文提到 14px（`html.is-mobile .dialog-body`、`#offline-text`），于是 1280 桌面成了全场最小正文。
- **影响**：结算页是“获得/失去/保留”的关键决策信息，12px 读起来像脚注；离线收益也用同样小字，用户容易直接点“收下”而不理解规则。
- **改进方向**：桌面正文 14–16px/22–24，标题降到 24–30；移动端保持 14–16；`dlg-summary` 的值 24px 可保留。
- **验收**：1280 结算页正文在 1 米外可读；标题/正文比例 ≤2:1。
- **技能归因**：`better-typography`（弹窗字号比例）。

#### A9 · 工具列表 300px 内嵌滚动，静止看不到滚动条，滚到边界切半行 — 中

- **位置 / 证据**：截图 `visual-review-assets/03-panel-tools-scroll.png`、`visual-review-assets/02-panel-1280.png` 右下；代码 `#tools`（L275）、`.sheet-body`（L272）
- **问题描述**：`#tools { max-height:300px; overflow-y:auto }`，内容实测 **1055px**，一次只显示 4 项；`scrollbar-width: thin` 在静止时不出现，玩家看不到“还有 8 项”；滚到底时顶部“黄金糖架”整行被切成半行，看起来像渲染坏了。整张面板本身不滚动，滚轮落在工具区才生效。
- **影响**：工具是中期核心内容，隐藏 2/3 且无提示，容易让玩家以为只有 4 个；半行裁切是明显的粗糙感。
- **改进方向**：取消内滚动，让 `.sheet` 整体滚动（移动端已经这么做）；或保留内滚动但加“还有 N 项”计数、上下渐隐、`scroll-snap` 对齐到条目边界。
- **验收**：任何滚动位置都不出现半行；静止时能看出可滚动。
- **技能归因**：`emil-design-eng`（滚动可发现性）。

#### A10 · 手机 HUD：chip 无分隔、速率项无标签、还压住画布顶部 — 中

- **位置 / 证据**：截图 `visual-review-assets/06-mobile-844.png`、`visual-review-assets/09-mobile-568.png`；代码 `#hud-mobile` / `.hchip`（L158–L169）、L595
- **问题描述**：844 下 6 个 chip 连成一串：“2.45万 渣堆 0/90 背包 0/90 渣价 2.58 甘蔗 728/800 **852 /分** 改造”。速率 chip 是“值 + `/分`”，标签在数值后面，且没有“速率”二字；其余 chip 也没有分隔线/间距分组（gap 6px）。HUD 位于 `top:6; height:44`，画布从 y=15 开始，**HUD 直接压在画布顶部 35px**；568 下 HUD 左缘 x=139 正好切到甘蔗梢。
- **影响**：扫读时“728/800 852/分”会读成一个数；顶部被压住后，甘蔗梢这个“资源还很多”的视觉信号被削弱。
- **改进方向**：速率改成“速率 852/分”（标签前置）或加分隔符；HUD 移出画布（画布下移或在顶部预留 44px），或让 HUD 半透明不遮精灵；窄屏按优先级折叠（保留已有逻辑）。
- **验收**：844 下 6 个 chip 可一眼分组；568 下甘蔗梢完整可见。
- **技能归因**：`better-typography`（标签与数值配对）+ `frontend-design`（HUD 信息组织）。

#### A11 · “已满级”印章旋转 4°，像素字被重采样，权重还高过条目效果 — 低

- **位置 / 证据**：截图 `visual-review-assets/02-panel-1280.png` 右上/右下；代码 `.stamp`（L299）、`.legacy-item .stamp`（L332）
- **问题描述**：`.stamp { font-size:24px; transform: rotate(-4deg) }`，24px 像素字旋转后每个字形都被抗锯齿重采样，和周围 24px 轴对齐文字比明显发虚；同时 3 个 24px 印章在面板里几乎和条目标题同权，第一眼先看到“已满级”而不是效果数值。
- **影响**：像素风最忌非整数旋转；状态标签抢焦点，降低“效果 → 价格”的扫读效率。
- **改进方向**：印章改为轴对齐 + 1–2px 错位模拟盖章；字号降到 12/18；或改成右上角小 `MAX` 角标。
- **验收**：1280 截图印章边缘与正文一样锐利；印章不再是最亮元素。
- **技能归因**：`emil-design-eng`（印章细节）。

#### A12 · 按压/动效语言不统一：确认按钮无按下态，闪烁 2Hz 无 reduced-motion — 低

- **位置 / 证据**：截图 `visual-review-assets/02-panel-1280.png`（`.buy` 按下位移成立）、`visual-review-assets/04-settlement-1280.png`（“开始新榨季”无按下态）；代码 `.buy:active`（L297）、`#btn-panel:active`（L175）、`.tmove-btn.pressed`（L213）、`#touch-action.pressed`（L227）vs `.dialog-btn`（L356–L361，无 `:active`）、`.st-close`（L75–L79）、`#btn-reset`（L97–L101）、`.sheet-head button`（L267–L271）；动画 L61/L63/L116/L155/L165
- **问题描述**：购买、方向键、动作键都有“下沉 5px + 去阴影”的像素手感，但弹窗主按钮、关闭、重置、导出/导入/保存都没有按下态；toast 进入用 `steps(3)`、退出用 0.3s 平滑透明度；满堆 `blinkred` 是 500ms infinite（2Hz 全亮度闪烁）；全站没有 `prefers-reduced-motion` 兜底。
- **影响**：最重要的“确认转生/开始新榨季/收下”手感反而比买升级弱；2Hz 循环闪烁对光敏感用户不友好，且与“步进动画”的像素语言不一致。
- **改进方向**：统一 `:active { transform: translateY(2px); box-shadow:none }`；toast 进出都用 `steps`；满堆改为描边闪烁或 1s 呼吸；加 `@media (prefers-reduced-motion: reduce) { animation: none }`。
- **验收**：键盘/鼠标/触摸下所有可点元素都有同一套按下反馈；开启减少动态后无循环动画。
- **技能归因**：`emil-design-eng`（按压一致性、动效、reduced-motion）。

### 2.16.4 三个审美技能的实际作用（报告归因原文摘要）

| 技能 | 报告列出的直接产出 | 报告评价 |
| --- | --- | --- |
| `better-typography` | A1（nowrap/裁切/1px 行高）、A5（12px 网格与字号档位）、A6（行高/标题溢出）、A8（弹窗字号比例）、A10（标签与数值配对）、A7 的可读性部分 | **帮助最大**：把“看起来挤”推进到“12px 网格 + 14/15px 行高 + nowrap 撑列”的可验证结论；但其模块化音阶（1.25 比例）不适用于像素字体，评审改用“整数倍网格”判断（对应 2.16.7 的 addendum） |
| `frontend-design` | A4（容器语言/层级/首屏焦点）、A10（HUD 信息组织）、整体“像不像模板”的结论与配色评估 | **中等**：提供“设计主张—层级—模板感”检查框架，A4 的“同一套容器 recipe 重复 6 次”由它促成；具体到像素游戏仍要靠美术与实测，不能只靠它 |
| `emil-design-eng` | A12（按压一致性/动效/reduced-motion）、A11（印章细节）、A9（滚动可发现性）、A2 的触控手感部分 | **边际收益最小**：项目按压缩放已做对，能改的多是低优先级细节；最大价值是确认“按压手感是优点”并指出弹窗按钮缺口 |

**非技能结论（页面实测）**：A2 的遮挡坐标、A3 的 2741px/314px、A1 的 149/252px 列宽与 1px 裁切、A7 的对比度数值、1440/1920 的 `matrix(1.125)/1.5` 均来自页面实测，不是技能文本直接给出。

### 2.16.5 做得好的地方（报告列为非问题，应保留）

- 世界层有明确主张：黄昏紫粉渐变 + 工厂剪影 + 糖厂摊位，47 色板统一；角色、甘蔗、渣堆、糖锅的 1px ink 描边与右上受光一致，不是模板拼的。
- 首屏引导强：角色头顶 `SPACE` 提示牌是全屏最清楚交互信号；底部 4 条键位提示克制、可扫读。
- 移动端动作键文案“啃 / 按住”“走近目标”比纯图标易懂；44px 热区达标。
- 按压手感：`.buy` 的 `translateY(5px)` + 去阴影、方向键 `pressed` 反色是正确的像素游戏手感，应保留并推广。
- 弹窗结构：结算页“获得/失去/保留”分色标题与摘要三宫格信息清楚；移动端单列滚动容器处理正确。

### 2.16.6 未覆盖 / 待确认（报告原列）

- 真机刘海、圆角、安全区（`env(safe-area-inset-*)`）未验证；headless 下 inset 均为 0。
- 未验证 120Hz/低端机帧率、WebGL 降级、音频；未做长时游玩后的 HUD 变化（满堆闪烁、toast 叠加）动态观察。
- 键盘焦点环：代码里没有 `:focus-visible` 自定义样式；本次未能稳定截到键盘焦点态（Tab 在游戏里是开关面板），**待确认**是否与像素 UI 冲突。
- 文案表中“满载(减速 40%”这类括号/箭头混排是否缺右括号属内容校对，未列为视觉问题（**待文案确认**）。
- 本节跟踪状态：12 条发现均已回填明细；**各条修复/复测状态尚未记录**，建议按高（A1–A4）→ 中（A5–A10）→ 低（A11–A12）排期并逐条回填结果。

### 2.16.7 写回记录（原仓库与哈希）与后续动作

| 技能 | 原始来源仓库 / 技能路径 / HEAD | 原始包与 SHA-256 | 已做改动 | 未改动 |
| --- | --- | --- | --- | --- |
| `better-typography` | `https://github.com/jakubkrehel/skills` · `skills/better-typography` · HEAD `f8457b0f6c786ae1342d20ecd85ef8e332d652a2` | `aesthetic-skills/better-typography.zip` · SHA-256 `98b1f64076e60077890e89d7f64b439c0549d216a05bafe8ae547c8e575853ab` | ① `SKILL.md` 末尾追加 `## 团队适配说明（Team Addendum，2026-12-17）`（像素字体场景，依据 5 条典型发现：文字裁切、网格不对齐、行高、弹窗字号、标签配对）；② 新增 `TEAM-CHANGES.md` | `SKILL.md` 原有正文与 frontmatter（`name`/`description` 原样）、`LICENSE`、其余附属文件（`agents/openai.yaml` 与各参考 md） |
| `frontend-design` | `https://github.com/anthropics/skills` · `skills/frontend-design` · HEAD `c82f95bc9d46711013adb11f692bcd915f559ce0` | `aesthetic-skills/frontend-design.zip` · SHA-256 `382ad77f9aa3b940d11a84d7441c9af4920f7e7b4d464a0231dee254c32b6ae9` | ① `SKILL.md` 末尾追加 `## 团队适配说明（Team Addendum，2026-12-17）`（游戏 HUD / 横屏小屏场景，依据 3 条典型发现：HUD 权重与安全区、动作键与卡片遮挡、小屏可读与可点性）；② 新增 `TEAM-CHANGES.md` | `SKILL.md` 原有正文与 frontmatter、`LICENSE.txt` |
| `emil-design-eng` | `https://github.com/emilkowalski/skills`（`[用户提供]`，未做原包哈希记录） | 无 TEAM-CHANGES / 无原始包哈希记录 | 无 | 原包全部未改 |

- 写回复核（`[已验证-本机]`）：`/data/user/skills/better-typography/SKILL.md` 与 `/data/user/skills/frontend-design/SKILL.md` 末尾均有 `## 团队适配说明（Team Addendum，2026-12-17）`，两目录均有 `TEAM-CHANGES.md`；共享补丁包 `patched-skills/better-typography.zip` SHA-256 `8325ec68037af6b46518d1502c789616dd0f65ba45e6486676161e31af82041e`、`patched-skills/frontend-design.zip` SHA-256 `c4d3b2ef4cc7efd894545712da6deaf9eccb708820cee61a20d8c5300a228bea`；`/data/user/skills/emil-design-eng/` 无 `TEAM-CHANGES.md`，共享 `patched-skills/` 无该包补丁。
- 可复用经验：团队适配不改原正文，只在 `SKILL.md` 末尾追加独立 addendum 并新增 `TEAM-CHANGES.md`（记录修改日期、原始仓库+路径+HEAD、原始包 SHA-256、追加范围、未改动清单）；共享目录保留补丁 ZIP 并记录其 SHA-256，便于升级上游时重放或回滚。
- 升级注意：重装或更新技能包会覆盖 `SKILL.md` 的团队 addendum；升级前先读 `TEAM-CHANGES.md`，升级后按记录重放并重新核对哈希。
- 待办：① 向开发/评审移交 2.16.2–2.16.3 的 12 条明细，按高→中→低排期修复并回填复测结果；② `emil-design-eng` 应在可交互菜单/按钮/动效场景单独验证，不能因本次静态快照排第 3 而低估；③ 团队 addendum 来自甘蔗单次试跑（像素字体 + 横屏小屏 HUD），迁移到贪吃蛇或其他项目时需重新验证适用性（`[推测]`）。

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
| 游戏技能截图比对（2.10）与游戏缺口（2.11） | 团队助理、策划、UI/UX、开发 | 用户后续游戏项目较多，需决定引入顺序与投入 | 先核实来源/许可证/代码执行风险，再按“高 4 条（Three.js UI、Three.js 玩法、游戏 UI 设计、像素精灵）+ G01–G03 自建脚本”排序；低优先级的 Unity/Godot/片头视频暂缓 |
| 已安装技能（2.12）、候选池与风险结论（2.13） | 团队助理、策划、UI/UX、开发、评审 | v3 已装 7 个技能需落地；候选池决定后续引入；Unity 许可、小游戏发布、`npx skills find` 空返回、榜单刷量四类风险需全队知晓 | 先安排 `game-ui-ux`/`game-feel`/`audio-design`/`create-game-assets`/`threejs-*` 对照甘蔗与贪吃蛇补缺口（先补装 Pillow 10–13）；候选池按“高→中→低”用 `find-skills` + skills.sh 检索接口核验；Unity 技能仅限 Unity 项目且不得当开源分发；微信/抖音小游戏发布流程自建；不以 `npx skills find` 空输出判断无技能 |
| 按品类的专项技能（2.14：9 已装 / 11 储备 / 品类缺口与风险） | 团队助理、策划、开发、评审 | v4 新增 9 个品类技能可直接用于策划与评审；储备 11 个涉及 LGPL-3.0/Unity/Roblox 许可边界；增量放置与多人联机存在明确缺口 | 策划/评审用已装品类技能做设计检查表（卡牌/塔防/视觉小说/解谜/平台跳跃/RPG/生存模拟/FPS）；增量放置先用甘蔗经验自建清单；储备技能按引擎匹配与版本基准核对后再考虑安装，LGPL 脚本进入闭源游戏前评估义务，Unity 技能仅限 Unity 项目 |
| 审美与设计评审技能（2.15）与真实试跑写回（2.16，v6 已回填 12 条明细） | 团队助理、UI/UX、开发、评审、视觉评审师 | v5 已装 3 个设计评审技能；v6 已按报告回填甘蔗 P0 快照 12 条发现（A1–A12：4 高 / 6 中 / 2 低，含截图相对路径、代码行、影响、改进、验收与技能归因）和三技能归因、两包写回记录；7 个备选待评估，2 个已剔除 | 开发/评审按 2.16.2–2.16.3 按高→中→低修 A1–A4 优先并回填复测；UI/UX 与评审按“`frontend-design` 定方向 → `better-typography` 修排印（像素字体用团队 addendum）→ `emil-design-eng` 磨交互”取用；截图以相对路径引用，来源绝对目录见 2.16.1；备选按 2.13 口径先核许可证；升级技能时按 `TEAM-CHANGES.md` 重放 addendum |
| 技能库存缺口（2.1-2.16） | 团队助理 | 决定是否引入/自建技能 | 优先自建零成本脚本：trending 对账、存档迁移回放、数值仿真；再评估外部技能 |

---

## 附：本次核查用到的关键命令与结果

- 目录与文件行数：`find`、`wc -l` 确认 gameboy `index.html` 796 行；sugarcane `src/` 7 文件共 2,849 行 + `tools/make-font.py` 49 行，提交 `7acc469` 15 文件 8,110 行。
- Git：三仓库 `git log --all --graph --stat` 均仅 1 个 grafted 提交；`.git/shallow` 均存在；工作区均干净，当前分支 `trae/agent-*` 与 `main` 同点。
- trending 交叉校验（Python）：4 条索引链接相对 `trending/` 均不存在；`2026-11-28.md` 2 处 `+-N` 对应 JSON 负 `starsInPeriod`；月榜 `python` 分节 17 行，其中 `TauricResearch/TradingAgents` 在 JSON 中为 `typescript`；月榜 JSON 语言分布 css 1 / javascript 2 / python 16 / typescript 7 / rust 2 / go 21。
- 运行时：Node v22.23.4、npm 10.9.9、`/usr/bin/gh`、`/usr/local/bin/lark-cli` 存在；`obsidian` 命令不存在；Python 缺 `fontTools`；`node:test` 可用；sugarcane 无 `node_modules`。
- 插件目录：`/data/user/plugins/trae-remote-official/` 下 8 个插件：`all-in-one-media-notes`、`codex-obsidian`、`dev-skills`、`github`、`lark`、`pdf-monster`、`separateweb-capture`、`zhihu-cli-skill`。
- v2 截图读取：用 `ffmpeg` 对附件截图裁切放大（原图 1080×2400），逐行读取 10 条技能名、中文说明与右侧数字；第 4、5 行数字被头像浮层遮挡，第 6 行受水印影响读作 5,043（存疑）。截图技能未做外部联网核实；第一部分台账文本与 v1 完全一致（只在第二部分及清单/附录做增量）。
- v3 核查：`python3 -c "import PIL"` 报 `ModuleNotFoundError: No module named 'PIL'`，确认本机未装 Pillow（`create-game-assets` 脚本需 Pillow 10–13，使用前需补装）；第一部分台账与 v1/v2 逐字节一致；v3 新增/更新的技能条目、候选池、风险结论均来自用户本轮提供信息与当前会话 Skill 列表，未联网复核源仓库。
- v4 核查：第一部分台账与 v1/v2/v3 逐字节一致；新增 2.14 的 9 个已装品类技能（名称与品类标签均与当前会话 Skill 列表一致）、11 个储备技能、许可证/安装量/提交时间与风险结论来自用户本轮提供信息（`[用户确认]`），未联网复核仓库与安装包。
- v5 核查：第一部分台账与 v1–v4 逐字节一致；本机确认 `/data/user/skills/{frontend-design,better-typography,emil-design-eng}` 存在，LICENSE 头部分别为 Apache-2.0、MIT、MIT；`better-typography` 与 `frontend-design` 的 `SKILL.md` addendum、`TEAM-CHANGES.md` 及共享目录 `patched-skills/*.zip` 均存在并已核对 SHA-256（`8325ec68…041e`、`c4d3b2ef…8bea`）；`emil-design-eng` 无 `TEAM-CHANGES.md`、无补丁包；12 条发现的逐条原文未在共享目录/工作区找到，仅登记用户提供的总数、分级（4/6/2）、排序与归因。
- v6 核查：已读取报告 `/trae/shared/agv2_3a06024aaa4114844bbe02b2a21fed30672cc931/visual-review/视觉评审-甘蔗流水线-P0.md`，正文实际为 **12 条发现（A1–A12：高 4 / 中 6 / 低 2）**，已逐条回填 12 条；截图目录 `.../visual-review/visual-review-assets/` 共 15 张 PNG，报告引用的文件全部存在；报告内代码行号指向 `sugarcane-p0-final/index.html`（P0 快照），未改动任何产品代码或评审文件；第一部分台账与 v1–v5 逐字节一致，2.15 文本与 v5 完全一致（脚本校验）。
