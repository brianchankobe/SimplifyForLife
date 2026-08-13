# Spec: 断舍离与复盘清单 (Decluttering & Reflection Checklist)

## 1. 目标 (Objective)
构建一个轻量级的 HTML 表格工具，帮助用户管理积压的网页链接，进行定期的“断舍离”与复盘反思。
**核心场景**：梳理未处理的页面、灵感和待办事项。
**用户画像**：需要极简工具管理认知负荷的个人用户。
**核心功能**：
- 两列核心展示：1. 页面链接（及标题） 2. 保留/打开的原因。
- 状态分类：能够将链接标记为“核心任务”（高优先级）或“放入等待”（Waiting List）。
- 数据持久化：基于浏览器 LocalStorage 本地存储。
- 数据迁移：支持导出/导入 JSON，以解决跨浏览器或 `file://` 与 `http://` 协议间的数据隔离问题。

## 2. 技术栈 (Tech Stack)
- 原生 HTML5 / CSS3 / Vanilla JavaScript (ES6+)
- 无需构建工具，无外部重型依赖（如 React/Vue）。
- 存储：LocalStorage API, Blob API (用于 JSON 导出)。

## 3. 命令 (Commands)
由于是单文件/纯前端项目，无复杂构建命令。
- **运行 (Dev)**: 直接双击在浏览器中打开 `index.html`，或使用本地服务器 `python3 -m http.server 8000` / `npx serve`。
- **测试 (Test)**: 浏览器手动功能验证（增删改查、导入导出）。

## 4. 项目结构 (Project Structure)
项目采用基础分离结构，便于维护：
```text
/
├── index.html       # 主页面（结构与核心模板）
├── style.css        # 样式文件（极简黑白表格设计）
├── app.js           # 业务逻辑（数据增删改查、LocalStorage、JSON 导入导出）
└── SPEC.md          # 需求说明文档
```

## 5. 代码风格 (Code Style)
- 界面风格：**极简黑白**，去除多余修饰，专注于表格内容本身。
- 语义化 HTML，清晰的 DOM 结构。
- 采用原生 ES6+ 语法，模块化函数设计。
- 示例：
  ```javascript
  // 数据结构示例
  const item = {
    id: Date.now().toString(),
    url: 'https://example.com',
    reason: '研究这个库的源码实现',
    status: 'core', // 'core' | 'waiting' | 'done'
    createdAt: new Date().toISOString()
  };
  ```

## 6. 测试策略 (Testing Strategy)
- **手动测试**：在 Chrome 等现代浏览器环境下验证 LocalStorage 读写。
- **协议兼容性验证**：验证在 `file://` 协议下直接打开 HTML 文件时，JSON 导出下载功能是否正常（依赖 Blob 对象而非 data URI）。

## 7. 边界限制 (Boundaries)
- **Always do (必须做)**：保证工具的轻量化；确保数据绝对本地化，不发往任何外部服务器；保持导出/导入功能以防数据丢失。
- **Ask first (需确认)**：在引入任何外部第三方依赖（如 UI 框架、图标库等）之前必须先询问。
- **Never do (绝对不做)**：引入需要 Node.js 或数据库等后端支持的特性；破坏在无网络环境下的可用性。

## 8. 成功标准 (Success Criteria)
- 用户可以添加包含“链接”和“理由”的条目。
- 列表可以按“核心任务”和“等待列表”进行状态切换或筛选。
- 刷新页面后，所有数据通过 LocalStorage 完整保留。
- 用户可以将数据一键导出为 JSON 文件，并能成功重新导入。
