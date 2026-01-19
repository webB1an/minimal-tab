<div align="center">

# 🚀 Minimal Tab - Ultimate New Tab

**一款高度可定制、专注效率的浏览器新标签页**

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=flat-square&logo=tailwindcss)

</div>

---

## ✨ 功能特性

| 功能 | 描述 |
|------|------|
| 🕐 **时间显示** | 优雅的时钟展示，支持 12/24 小时制切换 |
| 🌤️ **天气小部件** | 实时天气信息，支持自定义城市 |
| 🍅 **番茄钟计时器** | 内置番茄工作法，可自定义工作/休息时长 |
| ✅ **待办事项** | 简洁高效的任务管理，本地持久化存储 |
| 🔍 **统一搜索** | 多搜索引擎一键切换 |
| 🔗 **快速链接** | 自定义收藏常用网站 |
| 🎨 **个性化背景** | 自定义背景图片、模糊度、暗度 |
| 🌍 **多语言** | 支持中英文切换 |

---

## 🖼️ 预览

> 添加你的应用截图

---

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式**: TailwindCSS 3
- **图标库**: Lucide React
- **存储**: Chrome Storage API

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16
- pnpm / npm / yarn

### 安装运行

```bash
# 克隆项目
git clone https://github.com/your-username/minimal-tab.git
cd minimal-tab

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build
```

### 作为浏览器扩展安装

1. 运行 `pnpm build` 生成 `dist` 目录
2. 打开 Chrome 浏览器，进入 `chrome://extensions/`
3. 开启「开发者模式」
4. 点击「加载已解压的扩展程序」
5. 选择项目的 `dist` 目录
6. 打开新标签页即可体验！

---

## 📁 项目结构

```
src/
├── components/          # 组件
│   ├── PomodoroTimer.tsx   # 番茄钟
│   ├── QuickLinks.tsx      # 快速链接
│   ├── SearchBar.tsx       # 搜索栏
│   ├── SettingsPanel.tsx   # 设置面板
│   ├── TimeDisplay.tsx     # 时间显示
│   ├── TodoList.tsx        # 待办事项
│   ├── TopSites.tsx        # 常用站点
│   └── WeatherWidget.tsx   # 天气组件
├── services/            # 服务层
├── utils/               # 工具函数
├── types.ts             # 类型定义
├── App.tsx              # 主应用
└── index.tsx            # 入口文件
```

---

## ⚙️ 配置说明

所有设置均可通过右下角的「设置」按钮进行调整：

- **用户信息**: 设置个性化问候语中的用户名
- **时间格式**: 12/24 小时制切换
- **天气城市**: 设置天气显示的城市
- **番茄钟**: 自定义工作和休息时长
- **背景**: 自定义背景图片 URL、模糊度、暗度
- **语言**: 中文/English 切换

---

## 📄 许可证

MIT License © 2024

---

<div align="center">

**Made with ❤️ for productivity**

</div>
