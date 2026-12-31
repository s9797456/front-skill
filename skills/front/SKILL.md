---
name: front
description: Lattice · 格物协作——新拟态主义（Neumorphism）团队协作管理平台设计语言。浅色纯净白 / 温润灰、苹果蓝 #007AFF、活力橙 #FF9500；暗色保持黑色和金色 #D3B37B；暖外阴影 + 冷内阴影双重阴影与高光、磨砂颗粒、立体卡片网格、弹性动画与指针涟漪。用于生成、改版或评审 Web UI、企业级管理系统（ERP/CRM/MES/WMS/OA/HR/财务/资产/质检）、个人 HTML 操作脚本（迁移/改名/清理/导入导出）、团队协作台、字段内容项与权重、响应式字段预算。触发词：/front、front、Lattice、格物协作、新拟态、neumorphism、企业管理系统、后台台账、操作脚本、迁移控制台、字段权重。
whenToUse: 当用户要求设计、实现、改版或评审 Web 界面、组件、企业管理系统、后台台账、个人 HTML 操作脚本、工作台/协作平台、仪表盘、字段内容项与权重、响应式适配或交互动效时使用；用户提到 /front、Lattice、格物协作、新拟态或业务字段权重时优先加载。
---

# front · Lattice · 格物协作 · 新拟态主义

**Design system:** Lattice · 格物协作 — neumorphism. Light: Apple white × Apple blue; dark: Black & Gold.
**Reference demo:** `demo/lattice.html` — a single-file, self-contained Lattice workspace (open in a browser).
**Package contents:** `SKILL.md` · `reference/FIELD-CONTENT-ITEMS.md` · `reference/FIELD-WEIGHTS.md` · `reference/lattice.css` · `demo/lattice.html`.
**先读源，再写代码。** 本 skill 以 Lattice 新拟态为唯一设计语言。

## 先读源

Read in this order:
- `SKILL.md` — this design contract, tokens, components, motion, and field rules.
- `reference/FIELD-CONTENT-ITEMS.md` — the universal field content-item dictionary.
- `reference/FIELD-WEIGHTS.md` — weights, page-function modifiers, responsive field budget, and examples.
- `reference/lattice.css` — complete token source, component classes, and keyframes (reference; not compiled standalone).
- `demo/lattice.html` — the built Lattice workspace, including the Black & Gold dark theme.
- Original stack: React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + lucide-react + Vite 8. This package ships the built demo and reference CSS; no source build is required.

## 🎨 设计理念（Neumorphism）

- **拟态设计美学**：模拟真实材质，创造触手可及的数字体验。
- **柔和立体感**：精细的阴影和高光造自然深度——外凸与内凹是信息层级，不是装饰。
- **苹果生态风格**：继承 iOS 的优雅、精致、克制。
- 每一层都有明确功能：raised = 可操作/浮起；inset = 被填入/当前选择/轨道；不要同时叠两种深度，不嵌套多层 raised 卡。
- 效果要轻，留白充足；不要为了“有阴影”而加阴影。**只做用户明确要求的视觉改动，不擅自添加未授权高亮/文案。**

## 🍎 Apple / Jobs 细节

- **Clarity：少即是多。** 每个 section 的 eyebrow 只留一个中文词：当前焦点 / 完成节奏 / 项目 / 任务 / 动态 / 团队 / 工作台；不再做英文+编号混排。使用 sans 12/600/.01em 的安静小标，不用 mono 工程感。
- **Deference：让内容先说话。** 阴影、环境光和装饰退后；一张卡一个 W5（见字段权重）。不为了「有设计」加说明、加线、加色。
- **Depth：深度的意义是层级。** raised=可操作，inset=填入/选择/轨道；同层不加第二层阴影；动效服务于状态，不做漂浮表演。
- **Reveal only in view：** `Reveal` 用 `whileInView` + `once:true` + `amount:.18`；初始 `opacity:0; translateY(18)`，0.6s `cubic-bezier(.22,1,.36,1)`，delay 0.05–0.28。不要一进页面就把全页播完；`prefers-reduced-motion` 时直接给 final state。
- **No flash：** `index.html` 的 `data-theme-boot` 内联脚本在首帧前读 `lattice-theme`，设置 `data-theme` / `colorScheme` 与 `meta theme-color`；dark 的 theme-color 必须是 #000000。`meta color-scheme: light dark`。
- **Preference guards：** `prefers-reduced-transparency: reduce` 时移除 backdrop blur 并用 `--card-grad`；`hover:none` 时不要卡住 hover 的位移/阴影；所有弹簧与 reveal 都过 reduced-motion。
- **Functional detail：** 任务圆环 24 视觉 / 44 命中，`role=checkbox` + `aria-checked`；关闭浮层归还焦点；滚动到 section 的 offset 92；`scrollbar-gutter:stable`；空态/危险操作写清对象与后果。
- **不造假：** 静态 HTML 只用真实控制；无真实数据的数字写 `—` 或空态；不要为了「看起来满」编字段或装饰。
- **验收：** 1920 容器 1600 / 主栏 1220 / h1 48 / h2 28（不放大）；375–2560 零横向溢出；字段预算按 640/1024 生效；scroll reveal 初始隐藏、滚动后 opacity 1。

## 🌈 色彩系统

**Light**
- 背景：`--bg #F0F0F0`；`--surface-solid #F4F4F5`；`--track-bg #E3E3E6`；`--ring-track #E4E5E8`
- 文字：`--ink #1D1D1F` / `--ink-2 #52525A` / `--ink-3 #6F6F77`
- 苹果蓝：`--accent #007AFF` / `--accent-ink #0062CC` / `--accent-soft rgba(0,122,255,.10)`
- 活力橙：`--warm #FF9500` / `--warm-ink #9A5300` / `--warm-soft rgba(255,149,0,.15)`
- 状态：`--success #34C759`（ink #1D8439，soft rgba(52,199,89,.14)）；`--danger #FF3B30`（ink #C4271E，soft rgba(255,59,48,.11)）
- `--focus #007AFF`，`--focus-soft rgba(0,122,255,.18)`；`--hairline rgba(60,60,67,.08)`；`--hairline-strong rgba(60,60,67,.14)`
- 渐变：`--card-grad linear-gradient(145deg,#FFFFFF 0%,#F0F0F0 100%)`；`--inset-grad linear-gradient(145deg,#E8E8EA 0%,#F8F8F9 100%)`；`--btn-grad linear-gradient(145deg,#FFFFFF 0%,#EFEFEF 100%)`；`--toolbar-bg linear-gradient(145deg,rgba(255,255,255,.88),rgba(236,236,238,.84))`
- tile：blue (#E5F1FF→#FFFFFF)，orange (#FFEFD8→#FFFFFF)，green (#E2F6E8→#FFFFFF)，145deg。
- 环境光：固定 `.ambient-bg` 两个 radial-gradient：右上蓝 10%、左下橙 8% + --bg；`.grain-overlay` 180px 噪点、soft-light、opacity .07（暗色 overlay .08）。
- 边缘：`--card-border rgba(255,255,255,.78)`，`--inset-border rgba(255,255,255,.55)`，`--edge-highlight rgba(255,255,255,.92)`。
- `--row-hover rgba(255,255,255,.56)`；`--row-active rgba(255,255,255,.82)`；scrim rgba(28,28,30,.26) / strong .34；tooltip-bg #1D1D1F / fg #FFFFFF。

**Dark `[data-theme="dark"]` — Black & Gold（保持黑金，不回蓝）**
- bg #000000；surface `--surface-solid` #1D1D1F；track #111113；ring-track #1D1D1F；ink #F5F5F7 / #A1A1A6 / #98989D；hairline 保持白色 7.5% / 13%。
- **唯一装饰色：金**。`--accent #D3B37B`、`--accent-ink #E7C893`、`--accent-soft rgba(211,179,123,.16)`、`--focus #D3B37B`、`--focus-soft rgba(211,179,123,.22)`、`--on-accent #17130B`。`--warm`/`--warm-ink`/`--warm-soft` 也归金色族（#D3B37B / #E7C893 / rgba(...,.12)）；**dark 不得出现 #007AFF、#4DA3FF、#6BB6FF、#6CC0FF 等蓝色强调**。
- 语义状态是唯一例外：success #34C759 / ink #5CE07A，danger #FF3B30 / ink #FF8078，只用于状态点、状态 chip 与危险动作，不拿来做装饰。
- 暗色 card grad 145deg #26282B→#161719；inset #0B0B0C→#1F2022；btn #2C2C2E→#1D1D1F；toolbar rgba(42,40,35,.88)→rgba(20,20,18,.86)。
- 暗色 ambient：`--ambient-1 rgba(211,179,123,.10)`，`--ambient-2 rgba(211,179,123,.06)`；`--ring-grad-a #D3B37B` / `--ring-grad-b #F0D39D`；`--bar-idle-top rgba(211,179,123,.48)` / bottom .14；tile-blue/orange 用暗金/铜色渐变。
- 暗色 accent gradients 用 token：`--accent-grad linear-gradient(180deg,#F2DBB0 0%,#D3B37B 56%,#B58E51 100%)`（145deg/check/bar/progress 同族）；浅色原有蓝渐变也必须经 `var(--accent-grad-*)` 消费，不能在 dark 保留蓝色字面量。所有 `rgba(0,122,255,x)` 等亮色阴影在样式里改 `color-mix(in srgb,var(--accent) x%,transparent)`，使其在 dark 自动跟金走。`text-white` on accent 在 dark 改 `var(--on-accent)` (#17130B)。
- 暗色阴影用深黑 + 极淡白，暖冷方向保留；不要把亮色阴影照搬暗色。

## ✨ 新拟态特效 · 双重阴影

**Light tokens**
- `--shadow-raised: 11px 11px 26px rgba(162,152,142,.33), -10px -10px 24px rgba(255,255,255,.96)`
- `--shadow-raised-hover: 16px 18px 36px rgba(158,146,134,.35), -12px -12px 28px rgba(255,255,255,1)`
- `--shadow-raised-sm: 6px 6px 14px rgba(162,152,142,.24), -6px -6px 14px rgba(255,255,255,.96)`
- `--shadow-raised-xs: 3px 3px 8px rgba(162,152,142,.24), -3px -3px 8px rgba(255,255,255,.95)`
- `--shadow-inset: inset 4px 4px 9px rgba(147,162,182,.34), inset -4px -4px 9px rgba(255,255,255,.95)`
- `--shadow-inset-soft: inset 2px 2px 5px rgba(147,162,182,.28), inset -2px -2px 5px rgba(255,255,255,.92)`
- **外阴影暖、内阴影冷**；每个 raised 还要 `inset 0 1px 0 var(--edge-highlight)` 当边缘高光。
- 暗色：raised 12px 12px 26px rgba(0,0,0,.52), -8px -8px 20px rgba(255,255,255,.045)；inset 4px 4px 9px rgba(0,0,0,.56), -3px -3px 8px rgba(255,255,255,.055)。完整 token 看 `reference/lattice.css`。

**语义类（全部在 @layer components）**

| 类 | 用法 |
|---|---|
| `.neu-card` | 圆角 30/28，`--card-grad`，1px card-border，shadow-raised + 高光；`.neu-lift:hover` 上浮 4px 并换 hover shadow |
| `.neu-toolbar` | h62，圆角24，`--toolbar-bg` + backdrop blur(20px) saturate(160%)；滚动时用 toolbar-veil（上缘渐隐 mask + blur 16） |
| `.neu-inset` | 内凹表面：`--inset-grad` + inset-border + shadow-inset；输入搜索、筛选组、active nav、input、轨道用 |
| `.neu-button` | 44px 高，pill，18px padding，13px/600，白→灰按钮渐变，raised-xs + 高光；hover -1.5px，active scale .975 + inset-soft。sm 38/14/12.5 |
| `.primary-btn` | 46px 高 pill；浅色 180deg 渐变 #1B8BFF→#007AFF→#0068DE（dark 用 `--accent-grad` 金），外阴影 + 白内高光 + 深底，hover 上浮/亮度 1.04，active .97 内凹 |
| `.neu-icon-btn` | 44×44 圆钮，icon 18–19，raised-xs；active scale .95 + inset |
| `.fab` | 58 高蓝渐层胶囊，hover 上浮 -3；**hover/focus 时展开隐藏文字 max-width 92px，Plus 旋转 90°**（300ms ease-out） |
| `.neu-input` | 48 高，圆角16，inset-grad + inset-soft，14.5/500；focus 内凹 + 2px focus 环 + 5px focus-soft |
| `.nav-item` | 46 高圆角16，gap12/px14，14/500；active 用 inset 深度 + accent-ink 600；count 内凹 22；eyebrow 用 sans 12/600、letter-spacing .01em |
| `.badge` 26 · `.status-chip` 24 · `.kbd` 22 | 立体胶囊；状态色 soft 底 + ink 字；kbd 内凹；`.live-dot` 6px + ping-soft 2.4s |
| `.icon-tile` 46（sm42） | 圆角16（sm14），blue/orange/green 渐变底；hypa 悬停 -1px rotate -3° scale 1.03 |
| `.task-row` | 圆角18；hover 才显示 raised-sm + border + row-hover；`.check-idle` 内凹圆环，`.check-done` 蓝渐变 + 弹簧勾；`.highlight-ring` 2.2s ring-pulse |
| `.chart-tip` | 仅 hover/focus-visible 显形（opacity/translate 180ms）；`.bar-idle` 蓝上下渐隐，`.bar-today` 蓝渐变+shadow；progress ring/bar 用弹簧 |
| `.ripple-ink` | pointerdown 的涟漪：绝对定位圆形、scale(0)→1、opacity.6→0，620ms; `useRipple` 每次尺寸 max(w,h)*2.2、680ms 清理 |

**边界规则**
- 外凸里不加第二层嵌套卡片；大面积区域用 raised（card 30）框架，内部用 inset 控件；控件不堆两层阴影。
- 文本、徽章、小图标保持轻量，优先色/形，不滥用阴影。
- `--shadow-raised-hover` 只在可交互的 hover/focus-within；静态 card 只有 raised。
- 圆角：30 面板、28 卡片、24 toolbar/dialog、18 task row、16 input/nav/icon-tile、14 small tile、10 inner square、pill 999。
- 图标用 lucide-react（18–22px 常态，16 小按钮），不用 emoji；头像用渐变首字（monogram），离线不依赖图片。
- 不用外链图片/字体；字体是系统栈（SF Pro Display/Text + PingFang SC…；mono=SF Mono/ui-monospace…），不引入新字体文件。

## 🎯 交互与动效（Framer Motion）

- **时长感**：hover/状态 0.2–0.3s；组件移动用 `cubic-bezier(0.22, 1, 0.36, 1)`；更轻的用 ease-out。弹簧参数见下。
- **按压反馈**：`.neu-button:active` translateY0 + scale .975 + inset-soft；primary .97；icon .95；FAB .955；卡片按压不是全卡缩放而是内层按钮/圆环。
- **悬停**：cards lift -4px + raised-hover；buttons -1.5px；nav hover row-hover + raised-xs；icon tile rotate -3/scale1.03；FAB 展开文字、Plus 转 90°。
- **焦点**：`:where(button,a,[tabindex]):focus-visible { outline:2px solid var(--focus); outline-offset:3px }`；input focus 2px focus + 5px focus-soft 环。
- **Ripple**：`useRipple` pointerdown：size=max(w,h)*2.2，以点击点为圆心，`.ripple-ink` 620ms cubic-bezier(.22,1,.36,1)；白色用于 primary/FAB，其他用 focus-soft。
- **弹簧**：filter pill `layoutId` spring 420/34；priority/due pill 460/36；check 560/22；sidebar drawer 380/36；toast 420/30；progress bar 110/22；progress ring 70/18 delay .2；7天柱 95/18。数字不用弹簧乱跳。
- **弹窗**：TaskModal backdrop 0.2s opacity；内容 y26/scale.97 → 0/1，0.3s cubic-bezier(.22,1,.36,1)；CommandPalette y-14/scale .97→1，0.26s；Toast y16/scale .95→1 弹簧 420/30；theme icon rotate -70→0 0.22s。
- **列表**：Task 入 opacity0+y8→1 / spring；出 x-12 0.16s；Activity 新项 y-8→0 .28s；filter 切换 AnimatePresence popLayout；Check 完成后外圈 scale .8→2.15 fade .55s，勾 spring 560/22。
- **Reveal**：IntersectionObserver 类 `Reveal` 起始 opacity0 y18 → 1/0，0.6s 同缓动，delay 0.05–0.28 按索引递增，进入视野一次。
- **高亮**：命令搜索/新建后滚到目标并设 2.2s `.highlight-ring`（box-shadow 0→3→12px 蓝扩闪）。
- **reduced-motion**：`MotionConfig reducedMotion="user"` + `useReducedMotion`；CSS `@media (prefers-reduced-motion: reduce)` 把 animation/transition 压到 .01ms 且 iteration 1，scroll-behavior auto；关闭 y/scale/rotate 只留 opacity。
- 不要用 CSS transform transition 与 Framer Motion 的 inline transform 打架（`.neu-popover` 刻意不加 transition）。

## 📐 排版与布局

**字体**
- `--font-sans: "SF Pro Display","SF Pro Text",-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",sans-serif`
- `--font-mono: "SF Mono",ui-monospace,"JetBrains Mono",Menlo,monospace`
- body 16px / line-height 1.6；tabular-nums 用 `.tnum`；eyebrow sans 12/600/.01em（不再 mono/uppercase）。
- 关键字号（按信息级差，不是 4 档硬规则）：hero `clamp(2.15rem,5vw,3.4rem)`/1.08/-.045；focus 标题 clamp(1.6,2.6vw,2rem)/1.16/-.035；section h2 22/600/-.03；panel h2 19；card h3 18/600/-.025；成员名16；body小字14.5/14/13.5/13/12.5/12/11.5/11/10.5（按信息级差）；权重 500/600。
- 负字距用于大标题；短句、克制。

**骨架**
- `.app-root` min-h-dvh overflow-x-clip；z0 ambient-bg；z1 grain-overlay；内容 z10。
- 主容器：`max-w-7xl` 基准 1280；`xl` ≥1280 起上限 1440，`2xl` ≥1536 起 1600，≥2300 起 1760，`mx-auto flex gap-6 px-4 sm:px-6 xl:gap-8 xl:px-8`。
- 侧栏：`w-[236px] flex-none hidden xl:block`（2xl 起 260px）；内层 `.neu-card sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-[30px] p-4`。 <1280 用 `MobileDrawer`（fixed z60，scrim，左侧 spring380/36，焦点归还，Esc 关闭）。
- 顶栏：`header sticky top-0 z-30 pt-3 sm:pt-4` + toolbar veil + `.neu-toolbar` `h62 rounded-[24px] px-2.5 sm:px-3.5`。桌面显示面包屑 格物工作室 > 当前 section；<1280 显示 menu + logo；搜索 `neu-inset` h44，desktop min 280–330。右侧 theme、通知 badge。
- 各 section `scroll-mt-28` (112px)，`pt-14 sm:pt-16`，Overview `pt-8 sm:pt-10 xl:pt-12`；padding bottom footer `pb-28 pt-8 sm:pt-10`。
- Overview：greeting 区（日期 · 格物工作室 → h1 问候 → 今日到期摘要 → member avatar stack）→ `xl:grid-cols-12 gap-6`：Focus card `col-span-7`，Rhythm card `col-span-5`。
  - Focus：eyebrow「当前焦点」，项目名、描述、3 个统计、里程碑轨道 5 步、成员头像+「4 位成员协作中」、按钮「查看项目」。
  - Rhythm：eyebrow「完成节奏」，近7天完成 + 大数字 + 7 个柱，悬浮 tooltip，底部 3 统计。
- Projects：SectionHeading eyebrow「项目」 + 「活跃项目」 + 描述 + 右侧 inset「3 个活跃项目」；`grid gap-6 sm:grid-cols-2 lg:grid-cols-3`，卡片：icon tile + 状态 badge + 标题 + 描述 + 整体进度 number + 进度条 + members/due footer。
- Tasks：`xl:grid-cols-12`：任务 panel `col-span-7`，Activity `col-span-5`。任务 panel 头部 eyebrow「任务」、22px 团队任务 + 总数、inset 过滤 pill（全部/待办/已完成 + 计数，layoutId active pill）；列表 task-row 14px 文本 + 项目 meta、priority dot、截止、圆环勾选；底栏「点击圆环完成任务」；空态标题/描述/清除筛选。
- Activity：eyebrow「动态」、团队动态 + live-dot 实时、展开/收起，timeline 条目。
- Team：eyebrow「团队」，标题团队成员 + 描述 + 右侧 neu-button「邀请成员」；`grid gap-6 sm:grid-cols-2 lg:grid-cols-3`；每卡：avatar+姓名+我/状态 chip、岗位、当前专注、本周负荷 + 进度、状态 footer。
- Footer：Logo + Lattice · 格物协作 + 演示工作区 · 数据仅用于展示；快速搜索 ⌘K；© 2026 Lattice Studio。
- FAB 固定 `fixed bottom-5 right-5 z-40 sm:bottom-8 sm:right-8`；桌面 hover 才展开「新建任务」。
- breakpoints（Tailwind）：sm640 md768 lg1024 xl1280；sidebar 只在 xl 显示；移动优先；min-width 320；常用 `gap-6`、`px-4 sm:px-6 xl:px-8`。

### 宽屏桌面（1920）— 不要只把 1280 版原样居中放大

1920×1080 的原始问题：wrap 1280（左右各空 316）、main 948、hero 54.4、区块 pt64、gap32 → 像 150% 放大、内容少、没有呼吸感。

- 容器：`xl:max-w-[1440px]` → `2xl:max-w-[1600px]` → `@media (min-width:2300px){.max-w-7xl{max-width:1760px}}`（末尾 CSS，避免 Tailwind 任意 variant 的排序被 2xl 覆盖）。
- `2xl`（≥1536）：外层 px40、gap40、`aside 260px`、Overview pt64、其他 section pt96、卡片/12列 gap32。
- 字号回收：hero 54.4→48；SectionHeading 与 Focus h2 32→28；近 7 天大数字 38→34。不要放大字号。
- 1920 实测应得：wrap 1600（x156）、main 1220、侧栏260、hero 355×52/48px、focus 698、rhythm 490、3列 ~385；projects.top 805 仍在首屏。
- 防回归：375 / 600 / 768 / 1024 / 1280 / 1440 / 1536 / 1600 / 1920 / 2560 全部 scrollWidth ≤ clientWidth（实测 0 溢出）；2560 容器 1760、main 1380。
- 不要用整体 zoom/transform 缩放来糊弄宽屏；不用新增字体；不要把 1440 以下的布局改成更小。

## 🧮 通用字段内容项与权重（Field Content Weight v2）

**先读 `reference/FIELD-CONTENT-ITEMS.md`（通用字段内容项词典）与 `reference/FIELD-WEIGHTS.md`（权重 + 响应式）。** 影响面：**所有企业级管理系统**（订单/库存/财务/HR/OA/采购/合同/资产/MES/质检…）**与所有个人 HTML 操作脚本**（迁移/改名/清理/导入导出/修复…），以及展示型静态 HTML。不是 Lattice 专属，不绑定行业或技术栈。

- **字段内容项**：先做业务字段 → content item 映射：`identity.name`（主名 W5）、`identity.code`（编号 W2）、`display.summary`（W2）、`state.status`（W4）、`state.progress`（W4）、`state.risk`（W4+）、`record.time`（due W4 / 历史 W2）、`record.owner`（W3）、`record.audit`（W2）、`control.select`（W4–5）、`control.danger`（W4）…完整 20+ 项见词典。

- **权重**：W5 主锚点（name/title/主 CTA，一实体 1 个）→ W4 决策（status/progress/priority/due/主控制）→ W3 上下文（project/assignee/role/focus/count）→ W2 记录（time/id/version/checksum/description）→ W1 环境（icon/avatar/tone dot，aria-hidden）→ W0 明细（drawer/展开/日志）。
- **四类字段**：展示 / 状态 / 记录 / 控制。同一个字段在不同页面权重会变（status 在运行台 W5，在动态 W3；id 在列表 W0，在审计 W3）。控制字段命中区 ≥44，视觉可小声但语义必须清楚；安全信息（生产环境、dry-run=false、失败数、回滚点）不可被响应式隐藏。
- **功能决定权重**：总览=当前焦点/到期；项目卡=name·status·progress·due；任务行=checkbox·title·priority·due（project/assignee = W3）；团队成员=name·role·status·focus，load 为 W3；动态=actor+action 句 W5，time W3；迁移台=state·progress，其次 failed/phase/controls；静态 HTML 按阅读顺序 title→conclusion→source。
- **响应式字段预算**：<640 单列 ≤4 个非装饰字段（Project/任务/成员各异），640–1023 2列 5–6，1024–1439 3列补 W2（Project 描述），1440+ 只加宽不加字段，1920 1600 / ≥2300 1760；不靠缩 font-size。实现用 `hidden sm/md/lg:*` 先收缩最低权重，再用 `ml-auto` 对齐。
- Lattice 已落地：Project description `hidden lg:block`、members `hidden sm:flex`；Task project `hidden sm:inline-flex`、assignee `hidden sm:block`；Member load `hidden sm:block`。所有隐藏字段仍保留在详情/展开路径，W2/W0 不是删除。
- 静态 HTML 只放真实控制，不做假筛选/假搜索；迁移台按 预检/运行/失败/完成 四阶段重排 W5，失败时把错误原因和影响行数提到第一屏。

## 🧭 Lattice 协作台内容项（默认范例，非全局必选）

**通用优先**：先按 `FIELD-CONTENT-ITEMS.md` 为当前业务建字段内容项；只有明确做 Lattice 协作台时才必须使用下列 Lattice 词汇。企业管理系统/个人 HTML 操作脚本不得套用「项目/任务/成员/动态」的行业词，只沿用权重层级与展示规则；若用户未给业务域，才用 Lattice 作默认范例。

- 产品：**Lattice · 格物协作**（源 README：新拟态主义团队协作管理平台，企业项目管理/任务分配/进度仪表板/沟通中心）。演示数据：当前用户 **林夏**，**格物工作室**，6 位成员。
- 页面区块顺序：**Overview 总览 → Projects 项目 → Tasks 任务 + Activity 动态 → Team 团队**；`SECTION_IDS = ['overview','projects','tasks','team']`，Activity 嵌在 Tasks 的右栏。
- 工作区卡：格物工作室 / Pro 工作区 · 6 人 / 实时 / 本周目标（18 / 30 项完成）→ 进度条 → 提示。
- 顶栏搜索 placeholder：**搜索任务、项目或成员**，快捷键 **⌘K**（也支持 `/` 打开，未在输入时）；通知：未读计数、全部已读、点击跳转并 highlight。
- 侧栏导航（带计数）：总览（无计数）/ 项目 3 / 任务 pending 数 / 团队 6；分组 eyebrow **工作台**。
- 项目 3 个：**Aurora 设计系统 2.0**（交付冲刺，68%）、**移动端体验重构**（设计评审，42%）、**官网内容迁移**（待验收，86%）。每项都带描述、状态、进度、到期日、成员。
- 任务示例（可按需要替换，不编造真实数据）：**完成 Aurora 组件库的按钮规范**、**移动端手势反馈走查**、**迁移官网帮助中心内容**、**整理用户访谈洞察** 等；完成圆环点击→状态联动周目标、趋势图、到期摘要。
- 团队：林夏/产品设计师、周予安/设计工程师、陈墨/品牌设计师、苏禾/用户研究员、顾言/前端工程师、沈一/项目运营；状态 在线/忙碌/离开；每张卡显示 current focus、load%。
- 文案语气：短句、克制、中文为主；动态字段用「今天 / 刚刚 / 1月9日」；空态写「没有待办任务」等；不要 emoji 图标。无真实数据用 `—` 或空态，禁止编造趋势/KPI。
- 其它交互：主题按钮切亮暗（localStorage 存 `lattice-theme`，meta theme-color 同步）；邀请成员复制链接，不能复制时给演示链接提示；任务创建后 filter→all、加入顶部、加入 Activity、Toast，滚到 Tasks 并高亮新任务；命令面板 ↑↓ Enter 跳转/定位。
- 可访问性：skip-link、focus-visible 外框2px/offset3；modal role=dialog aria-modal + Tab 焦点陷阱 + Esc + 关闭后焦点归还；任务圆环 checkbox aria-checked；进度 role=progressbar；`aria-live` toast。

## 🎪 动效/特效验收清单

- [ ] 所有可点组件有 hover、active 按压、focus-visible，动起来和静下来都有层次（不是只有模糊 shadow）。
- [ ] raised / inset 两套深度正确配对；外阴影暖、内阴影冷、有 edge-highlight。
- [ ] 主色 #007AFF + orange 仅点缀/次要注意；success/danger 只表状态；dark theme 独立 token。
- [ ] 整体 max-width 1280，xl 有236侧栏，sm/lg 网格 1→2→3，section pt14/16。
- [ ] 200–300ms ease-out 主调；按钮 -1.5px、卡片 -4px、active 内凹；弹簧数值遵循上方。
- [ ] 点击 ripple 620ms；任务完成 check 弹簧 + 500ms 外圈；filter pill layoutId 420/34；progress spring。
- [ ] reduced-motion 下位移/缩放关掉，功能状态仍变化；不引入新字体文件；不留未授权颜色/阴影。
- [ ] 内容区仍包含 Overview / Projects / Tasks+Activity / Team 的全部层级与文案，真实数据缺省 → 空态。

## 工作流

1. 先读源（尤其 `reference/lattice.css`），复制最接近的组件，不发明新的深度/颜色体系。
2. 改造界面时保留 `app-root → ambient-bg/grain → app wrapper → sidebar + main (header toolbar → sections → footer) → overlays → FAB` 的空间骨架。
3. React 新页面：复用 `ui.tsx` 的 `PrimaryButton`、`Reveal`、`ProgressBar`、`ProgressRing`、`Badge`、`Avatar` 等类；Tailwind 只用现有 token 工具类（`text-ink`, `bg-accent-soft`…）和 CSS custom properties。
4. 需要验证：用 `npm test` 校验安装与文档；对页面做 375–2560 的响应式、键盘、对比度与 reduced-motion 检查；demo 保持单文件、可 file:// 打开。
5. 交付说明：列出内容区、响应式档位、主题、动效/可访问性和任何限制；不要自动 git commit / push。

**牢记**：所有视觉以 `collab-neumorphism` 源文件与 Lattice 新拟态为准。
