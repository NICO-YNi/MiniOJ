# MiniOJ —— 在线判题系统

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)

![C++](https://img.shields.io/badge/C%2B%2B-17-blue.svg)

![Vue](https://img.shields.io/badge/Vue-3-green.svg)

![Status](https://img.shields.io/badge/status-in%20progress-orange.svg)

> 大二学生边学边做的全栈项目：在线提交代码，系统自动编译、沙箱运行并判定结果。用 C++ 写判题机，Python + FastAPI 做后端，Vue 3 做前端——把「写代码」变成「能跑的产品」。

## 判题结果说明

| 缩写  | 全称                    | 含义    |
| --- | --------------------- | ----- |
| AC  | Accepted              | 通过    |
| WA  | Wrong Answer          | 答案错误  |
| TLE | Time Limit Exceeded   | 超时    |
| MLE | Memory Limit Exceeded | 内存超限  |
| RE  | Runtime Error         | 运行时错误 |
| CE  | Compile Error         | 编译错误  |

## 技术栈

| 层   | 技术                                 | 说明                              |
| --- | ---------------------------------- | ------------------------------- |
| 前端  | Vue 3 + Vite                       | 题目列表 / 详情 / 代码编辑器 / 提交记录 / 排行榜  |
| 后端  | Python + FastAPI + SQLAlchemy      | 用户、题目、提交、任务队列                   |
| 判题机 | C++                                | 编译 + 限时限内存运行 + 输出对比，Docker 沙箱隔离 |
| 数据库 | MySQL                              | 用户、题目、提交数据                      |
| 部署  | Docker Compose + GitHub Actions CI | 公网可访问（Phase 4）                  |

## 架构

```mermaid
flowchart LR
    A["浏览器前端<br/>Vue 3"] -->|HTTP| B["Python 后端<br/>FastAPI"]
    B -->|任务| C["C++ 判题机<br/>编译 + 沙箱运行"]
    B --> D[("MySQL 数据库")]
    C -->|判定结果| B
    B -->|JSON| A
```

## 已完成功能（Phase 0 ✅）

- 静态题目列表页：7 道示例题，难度标签 + 通过率
- 搜索：按题号或标题实时过滤
- 难度筛选：全部 / 简单 / 中等 / 困难
- **通过率排序**：点击表头切换升序 / 降序
- Git 工作流：分支开发 → 合并 → 推送 GitHub

## 界面预览

把浏览器截图保存为 `docs/screenshot.png`，即可在此显示：

```html
<p align="center">
  <img src="docs/screenshot.png" alt="题目列表页预览" width="720">
</p>
```

## 快速开始（Phase 0）

静态页面，零依赖：

```bash
cd frontend
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 路线图（6 期）

- [x] **Phase 0**：Git 仓库 + 静态题目列表页（HTML/CSS/JS）✅
- [ ] **Phase 1**：FastAPI 后端，用户注册/登录（JWT）、题目 CRUD、数据表建模
- [ ] **Phase 2**：C++ 判题机（fork/exec、setrlimit、Docker 沙箱）
- [ ] **Phase 3**：Vue 3 前端打通「提交 → 判题」完整闭环
- [ ] **Phase 4**：Docker 部署 + GitHub Actions CI，公网上线
- [ ] **Phase 5**：排行榜、比赛模式、WebSocket 判题推送、性能优化

完整学习记录见 [docs/roadmap.md](docs/roadmap.md)。

## 目录结构

```
MiniOJ/
├── frontend/          # 前端（Phase 0 静态页，Phase 3 迁移 Vue 3）
├── backend/           # FastAPI 后端
│   ├── app/
│   │   ├── routers/   # API 路由
│   │   ├── models/    # 数据库模型
│   │   └── services/  # 业务逻辑
│   └── tests/
├── judge/             # C++ 判题机
│   ├── src/
│   └── tests/
├── docs/              # 设计文档 + 截图
└── .github/workflows/ # CI
```

## License

[MIT](LICENSE)
