# PSAistudio - SaaS 支付平台

一个基于 Next.js、Tailwind CSS 和 TypeScript 构建的现代化 SaaS 支付网站，通过 EdgeOne Pages 云函数部署。

## 功能特性

- **安全支付** — 符合 PCI 标准的支付处理，端到端加密与欺诈检测。
- **订阅计费** — 灵活的周期性计费，支持试用、优惠券、按比例计费和多套餐订阅。
- **开发者优先 API** — RESTful API，提供 SDK、Webhook 和沙箱环境。
- **响应式设计** — 适配桌面端与移动端，提供最佳用户体验。
- **TypeScript** — 全栈类型安全。
- **数据驱动内容** — 所有文本内容集中管理于 `src/data/content.ts`，便于维护和国际化。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Next.js 15、React 19、TypeScript |
| 样式 | Tailwind CSS 4、shadcn/ui |
| 后端 | Express.js（通过 EdgeOne 云函数） |
| 图标 | Lucide React |

## 项目结构

```
psaistudio-payment-website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css         # 全局样式
│   │   ├── layout.tsx          # 根布局与元数据
│   │   └── page.tsx            # 主页面
│   ├── components/ui/          # 可复用 UI 组件（shadcn/ui）
│   ├── data/
│   │   └── content.ts          # 集中式内容数据层
│   └── lib/
│       └── utils.ts            # 工具函数
├── cloud-functions/express/    # Express 云函数
│   └── [[default]].js
├── public/                     # 静态资源
├── package.json
└── edgeone.json                # EdgeOne Pages 配置
```

## 本地开发

### 环境要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
edgeone pages dev
```

访问 [http://localhost:8088](http://localhost:8088) 查看应用。

### 构建生产版本

```bash
edgeone pages build
```

## 部署到 EdgeOne Pages

1. 将代码推送到 GitHub 仓库。
2. 前往 [EdgeOne Pages 控制台](https://edgeone.ai/pages/new)。
3. 创建新项目，选择 GitHub 仓库作为来源。
4. 构建命令和输出目录将从 `edgeone.json` 自动识别。
5. 点击 **部署**。

[![Deploy with EdgeOne Pages](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?from=github&template=express-template)

## 文档

- [EdgeOne Pages 文档](https://pages.edgeone.ai/document/node-functions)
- [Next.js 文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Express.js 文档](https://expressjs.com)

## 许可证

MIT
