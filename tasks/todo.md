## Task 1: 初始化项目结构与 HTML 骨架
**Description:** 创建基础的 HTML 结构，包含输入表单（链接、理由）和展示表格。
**Acceptance criteria:**
- [x] 创建 `index.html`, `style.css`, `app.js`
- [x] `index.html` 包含正确的 `<head>` 及引入 CSS/JS
- [x] 页面包含标题、输入表单和数据表格区域
**Verification:** 浏览器打开 `index.html` 确认结构正确。
**Dependencies:** None
**Files likely touched:** `index.html`, `style.css`, `app.js`

## Task 2: 实现极简黑白风格 CSS
**Description:** 为页面编写 CSS，确保视觉风格极简、清晰，去除多余修饰。
**Acceptance criteria:**
- [x] 表格具有清晰的边框和间距
- [x] 交互元素（按钮、输入框）具备基础反馈效果（hover/focus）
- [x] 整体颜色仅使用黑、白、灰
**Verification:** 视觉审查符合极简黑白风格。
**Dependencies:** Task 1
**Files likely touched:** `style.css`

## Task 3: 封装 LocalStorage 状态管理
**Description:** 在 JS 中编写用于读取和保存数据到 LocalStorage 的核心方法。
**Acceptance criteria:**
- [x] 实现 `loadData()` 和 `saveData(data)` 函数
- [x] 数据结构应包含 `id`, `url`, `reason`, `status`, `createdAt`
**Verification:** 控制台测试函数能否正确读写 LocalStorage。
**Dependencies:** Task 1
**Files likely touched:** `app.js`

## Task 4: 实现数据添加及列表渲染
**Description:** 绑定表单提交事件，将新数据存入状态并渲染到表格中。
**Acceptance criteria:**
- [x] 表单提交时能收集 URL 和理由，并生成新数据对象
- [x] `renderTable()` 能够根据当前状态数据重新生成 DOM
- [x] 列表渲染时支持高亮“核心任务”与“等待列表”
**Verification:** 在页面中输入数据点击添加，表格应立即更新且刷新后不丢失。
**Dependencies:** Task 1, Task 3
**Files likely touched:** `index.html`, `app.js`

## Task 5: 实现状态切换及删除功能
**Description:** 允许用户在表格内切换每一项的状态，并提供删除按钮。
**Acceptance criteria:**
- [x] 每行数据提供下拉框或按钮切换状态 (Core / Waiting)
- [x] 每行数据提供删除按钮（已使用自定义 Modal 弹窗修复了原生 confirm 的体验问题）
- [x] 操作后立即更新 LocalStorage 并重新渲染
**Verification:** 点击操作后，表格响应且刷新页面状态保持一致。
**Dependencies:** Task 4
**Files likely touched:** `app.js`, `style.css`

## Task 6: 实现 JSON 数据导出功能
**Description:** 添加导出按钮，通过 Blob API 生成 JSON 文件供下载。
**Acceptance criteria:**
- [x] 页面中包含“导出 JSON”按钮
- [x] 点击后下载包含所有当前数据的 `.json` 文件
**Verification:** 点击导出，成功下载文件且内容格式正确。
**Dependencies:** Task 4
**Files likely touched:** `index.html`, `app.js`

## Task 7: 实现 JSON 数据导入功能
**Description:** 添加导入按钮（文件上传），解析上传的 JSON 并覆盖当前数据。
**Acceptance criteria:**
- [x] 页面中包含“导入 JSON”按钮（通常隐藏 `<input type="file">`）
- [x] 选择文件后解析 JSON，验证格式，并保存到 LocalStorage
- [x] 导入完成后自动重新渲染表格
**Verification:** 导入之前导出的 JSON 文件，表格能够正确展示该数据。
**Dependencies:** Task 6
**Files likely touched:** `index.html`, `app.js`
