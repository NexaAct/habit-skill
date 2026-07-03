<p align="center">
  <strong>habit-skill</strong>
</p>

<p align="center">
  一套让 AI 根据真实使用持续自进化的个人习惯 skill 系统。
</p>

<p align="center">
  <a href="./README.md">English</a>
  ·
  <a href="./examples/three-person-memory-demo.mjs">示例代码</a>
  ·
  <a href="./examples/memory-folders">生成示例</a>
</p>

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-reference--implementation-2f6feb">
  <img alt="Runtime" src="https://img.shields.io/badge/runtime-Node.js%2018+-3fb950">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-8957e5">
</p>

---

## 这是什么

habit-skill 不是一个普通的单独 skill。它是一套基于文件夹组织、可以由 AI 根据真实使用逐步自进化的 skill 系统。

它的目标是用干净、高效、可维护的方式记录一个人的长期使用习惯。它不会把用户说过的所有东西都存下来，只会记录未来确实可能提升 AI 行为的信息：稳定偏好、已经解决过的难题、可复用的决策模式、提问方式，以及用户提到或选择过的软件和工具偏好。

把所有数据都堆进一个单一 skill 会让系统越来越难维护，也会增加 AI 判断难度、降低检索准确率并浪费 token。habit-skill 通过根路由、区块导航、聚焦 skill 文件和紧凑的软件偏好记录，让 AI 能快速定位具体内容，而不是扫描或携带大量无关信息。

## 核心结构

```text
person-habit-skill/
  SKILL.md
  product-thinking/
    index.md
    decision-style.skill.md
    quality-bar.skill.md
    visible-product-progress.skill.md
  communication/
    index.md
    collaboration-workflow.skill.md
    question-style.skill.md
  tool-preferences/
    software-usage.skill.md
  debugging-lessons/
    index.md
    ui-streaming-duplicates.skill.md
    folder-import-migration.skill.md
```

| 层级 | 文件或文件夹 | 职责 |
| --- | --- | --- |
| 1 | `person-habit-skill/SKILL.md` | 根调用规则、更新策略、大区块路由 |
| 2 | `section-folder/index.md` | 当前区块说明、进入后先读的导航、具体 `*.skill.md` 文件导航 |
| 3 | `section-folder/*.skill.md` | 一个具体习惯、偏好、已解决问题或行为模式的长期记忆 |
| 例外 | `tool-preferences/software-usage.skill.md` | 按功能大区块组织用户提到或选择的软件偏好，并可提供相关区块 `index.md` 跳转路径 |

每个 habit-skill 文件都有硬性维护上限：**最多 3000 行**。如果文件接近或超过上限，AI 必须先精简描述、删除过期或重复内容，或者拆成更细的 `*.skill.md` 文件，并同步更新对应区块的 `index.md`。

## 读取流程

```mermaid
flowchart LR
  A["当前对话"] --> B{"有长期习惯价值吗？"}
  B -- "没有" --> C["不更新"]
  B -- "有" --> D["读取根 SKILL.md"]
  D --> E["选择一个大区块"]
  E --> F{"工具偏好吗？"}
  F -- "是" --> G["读取 software-usage.skill.md"]
  F -- "否" --> H["读取区块 index.md"]
  H --> I["打开最匹配的 *.skill.md"]
  G --> J{"是否已经存在？"}
  I --> J
  J -- "存在" --> K["精炼或跳过"]
  J -- "不存在" --> L["简洁写入"]
```

AI 不应该默认扫描所有文件。正确路径是：先读根目录 `SKILL.md`，选择最可能的大区块文件夹；普通区块读该区块的 `index.md`，工具偏好区块直接读 `tool-preferences/software-usage.skill.md`。产品接入时可以把当前选中的 habit-skill 文件夹里一小部分有边界的内容注入到对话上下文，但不应该加载所有个人 habit-skill 文件夹，也不应该默认携带无关记忆。

## 软件偏好结构

`software-usage.skill.md` 记录用户提到或选择过的软件偏好。当用户点名要使用某个软件、要求 AI 打开某个软件，或反复通过某个软件完成任务时，除非明显只是偶然提到，否则应该记录这个偏好。AI 临时自己选择的辅助工具不应该写入。

这个文件按功能类别组织，方便 AI 快速定位同类工具。当用户没有明确指定软件时，同类功能中最近一次由用户提到或选择的软件拥有最高优先级。

```text
tool-preferences/
  software-usage.skill.md

  ### Browser
  | Software | Usage count | Latest used at | Preference summary | Related section index path |

  ### Design
  | Software | Usage count | Latest used at | Preference summary | Related section index path |
```

相关 index 路径只做简短定位。它应该指向更大的功能区块，例如 `design-workflow/index.md` 或 `reporting-workflow/index.md`，让更详细的使用语境留在对应区块，而不是堆进软件偏好文件。

## 为什么这样设计

| 问题 | habit-skill 的解决方式 |
| --- | --- |
| 单一 skill 变成数据垃圾堆 | 根 `SKILL.md` 只负责规则和路由 |
| AI 要判断太多无关信息 | 区块 `index.md` 先缩小搜索范围，再打开聚焦记忆 |
| 相似内容重复写到多个地方 | 每个 `*.skill.md` 只负责一个明确主题 |
| 长期维护越来越困难 | 低价值或重复信息直接跳过，不进入永久记录 |
| 垃圾数据导致 token 浪费 | 只有长期、可复用的行为才进入系统 |
| 工具选择慢或不稳定 | 软件偏好按功能分类，并按最近一次用户提到或选择来自动决策 |

## 更新规则

- 由 AI 根据是否具备长期复用价值判断要不要更新 habit-skill。
- 写入前先分类：协作流程、提问/思考方式、产品/项目/领域偏好、已解决问题，或软件偏好。
- 软件偏好的记录门槛要比其他记忆类型更低：只要用户把某个软件点名为当前任务要用的工具，就应该记录或更新，除非它明显只是一次偶然提到。
- 如果当前对话没有新增可复用的习惯、偏好、已解决问题、工具选择或稳定行为模式，就跳过更新。
- 不记录普通的一次性任务细节。
- 不复制原始聊天记录。
- 不存储秘密信息或低置信度猜测。
- 已有区块能负责时，不创建新区块。
- 含义重复时，不追加，应该修改或合并原 skill 文件。
- 不追加完整模板、重复标题、重复职责说明或重复表头。
- 不要把产品、项目、领域、工具或 UI 相关偏好塞进宽泛的提问风格记忆，要创建或使用更窄的区块。
- 每个文件最多 3000 行；文件过大时，先精简或拆分，再继续写入。
- 描述要直白、简短，但要把有用含义说清楚。
- 当用户把某个软件点名为任务要用的工具、要求打开它、要求继续使用它，或明确表现出软件偏好时，就记录软件使用。
- 软件记录在对应功能类别下，使用次数和最近使用时间必须一起更新。
- 用户没有明确指定软件时，同类功能使用最近一次由用户提到或选择的软件。
- 每个软件偏好保持简短；更详细的功能行为放到相关区块里。
- 难题经验只在问题解决后记录。
- 用户提问方式只蒸馏稳定、有复用价值，并且能跨不同领域指导未来工作的模式。

## 归档示例

| 候选记忆 | 正确位置 | 原因 |
| --- | --- | --- |
| “用户希望大任务先列 checklist，并随着执行逐项打勾。” | `communication/collaboration-workflow.skill.md` | 这是可复用的协作方式。 |
| “用户通过安装后的应用里是否可见来评价浏览器工作。” | `product-thinking/visible-product-progress.skill.md` 或其他产品专属区块 | 这是产品/UI 特定偏好，不是宽泛提问风格。 |
| “用户会要求比较参考项目，但只采纳更好的部分。” | `communication/question-style.skill.md` | 这是跨领域的思考和评估方式。 |
| “用户要求使用 Google Sheets 做报表。” | `tool-preferences/software-usage.skill.md` | 这是软件偏好路由。 |

## 示例代码

这个目录内置一个不依赖第三方库的 Node.js 示例，会生成 3 个人的完整 habit-skill 文件夹：

| 人物 | 角色 | 示例重点 |
| --- | --- | --- |
| Maya Chen | 产品设计师 | 产品思考、设计流程、沟通模式、工具偏好 |
| Leo Zhang | 全栈工程师 | 工程标准、调试经验、工具偏好、沟通模式 |
| Nora Patel | 运营分析师 | 报表流程、自动化边界、工具偏好、复盘方式 |

运行：

```bash
cd open-source/habit-skill
npm run demo
```

输出目录：

```text
open-source/habit-skill/.demo-output/memory-folders/
open-source/habit-skill/examples/memory-folders/
```

每个生成出来的人物文件夹都遵循这个契约：

```text
person/SKILL.md -> section/index.md -> section/*.skill.md
person/SKILL.md -> tool-preferences/software-usage.skill.md
```

生成出来的 `.demo-output` 目录和可直接浏览的 `examples/memory-folders/` 目录都和 README 描述使用同一套架构。它们不包含扁平的 `references/` 文件夹，也不包含 `tool-preferences/index.md`。

## 接入点

| 能力 | 作用 |
| --- | --- |
| 当前 habit-skill 选择器 | 为当前对话选择唯一一个人的 habit-skill 文件夹 |
| 有边界的上下文注入器 | 可选地只从当前选中的 habit-skill 文件夹注入少量内容，不能注入全部个人文件夹 |
| 根路由 | 读取 `SKILL.md` 并选择大区块 |
| 区块路由 | 读取 `index.md` 并选择具体 skill 文件；工具偏好直接读取 `software-usage.skill.md` |
| 记忆写入器 | 对选中的 `*.skill.md` 做简洁、去重后的更新 |
| 工具偏好解析器 | 用户未指定软件时，按功能类别使用最近一次由用户提到或选择的软件 |
| 文件夹导入导出 | 迁移完整 habit-skill 文件夹，而不是零散片段 |

## 设计原则

- 一个人一个 habit-skill 文件夹。
- habit-skill 是系统，不是一个普通单独 skill。
- 根 `SKILL.md` 负责路由。
- 普通区块 `index.md` 负责导航。
- 聚焦的 `*.skill.md` 文件负责存储长期记忆。
- `tool-preferences/` 保持紧凑：不创建 `index.md`，只使用按类别组织的 `software-usage.skill.md`。
- 区块名称由实际需要决定，不由框架写死。
- 没有价值的更新不如不更新。

## 许可证

MIT。见 [LICENSE](./LICENSE)。
