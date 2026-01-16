# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

**名称：** chrome-mock-extension（蜃楼海市）
**用途：** Chrome 扩展程序（Manifest V3），用于拦截和模拟 HTTP/XHR 请求
**技术栈：** React 18, TypeScript, Webpack, TailwindCSS, Ant Design, Dexie.js

## 构建命令

```bash
npm run dev    # 开发模式构建（带监听）
npm run build  # 生产模式构建
```

## 架构

### 扩展组件

- **background** (`src/background/index.ts`)：管理 `declarativeNetRequest` 规则，用于 URL 转发（responseType: "url"）
- **content** (`src/content/index.ts`)： popup/panel 与注入脚本之间的消息中心；处理 IndexedDB 操作
- **injected** (`src/injected/index.ts`)：通过 monkey-patch `XMLHttpRequest.prototype` 拦截和模拟响应
- **popup** (`src/popup/`)：React UI，用于管理模拟规则（宽度: 700px）
- **panel** (`src/panel/`)：DevTools 面板，用于网络请求监控

### 数据流

```
Popup <--message--> Content Script <--FROM_PAGE event--> Injected Script
                     |
                     v
              IndexedDB (Dexie.js)
```

### 响应类型

- `json`：静态 JSON 响应
- `function`：通过 JavaScript 函数动态生成响应
- `url`：通过 `declarativeNetRequest` 转发到另一个 URL

### URL 匹配优先级

1. 精确匹配 (`url === requestUrl`)
2. 正则表达式匹配
3. 包含匹配

### 数据库 Schema

```typescript
db.version(1.2).stores({
  rules: "++id, host, url, createdAt, updatedAt"
});
```

## 关键文件

| 文件 | 用途 |
|------|------|
| `src/types/index.ts` | 核心类型定义（RuleItem, RuleMessage） |
| `src/db/db.ts` | Dexie.js IndexedDB 配置 |
| `src/injected/utils/index.ts` | URL 匹配工具函数 |

## 路径别名

`@/*` 映射到 `./src/*`
