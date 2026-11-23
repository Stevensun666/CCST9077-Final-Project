# 剧情编写指南 / Story Authoring

这份指南面向团队剧情作者。**只需要编辑 `src/story-data.js`，就能替换全部示例剧情、添加场景、选择、状态与结局。** 当前内容全部是 Placeholder；现有的 `Final Project Storyline.md` 保持不变，供团队之后审核和改编。

## 1. 开始编辑

用 VS Code 或其他纯文本编辑器打开 `src/story-data.js`，以 UTF-8 保存。不要用 Word 保存 JS 文件。保留文件开头、结尾的函数包装以及导出语句，只修改中间的 `const story = { ... };` 对象。

```js
const story = {
  id: "team-story",              // 本故事的稳定标识
  version: 1,                    // 发布剧情修改时增加版本号
  startNodeId: "scene-a",         // 玩家开始时进入的场景 ID
  initialState: { flagA: false, counterA: 0 },
  stateLabels: { flagA: "Flag A", counterA: "Counter A" },
  nodes: [ /* 把下面的场景和结局放在这里 */ ]
};
```

`nodes` 是场景列表。每个 `{ ... }` 是一个节点，用逗号分开。每个节点的 `id` 必须唯一，建议用小写英文、数字和连字符；ID 用于连接，`title` 才是玩家看到的标题。

## 2. 新增一个场景、编辑正文

复制以下对象，放进 `nodes: [ ... ]` 中。在相邻对象之间添加逗号。

```js
{
  id: "scene-a",
  title: "Scene A",
  type: "scene",
  text: "Placeholder · 第一段正文。\n\n第二段正文。",
  metadata: { scienceNote: "", lectureReference: "" },
  choices: [
    { id: "go-b", text: "Choice B", targetNodeId: "scene-b" }
  ]
}
```

把 `title` 和 `text` 替换成正式内容即可。`\n\n` 表示换一段。也可以使用反引号写多行文字：

```js
text: `Placeholder · 第一段。

Placeholder · 第二段。`,
```

正文是**纯文本**，不执行 HTML，也不解析 Markdown。不要把 `<p>`、`<script>` 等标签放进正文。双引号字符串内若需要双引号，写成 `\"`；不确定时改用中文引号“”。反引号字符串中不要直接写 `${...}`，这是 JavaScript 插值语法。

## 3. 新增玩家选项、连接场景

每个选项放在当前场景的 `choices` 数组中：

```js
choices: [
  { id: "choose-b", text: "Choice B", targetNodeId: "scene-b" },
  { id: "choose-c", text: "Choice C", targetNodeId: "scene-c" },
  { id: "choose-end", text: "Choice D", targetNodeId: "ending-b" }
]
```

- `id`：这个场景内唯一的选项标识。
- `text`：按钮显示的文字。
- `targetNodeId`：选择后进入的节点 `id`，必须已经存在于 `nodes` 中。
- 选项不限两个；按数组顺序显示。
- 两个不同分支都指向同一个 `targetNodeId`，就实现了分支汇合。
- 指回自己或之前的节点可以形成循环。检查变量变化是否会使循环无法离开。

普通场景至少保留一个选项。结束场景使用 `type: "ending"`，不要写一个没有选项的普通场景。

## 4. 添加状态变量、修改状态

先在 `initialState` 声明变量；只支持布尔值和有限数字。`stateLabels` 是可选的显示名称，状态面板会自动读取它们。

```js
initialState: { flagA: false, counterA: 0 },
stateLabels: { flagA: "Flag A", counterA: "Counter A" },
```

在某个选项上添加 `effects`。玩家选择该选项时，效果依次执行，再跳转到目标节点：

```js
{
  id: "choose-a",
  text: "Choice A",
  targetNodeId: "scene-b",
  effects: [
    { variable: "flagA", operation: "set", value: true },
    { variable: "counterA", operation: "add", value: 2 }
  ]
}
```

`set` 直接赋值，支持布尔值或数字，但必须与初始变量类型一致。`add` 只适用于数字；加 `-1` 就是减一。布尔值写 `true` / `false`，不要写成带引号的字符串。不要使用 `__proto__`、`constructor`、`prototype` 作为变量名。Restart 会恢复 `initialState` 并清空历史和访问记录。

## 5. 设置条件选项

`conditions` 的每一项都满足时，选项才能使用。条件读取的是**点击之前**的当前状态，不能依靠这个选项自己的效果先解锁自己。

```js
{
  id: "finish-a",
  text: "Choose Ending A",
  targetNodeId: "ending-a",
  conditions: [
    { variable: "flagA", operator: "eq", value: true },
    { variable: "counterA", operator: "gte", value: 2 }
  ]
}
```

| operator | 含义 | 类型 |
| --- | --- | --- |
| `eq` | 等于 | 布尔或数字 |
| `ne` | 不等于 | 布尔或数字 |
| `gt` | 大于 | 数字 |
| `gte` | 大于等于 | 数字 |
| `lt` | 小于 | 数字 |
| `lte` | 小于等于 | 数字 |

默认情况下，条件不满足就隐藏选项。若希望显示一个不可点击的选项，添加：

```js
unavailable: "disable",
lockedText: "Placeholder · Counter A must be greater than zero.",
```

`unavailable: "hide"` 与默认行为相同。没有 `conditions` 就始终可用。当前条件列表使用 AND，不支持直接写 OR 或代码；复杂逻辑可以拆成额外节点或提前设置一个布尔变量。每个可到达状态都应该有至少一个可用的离开选项，避免把玩家卡住。

## 6. 创建结局

```js
{
  id: "ending-a",
  title: "Ending A",
  type: "ending",
  text: "Placeholder · Ending A description.",
  choices: [],
  metadata: {}
}
```

结局必须有 `choices: []`。界面会自动显示 Ending ID（就是 `id`）和 Play Again，不显示普通选项。创建多个这样的节点，并把不同选项指向它们，就有多个结局。使用条件选项即可根据之前的状态进入不同结局。

## 7. 可以直接运行的完整数据示例

保留原文件的函数包装，把 `const story = { ... };` 整段替换为下面内容。这是一个包含双分支、汇合、状态和双结局的完整占位示例。

```js
const story = {
  id: "team-placeholder",
  version: 1,
  startNodeId: "scene-a",
  initialState: { flagA: false, counterA: 0 },
  stateLabels: { flagA: "Flag A", counterA: "Counter A" },
  nodes: [
    {
      id: "scene-a", title: "Scene A", type: "scene",
      text: "Placeholder · Choose a route.", metadata: {},
      choices: [
        { id: "a", text: "Choice A", targetNodeId: "branch-a",
          effects: [{ variable: "flagA", operation: "set", value: true },
                    { variable: "counterA", operation: "add", value: 1 }] },
        { id: "b", text: "Choice B", targetNodeId: "branch-b" }
      ]
    },
    {
      id: "branch-a", title: "Branch A", type: "scene",
      text: "Placeholder · Route A.", metadata: {},
      choices: [{ id: "next", text: "Continue", targetNodeId: "shared" }]
    },
    {
      id: "branch-b", title: "Branch B", type: "scene",
      text: "Placeholder · Route B.", metadata: {},
      choices: [{ id: "next", text: "Continue", targetNodeId: "shared" }]
    },
    {
      id: "shared", title: "Shared Scene", type: "scene",
      text: "Placeholder · The routes meet here.", metadata: {},
      choices: [
        { id: "a", text: "Ending A", targetNodeId: "ending-a",
          conditions: [{ variable: "flagA", operator: "eq", value: true }] },
        { id: "b", text: "Ending B", targetNodeId: "ending-b" }
      ]
    },
    { id: "ending-a", title: "Ending A", type: "ending",
      text: "Placeholder · Ending A.", choices: [], metadata: {} },
    { id: "ending-b", title: "Ending B", type: "ending",
      text: "Placeholder · Ending B.", choices: [], metadata: {} }
  ]
};
```

## 8. 检查数据错误

最简单的方法是保存文件，然后重新打开或刷新 `index.html`。结构错误会显示错误页面，指出缺少字段、重复 ID 或不存在的目标节点。若 JavaScript 语法错误导致数据未载入，也会出现“Story must be an object”；此时检查浏览器开发者工具 Console，查找对应行的语法错误。常见原因是漏逗号、引号或括号。

有 Node.js 的成员可在仓库目录运行：

```sh
npm run validate
npm test
```

验证器会检查节点/选项字段、重复 ID、起点、目标、变量、条件、效果及结局结构。不可到达节点、循环是警告。当前演示的 `scene-02` 有一个用于减少计数器的循环，因此有一条预期警告。图可达性只检查连接，不能保证某个条件真的能满足，正式内容仍需走遍各条路线。

`npm test` 内的部分测试针对当前 Placeholder ID 和结果。替换正式剧情后，应由开发成员同步更新这些用例，不能把旧示例测试失败当作新剧情一定出错。命令 `npm run validate` 始终检查当前数据。

## 9. 正式剧情替换与科学来源

1. 先把团队批准的场景、选择和结局列成节点图；保留并参考原有剧情文档。
2. 在 `initialState` 定义必要变量，再把正式内容写入 `nodes`。
3. 更新 `startNodeId`；删除不再使用的 Placeholder 节点，避免留下不可到达节点。
4. 发布内容变更时增加 `version`；`id` 在同一故事内保持稳定。旧版本存档会显示安全重置提示，不会偷偷迁移到错误路线。
5. 校验每个目标 ID、每个条件和各个结局的可达性。至少走一次每条路线。
6. 游戏名称、按钮文字、首页说明统一在 `src/ui-copy.js` 替换；不是引擎代码。
7. 经团队核实后才补充可选科学元数据：

```js
metadata: {
  scienceNote: "",       // 后续填写经团队核实的解释
  lectureReference: ""   // 后续填写讲义名、讲次、页码等来源
}
```

当前版本只预留并验证这两个字符串字段，不自动展示科学内容。不要在本阶段添加未经核实的物理解释。团队之后若需要科学注释面板，可由开发成员在 UI 层添加，剧情数据和引擎无需改写。

存档只保存故事版本、当前节点、变量、访问记录和选择历史。恢复时按历史重走路线并核对状态，拒绝不一致的文件。单局最多 5,000 次选择，导入文件不超过 1 MiB。修改正式剧情前先导出旧进度；修改后若版本不兼容，重新开始。
