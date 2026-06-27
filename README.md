# 问鼎｜君主决策录

一个基于 Next.js 的文字探索类历史策略游戏 MVP。玩家扮演君主，在不同历史时期中连续决策，影响经济、军事、外交、民心、朝堂稳定等国家状态，并走向不同结局。

线上预览：

https://monarch-history-game.vercel.app

## 功能

- 6 个可玩历史时期：中国 3 个、海外 3 个
- 每个时期 10 个关键事件节点
- 每个事件提供多项选择，并影响国家状态
- 多结局判定：统一、偏安、崩溃、中兴、外患等
- 剧情数据与页面组件分离，便于扩展
- 响应式页面，支持桌面端和移动端
- 本地自动存档，支持重开与切换时期
- 历史场景配图增强沉浸感

## 技术栈

- Next.js
- React
- TypeScript
- Tailwind CSS
- 本地 TypeScript 数据配置

## 本地运行

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

## 构建

```bash
npm run build
npm run start
```

## 主要目录

```text
app/                 页面路由
components/game/     游戏相关组件
data/eras/           历史时期与剧情数据
hooks/               前端状态与存档 Hook
lib/game-engine.ts   决策、状态变化、结局判定
types/game.ts        游戏类型定义
public/images/eras/  历史场景配图
```

## 扩展新历史时期

在 `data/eras/` 下新增一个时期配置文件，并在 `data/eras/index.ts` 中导出即可。一个时期通常包含：

- 基础信息：名称、地区、难度、标签、封面图
- 初始国家状态
- 核心人物
- 事件节点数组
- 选项效果与跳转
- 多个结局配置

核心渲染逻辑不依赖具体时代内容，所以新增剧情主要是补充数据。

## 环境变量

本游戏核心玩法不依赖后端环境变量。仓库包含 `.env.example` 作为后续扩展账号、图片生成、存储、支付等能力的占位示例。

真实密钥请放在 `.env.local`，不要提交到 GitHub。
