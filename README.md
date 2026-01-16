# 蜃楼海市 - Chrome Mock 数据插件

一个用于拦截并 Mock HTTP/XHR 请求的 Chrome 插件（Manifest V3）。

## 功能特性

- **XHR 请求拦截**：通过 monkey-patch XMLHttpRequest 拦截页面请求
- **多种 Mock 方式**：
  - **JSON** - 返回静态 JSON 数据
  - **自定义函数** - 通过 JavaScript 函数动态生成响应
- **路径参数匹配**：支持 `{param}` 占位符，灵活匹配 URL
- **规则管理**：通过 Popup 界面添加、编辑、启用/禁用规则
- **数据持久化**：使用 IndexedDB 存储规则配置

## 使用说明

### URL 匹配类型

| 类型 | 说明 | 示例 |
|------|------|------|
| **精确** | 完全匹配 URL | `https://api.example.com/users` |
| **路径参数** | 支持 `{param}` 占位符 | `/api/users/{id}` 可匹配 `/api/users/123` |

路径参数示例：
- 规则 URL：`/api/users/{id}?status={status}`
- 实际请求：`/api/users/123?status=active`
- 匹配参数：`{ id: "123", status: "active" }`

### 响应类型

**JSON** - 返回静态 JSON 数据：
```json
{
  "code": "00000",
  "data": [],
  "message": "成功"
}
```

**自定义函数** - 动态生成响应：
```javascript
function mockHandler(url, body, params) {
  // url - 请求的完整 URL
  // body - POST 请求的 body（JSON 对象），GET 请求为 undefined
  // params - 路径参数匹配到的参数，如 { id: "123", status: "active" }
  return {code: "00000", data: params, message: "成功"}
}
```

## 安装方式

1. 克隆项目并安装依赖：

   ```bash
   npm install
   ```

2. 构建项目：

   ```bash
   npm run build
   ```

3. 在 Chrome 中加载扩展：
   - 打开 `chrome://extensions/`
   - 开启「开发者模式」
   - 点击「加载已解压的扩展程序」
   - 选择项目目录

## 开发

```bash
npm run dev    # 开发模式（监听文件变化）
```

开发时修改源码后，重新加载扩展即可看到更新。

## 技术栈

- React 18 + TypeScript
- Webpack 5
- TailwindCSS + Ant Design
- Dexie.js (IndexedDB)
- CodeMirror (代码编辑器)

## 项目结构

```
src/
├── background/    # 后台 Service Worker
├── content/       # Content Script
├── injected/      # 注入脚本（XHR 拦截）
├── popup/         # 弹窗界面
├── panel/         # DevTools 面板
├── db/            # IndexedDB 配置
├── types/         # 类型定义
└── utils/         # 工具函数
```
