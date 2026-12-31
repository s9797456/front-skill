# 通用字段权重 · Field Weight v2.0

**适用于所有企业级管理系统 + 所有个人 HTML 操作脚本 + 展示型静态 HTML**（订单/库存/财务/HR/OA/采购/合同/资产/MES/质检、迁移/批量改名/清理/导入导出/数据修复等）。不是某一条业务线或 Lattice 的固定字段表。

> 字段内容项词典（identity.name / state.status / record.time / control.danger…）见 `FIELD-CONTENT-ITEMS.md`；先选内容项，再按本文件定权重与响应式预算。
**先定页面功能，再定字段权重；响应式先减字段，不先缩字号。**

## 1. 四种类别 + 五级权重

### 字段类别
- **展示字段**：name / title / description / current focus / section title —— 读者靠它识别「这是什么」。
- **状态字段**：status / progress / priority / load / severity / state —— 读者靠它判断「现在怎样、要不要动」。
- **记录字段**：id / time / due / count / version / checksum / owner / environment —— 可追溯，但通常不应抢第一眼。
- **控制字段**：checkbox / filter / search / pause / retry / rollback / primary CTA / menu —— 动作与输入。

**同一字段在不同页面权重不同**：`status` 在运行操作台是 W5，在活动时间线是 W3；`id` 在列表是 W0，在审计详情是 W3；`due` 在任务列表 W4，在项目概览 W3。**不要做一套字段权重到处复制。**

### 权重标尺
| 权重 | 名称 | 回答的问题 | 视觉落点 | 每实体建议 |
|---|---|---|---|---:|
| **W5** | 主锚点 | 这是什么 / 现在最该看什么？ | H1 48（2xl）→实体名 16–28，600，`--ink`，最高对比 | 1 个（最多 2：1 身份 + 1 主控制） |
| **W4** | 决策 | 是否正常 / 要不要行动？ | 状态 chip、进度、优先级、due、主操作；12.5–19 / 600；语义色或 accent | ≤3 |
| **W3** | 上下文 | 属于哪 / 谁负责 / 多少？ | project、assignee、role、focus、member count；11.5–12.5 / 500；`--ink-2` | ≤3 |
| **W2** | 记录 | 需要时可以回溯 | 时间、id、version、checksum、description、count；11–13 / 400；`--ink-3` | 默认收起一半 |
| **W1** | 环境 | 装饰与指向 | icon、avatar、tone dot、separator；`aria-hidden`；不承担意义 | 不限，但不放大 |
| **W0** | 明细 | 原始数据 | detail / drawer / 展开 / 日志原文；不对主视图占位 | 只在需要时 |

### 权重不是色板
- W2 不能低到对比度不足；W3 需要可读，只是 `--ink-2`。
- 控制字段的**视觉尺寸可小，命中区必须 ≥44**（任务圆环 24 视觉 / 44 命中），`role=checkbox`、`aria-checked`、`aria-label` 必须齐。
- 不要让所有卡片都 W5；一张卡只能有一个第一眼焦点。
- 不拿「字号变大」解决权重——先用**顺序、位置、对比、留白、字段预算**表达；大屏靠容器与留白，不靠放大。

## 2. 页面功能决定权重（先问一句）

写之前用一句话回答「用户来这里是为了完成什么」，然后按这个功能排字段：

| 页面功能 | 一眼要回答 | 主锚点 W5 | 降权（不占首屏） |
|---|---|---|---|
| 总览 / Overview | 现在要关注什么？ | 当前焦点项目 + 到期任务数 | 全量项目、历史记录 |
| 列表 / 台账 | 哪些条目需要处理？ | 条目名 / 标题 | 描述、创建时间、明细 id |
| 任务 / 操作队列 | 哪件、谁做、何时？ | checkbox + title（控制即主锚点） | project、assignee → W3 |
| 团队 / 成员 | 谁在做什么？ | member name + status | load / 简介 → W3 |
| 动态 / 审计 | 刚刚发生了什么？ | 动作句（actor + action + highlight） | 原始时间 → W3、日志 id → W2 |
| 操作台 / 迁移 | 跑到哪、有没有危险？ | 状态 + 进度 | 注释、脚本路径、装饰 |
| 展示型静态 HTML | 这一页想让读者记住什么？ | 页面标题 / 主叙事 | 出处、版本号 → 页脚/记录栏 |

## 3. Lattice 协作台的实际字段权重

### Project（项目卡）
| 字段 | 类别 | W | 展示形式 | 响应式 |
|---|---|---:|---|---|
| `name` | 展示 | 5 | h3 18/600，`text-balance` | 全断点 |
| `status` | 状态 | 4 | status Badge（颜色 + 文字） | 全断点 |
| `progress` | 状态 | 4 | tnum 百分比 + progress bar | 全断点 |
| `due` | 记录→决策 | 4 | calendar + 日期，`ml-auto` | 全断点 |
| `members` | 记录 | 3 | avatar stack + 人数 | **≥640 才显示** |
| `description` | 展示 | 2 | 13/1.5，最多 2 行 | **≥1024 才显示** |
| `icon / tone` | 环境 | 1 | icon tile，aria-hidden | 全断点 |
| `id / shortName` | 记录 | 0 | 只在命令面板等明细 | 主卡不显示 |

### Task（任务行）
| 字段 | 类别 | W | 展示形式 | 响应式 |
|---|---|---:|---|---|
| `done` | 控制 | 5 | 24px 圆环 / 44px 命中区，role=checkbox | 全断点 |
| `title` | 展示 | 5 | 14/500 两行内 | 全断点 |
| `priority` | 状态 | 4 | dot + 语义文字 | 全断点 |
| `due` | 记录→决策 | 4 | calendar + 日期，今天用 warning | 全断点 |
| `project` | 上下文 | 3 | tone dot + shortName | **≥640** |
| `assignee` | 上下文 | 3 | 26px avatar | **≥640** |
| `id` | 记录 | 0 | 不展示 | — |

### Member（成员卡）
| 字段 | 类别 | W | 展示形式 | 响应式 |
|---|---|---:|---|---|
| `name` | 展示 | 5 | h3 16/600 | 全断点 |
| `status` | 状态 | 4 | status-chip（success/warning/ink） | 全断点 |
| `role` | 展示 | 4 | 12.5 `ink-2` | 全断点 |
| `focus` | 展示 | 3 | 「当前专注 · …」一行 | 全断点 |
| `load` | 状态 | 3 | tnum % + 6px bar，≥85 warn | **≥640** |
| `isMe` | 状态 | 2 | 「你」小 chip | 有值才显示 |
| `avatar` | 环境 | 1 | 50px 字块 + status dot | 全断点 |
| `id` | 记录 | 0 | 不展示 | — |

### Activity / Notification
- Activity：`actor + action + highlight` 是 W5 叙事；`time` W3；`kind icon` W1。句子优先，不以元数据开头。
- Notification：unread 点 / 文案 W4，time W2；`target` 是控制（点击既读并跳转）。空/无未读要明确「全部已读」。

## 4. 响应式字段预算

**先定预算，再选类名**：「每实体最多展示几个字段（不含装饰）」：

| 视口 | 列 / 布局 | 每实体预算 | Lattice 实际 |
|---|---|---:|---|
| < 640 | 单列 | 4 | Project: name/status/progress/due；Task: checkbox/title/priority/due；Member: name/role/status/focus |
| 640–1023 | 2 列 | 5–6 | Project + members；Task + project/assignee；Member + load |
| 1024–1439 | 3 列 | ≤6 | Project + description（W2） |
| 1440–1919 | 3 列，宽容器 1440 | ≤6 | 不加新字段，只加宽列、留白 |
| ≥1920 | 3 列，1600（≥2300 1760） | ≤6 | h1 48、h2 28；不靠放大字号 |

实现时用已经在源里的断点/类，不要为「塞字段」缩字：
- 先隐藏最低权重：`hidden lg:block`（description）、`hidden sm:flex`（members）、`hidden sm:block`（load）、`hidden sm:inline-flex`（project）……
- 隐藏低权重后，用 `ml-auto` 等把剩余字段对齐，不能留下倾斜的空箭头/空列。
- 表格 → <1024 改卡片列表；卡片 → <600 一行一项，把操作保持 44 命中区。
- 同一行的字段按 **W5 → W4 → W3 → W2** 顺序；换行时保持 `display flex wrap` 并让 low-weight 先掉。
- 超宽屏只增加列宽/留白；新增字段要重新过一遍预算。

**预算例子**：375 下 Project 只留 4 个非装饰字段（name/status/progress/due），description 和 members 不显示；1024 才补 description。Task 375 只留 checkbox/title/priority/due；project/assignee 640 后回来。Team 375 不显示 load（640 回）。

## 5. 不限 Lattice：展示型静态 HTML

静态页没有「加载/状态控制」，权重按**阅读顺序**走：
- **W5**：页标题（只能一个）/主论据（一段一句）；**W4**：结论数字、更新日期、来源可信度；**W3**：节标题、作者、字句说明；**W2**：版本、文档号、脚注、引用；**W1**：装饰图、分隔线。
- 控制字段只保留真实的：目录 / 主题 / 复制 / 打印。**不要为静态展示做假筛选、假搜索。**
- 响应式：375 先隐藏 W2 元信息（放到文末「记录」/ `<details>`），保留 W5 标题 + W4 结论数字 + W3 作者；不要缩 12px 以下。
- 展示形式：标题 → `40–56ch` 正文；引文/关键数用大号；表格拆成条目；URL 可分享不丢章节号。

## 6. 不限 Lattice：迁移脚本操作台

### 字段清单（IT 迁移 / 脚本任务常用）
- **主锚点**：批次名 / 任务标题、总体状态（待确认 / 预检 / 运行中 / 已暂停 / 失败 / 完成）。
- **决策**：当前阶段、进度 processed/total、failed 数、是否 dry-run、是否生产环境、主控制（开始/暂停/继续/重试/回滚）。
- **上下文**：源 → 目标、租户/库、操作者、run id / 批次编号。
- **记录**：开始时间、耗时、速率、ETA、总行数、成功/跳过/失败、脚本版本、checksum、snapshot id、日志路径。
- **控制**：确认（输入名称而非单次按钮）、暂停/继续、回滚、重试、日志级别、复制日志。
- **明细**：原始日志、SQL、异常栈、逐行错误 → 默认收纳，展开才看；不要拿它当主视觉。

### 权重分配（按运行阶段）
| 阶段 | W5 | W4 | W3 | 收纳（W2 以下） |
|---|---|---|---|---|
| 预检 | 批次名 + 预检结论 | blast radius、dry-run、目标环境、确认开关 | run id、操作者、预计行数 | 脚本路径、checksum、全量 SQL |
| 运行中 | 状态 + 进度 | failed 数、当前阶段、暂停/中止 | 源→目标、rate/ETA、operator | 开始时间、checksum、日志尾部 |
| 失败 | 错误原因 + 影响行数 | 失败步骤、重试/回滚、目标环境 | run id、失败时间线 | 异常栈、原 SQL |
| 完成 | 成功 / 校验结果 | 总数、耗时、跳过/失败=0 | 批次、校验码 | 日志、脚本版本 |

### 响应式预算与危险信息
- <640：**状态、进度、failed、主控制**必须可见；6 列指标压成 2×2；日志 tail 放到可展开区。
- 640–1023：加 phase、rate/ETA、source→target；≥1024：加 run id / operator / checksum。
- **绝不能被隐藏的字段**：生产环境标记、dry-run=false、失败数、回滚是否可用、确认按钮。
- 「危险控制」用语义色 + 明确对象 + 影响说明；不要只靠 hover；确认后给 aria-live 结果、可撤销。
- 排列顺序：状态条（W5）→ 进度（W4）→ 失败/危险（W4）→ 元数据（W3）→ 日志（W0）。

## 7. 交付检查单
- [ ] 每实体只有一个 W5 锚点；W4 ≤3；W3 不再抢标题。
- [ ] 每断点写明字段预算并实际生效（隐藏的低权重字段不是硬删）。
- [ ] <640 仍能看到主锚点 + 状态 + 主要控制，命区 ≥44。
- [ ] 控制字段（checkbox/筛选/搜索）不与装饰同位；安全信息不可被响应式藏掉。
- [ ] 视觉随权重：字号/字重/对比/位置单向一致；不靠「全都放大」。
- [ ] 静态 HTML 没有假控制；迁移台有真实阶段、失败和回滚语义。
- [ ] W2 记录、W0 明细只能展开查看；不漏 id、时间、版本等可追溯字段的入口。
