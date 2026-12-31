# front-skill

**Lattice 新拟态设计语言 × 通用字段内容项权重 — 面向所有 Web UI 的 Agent Skill。**

[![GitHub release](https://img.shields.io/github/v/release/s9797456/front-skill?style=flat-square&color=007AFF)](https://github.com/s9797456/front-skill/releases/tag/v0.0.1)
[![License: MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-black?style=flat-square)](LICENSE)
[![Node](https://img.shields.io/badge/node-%E2%89%A518-2ea44f?style=flat-square)](package.json)
[![skills.sh](https://skills.sh/b/s9797456/front-skill)](https://www.skills.sh/s9797456/front-skill/front)

**Version 0.0.1 — initial public release · 2026-12-31**

`front-skill` 是一个可移植的 Agent Skill：教 coding agent 用同一套新拟态设计语言做 UI，并按业务字段权重组织企业管理系统、静态 HTML 与个人 HTML 操作脚本。不增加应用运行时依赖，安装后 agent 直接按 `SKILL.md` 执行。

## 亮点

- **Lattice 新拟态设计语言**：浅色 Apple White × Apple Blue；暗色保持 **Black & Gold**；外凸 / 内凹双阴影、磨砂颗粒、细边缘高光。
- **通用字段内容项**：identity / display / state / record / control，20+ 个 content item；不绑定行业、技术栈或 Lattice。
- **字段权重 W5–W0**：由页面功能决定权重；展示字段、状态字段、记录字段、控制字段分级清晰。
- **响应式字段预算**：<640 只留 W5/W4，640 回补 W3，1024 回补 W2 描述；1920 给 1600 容器，不靠放大字号。
- **Apple / Jobs 细节**：克制文案、whileInView 逐段 reveal、无闪白主题切换、reduced-motion / reduced-transparency / touch 防护。
- **全套参考文件随包**：完整 SKILL、字段内容项词典、字段权重、Lattice token CSS、单文件 demo。

## 安装

需要 Node.js **18 或更高**。核心 Skill 是纯 Markdown；CLI 零依赖。

### npm — GitHub Release tarball（推荐，已实测）

```bash
npm install -g https://github.com/s9797456/front-skill/releases/download/v0.0.1/front-skill-0.0.1.tgz
front-skill install --agent codex
```

项目内安装（不写全局）：

```bash
npm install --no-save https://github.com/s9797456/front-skill/releases/download/v0.0.1/front-skill-0.0.1.tgz
npx github:s9797456/front-skill install --agent codex
```

也可以直接用 npx 从 GitHub 运行（无需先全局安装）：

```bash
npx github:s9797456/front-skill install --agent codex
npx github:s9797456/front-skill --version
# 0.0.1
```

> npm registry 的 `front-skill` 包尚未发布（npm 账号登录当前被 Cloudflare 风控拦截）。上面的 GitHub Release tarball 与 npx GitHub 命令都经过实测可用；发布到 npmjs 需完成 `npm login` 后执行 `npm publish`。

验证：

```bash
front-skill --version
# 0.0.1
front-skill agents
```

### 通过 skills.sh / find-skills 安装

```bash
npx skills add s9797456/front-skill -g -y
npx skills add s9797456/front-skill -a codex -g -y
npx skills find front --owner s9797456
```

`skills.sh` 从公开 GitHub 仓库索引 Agent Skill；`npx skills add` 会自动识别已安装的 agent 并写入其 skills 目录。

## 常见 Agent 接入

以下命令可直接复制（用 `npx github:…` 从已发布 GitHub 仓库运行）。全局安装加 `--global`（或 `-g`）；项目内安装去掉即可。

| Agent | agent id | 可复制命令 |
|---|---|---|
| Codex | `codex` | `npx github:s9797456/front-skill install --agent codex --global` |
| Gemini CLI | `gemini-cli` | `npx github:s9797456/front-skill install --agent gemini-cli --global` |
| GitHub Copilot | `github-copilot` | `npx github:s9797456/front-skill install --agent github-copilot --global` |
| Cursor | `cursor` | `npx github:s9797456/front-skill install --agent cursor --global` |
| Windsurf | `windsurf` | `npx github:s9797456/front-skill install --agent windsurf --global` |
| OpenCode | `opencode` | `npx github:s9797456/front-skill install --agent opencode --global` |
| Cline | `cline` | `npx github:s9797456/front-skill install --agent cline --global` |
| Roo Code | `roo` | `npx github:s9797456/front-skill install --agent roo --global` |
| Zed / Goose / Amp 等 | `zed`, `goose`, `amp` | `npx github:s9797456/front-skill install --agent zed --global` |

默认路径 (与 skills CLI 1.13.1 的 agent 目录一致):

- Codex / Gemini CLI / GitHub Copilot / Cursor / Windsurf / OpenCode / Cline / Roo Code / Zed / Goose / Amp → `.agents/skills/front/`（全局 `~/.agents/skills/front/`）
- 其它 agent 或自定义目录: 用 `--target <skills-dir>`，或 `npx skills add s9797456/front-skill -a <id>`。
- 任何 agent 都可以直接读取已安装的 `SKILL.md`。

### AGENTS.md 通用接入

在项目根目录的 `AGENTS.md` 加一段即可让只读项目规则的 agent 自动加载：

```markdown
## Front UI system
When a task involves Web UI, field content items, weights, responsive layout or design review,
read `.agents/skills/front/SKILL.md` before editing.
```

### 手动接入

```bash
git clone https://github.com/s9797456/front-skill.git
cp -R front-skill/skills/front .agents/skills/front
```

## 开始使用

安装后开一个新会话，直接说：

```text
Use the front skill to redesign this admin dashboard.
用 front 给这个企业管理系统做字段权重与响应式排版。
用 front 打磨这个静态 HTML。
用 front 检查这个迁移脚本操作台。
```

Skill 的触发词包括：`/front`、`front`、`Lattice`、`格物协作`、`新拟态`、`neumorphism`、`企业管理系统`、`字段权重`、`字段内容项`、`迁移控制台`。

## 它如何工作

1. **读页面功能**：总览 / 台账 / 详情 / 编辑 / 审批 / 运行台 / 静态展示之一。
2. **建字段清单**：业务字段 → 通用字段内容项：`identity.name` → `state.status` → `record.time` → `control.danger` …
3. **定权重**：W5 主锚点 → W4 决策 → W3 上下文 → W2 记录 → W1 环境 → W0 明细。
4. **定响应式预算**：先隐藏低权重字段，再调整列 / 排版；不先缩字号。
5. **套 Lattice 视觉**：token、圆角、双阴影、间距、动效、暗色 Black & Gold。
6. **验收**：字段预算、375–2560 无溢出、键盘 / focus-visible / reduced-motion / 对比度。

### 字段权重速查

| 权重 | 含义 | 示例 |
|---|---|---|
| **W5** | 主锚点 | 项目名、任务标题、主名 / 主 CTA、任务 checkbox |
| **W4** | 决策 | status、progress、priority、due、主控制 |
| **W3** | 上下文 | project / assignee / owner / role / focus / count |
| **W2** | 记录 | time、id、version、checksum、description |
| **W1** | 环境 | icon / avatar / tone dot，aria-hidden |
| **W0** | 明细 | drawer、展开区、日志原文 |

### 响应式字段预算（Lattice 实例）

| 视口 | 每实体非装饰字段预算 | 实际字段 |
|---|---:|---|
| < 640 | 4 | Project name/status/progress/due；Task checkbox/title/priority/due；Member name/role/status/focus |
| 640–1023 | 5–6 | + Project members；+ Task project/assignee；+ Member load |
| 1024–1439 | ≤6 | + Project description (W2) |
| 1440–1919 | ≤6 | 只加宽列与留白 |
| ≥1920 | ≤6 | 1600 容器（≥2300 为 1760），h1 48 / h2 28 |

完整内容项: [`skills/front/reference/FIELD-CONTENT-ITEMS.md`](skills/front/reference/FIELD-CONTENT-ITEMS.md)；
权重与通用行业映射: [`skills/front/reference/FIELD-WEIGHTS.md`](skills/front/reference/FIELD-WEIGHTS.md)。

## 包内容

```text
front-skill/
├─ README.md
├─ SKILL.md               → skills/front/SKILL.md
├─ CHANGELOG.md
├─ LICENSE
├─ bin/front-skill.mjs
├─ scripts/validate.mjs
├─ test/cli.test.mjs
├─ skills/front/
│  ├─ SKILL.md
│  └─ reference/
│     ├─ FIELD-CONTENT-ITEMS.md
│     ├─ FIELD-WEIGHTS.md
│     └─ lattice.css
└─ demo/lattice.html     — 单文件 Lattice 演示 (file:// 可开)
```

## CLI 参考

```bash
front-skill install --agent codex                  # .agents/skills/front
front-skill install --agent codex --global         # ~/.agents/skills/front
front-skill install --agent codex                  # .agents/skills/front
front-skill install --target ./my-skills           # ./my-skills/front
front-skill install --dry-run                      # 只看目标路径
front-skill install --force                        # 覆盖已有安装
front-skill agents                                 # agent id 列表
front-skill --version                              # 0.0.1
```

选项：`--agent <id>`、`--global` / `--project`、`--target <dir>`、`--force`、`--dry-run`、`--help`。
安装器只复制 `skills/front` 与一个小 `.front-skill.json` 版本清单；不联网、无依赖。

## 更新与卸载

```bash
npm install -g https://github.com/s9797456/front-skill/releases/download/v0.0.1/front-skill-0.0.1.tgz
front-skill install --agent codex --global --force

# 卸载：删除安装目录即可
rm -rf ~/.agents/skills/front
```

## 开发与验证

```bash
git clone https://github.com/s9797456/front-skill.git
cd front-skill
npm test
npm run validate
npm pack --dry-run
```

CI 在 Node 18 / 20 / 22 上跑 `npm test`、`npm run validate`。`v0.0.1` 已有 GitHub Release 与 npm tarball；GitHub Actions 的 npm registry 发布需配置 npm token / trusted publishing 后才可用。

## Release Notes — v0.0.1

首个公开版本：Lattice 新拟态语言；Black & Gold 暗色；Apple / Jobs 细节；字段内容项词典；五级字段权重；响应式字段预算；npm 安装 CLI；Agent Skills / skills.sh 接入；单文件 Lattice demo。

详见 [CHANGELOG.md](CHANGELOG.md)。

## 兼容性

- Node.js ≥ 18（仅 CLI 需要）
- 所有遵循 Agent Skills 规范的客户端
- 无运行时依赖、无网络请求、无遥测
- 最终 Skill 是纯 Markdown + CSS 参考 + 单文件 HTML

## License

**[MITNC-1.0](LICENSE) — MIT + No Claude License** (source-available, not OSI-approved). It grants MIT-style rights to everyone except the Excluded Party (Anthropic, PBC and defined affiliates / Claude systems) and reserves all text-and-data-mining rights against them. See [LICENSE](LICENSE) for the full terms. © 2026 sunpengfei
