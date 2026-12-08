# MiniOJ 开发路线图

> 每个 Phase 结束都有可演示成果。原则：严格分期、小步提交、每周都有 commit。

## Phase 0：地基 ✅

**目标**：仓库上线 + 第一个可看的页面。

- [x] 建立 Git 仓库、.gitignore、README
- [x] 目录骨架：frontend / backend / judge / docs
- [x] 静态题目列表页（纯 HTML/CSS/JS，不连后端）
- [ ] 学习补充：HTML 语义化标签、CSS Flexbox、Git 分支工作流

**学习要点**：Git 基本流（init → branch → commit → push → PR）、HTTP 页面如何被浏览器渲染。

## Phase 1：后端起步

**目标**：用 Swagger 能调试的一套 API。

- [ ] Python 虚拟环境 + FastAPI + SQLAlchemy 安装
- [ ] 数据建模：`users`、`problems`、`submissions` 三张核心表（先画 ER 图）
- [ ] 用户注册 / 登录（密码哈希 bcrypt + JWT）
- [ ] 题目 CRUD API（管理员出题、用户看题）
- [ ] pytest 单元测试

**学习要点**：RESTful 设计、ORM 与手写 SQL 的关系、密码为何不能明文存。

## Phase 2：判题机核心（项目灵魂）

**目标**：独立可测试的 `judge` C++ 模块。

- [ ] 接收源码 → `g++` 编译（捕获编译错误 → CE）
- [ ] `fork/exec` 运行，`setrlimit` 限制 CPU 时间与内存
- [ ] 输出对比判定：AC / WA；超时 → TLE；崩溃 → RE；超内存 → MLE
- [ ] 先做"不安全版"直跑，再引入 Docker 沙箱（`--memory`、`--cpus`、断网）
- [ ] 判题机单元测试（构造各类提交样例）

**学习要点**：进程生命周期、系统资源限制、为什么判题必须沙箱隔离。

## Phase 3：前后端打通

**目标**：注册 → 看题 → 提交 → 实时判题结果的完整闭环。

- [ ] Vue 3 + Vite + Router + Pinia + Axios
- [ ] 页面：题目列表、题目详情（CodeMirror 编辑器）、提交记录、判题结果
- [ ] 数据库表模拟任务队列，判题机作为独立进程消费
- [ ] 判题结果轮询（Phase 5 升级为 WebSocket）

## Phase 4：部署上线

**目标**：一个能写进简历的公网网址。

- [ ] 各组件 Dockerfile
- [ ] docker-compose.yml 编排（web + api + judge + db）
- [ ] 部署到云服务器或 Railway / Fly.io
- [ ] GitHub Actions：push 自动跑测试

## Phase 5：锦上添花（长期）

- [ ] 排行榜、比赛模式、题目标签与搜索
- [ ] Redis 消息队列 + WebSocket 推送
- [ ] 判题并发优化、缓存
- [ ] 架构设计文档（作品集点睛之笔）
