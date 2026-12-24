# 数学思维探索馆 · Math Explorer

面向小学生的奥数学习、独立解题与讲题能力训练网站。将思维方法和应用题整合为同一套循序渐进的课程，让孩子从看懂图、会算题，进阶到能够独立讲清解题原因。

**[打开在线学习网站](https://kongbowoo.github.io/math-explorer/)** · 支持电脑、平板及手机浏览器。

## 学习体系

六个能力阶段、15 个单元、51 节课，每节遵循 **理解原理 → 例题图解 → 独立变式 → 讲给别人** 的学习闭环。

| 阶段 | 能力重点 |
| --- | --- |
| 数与运算基础 | 巧算、数位、周期、余数、整除 |
| 数量关系与数学建模 | 归一归总、和差倍比、线段图、平均数 |
| 计数、逻辑与解题策略 | 分类、规律、植树、抽屉原则、鸡兔同笼 |
| 变化中的不变量 | 年龄、借还、百分数、浓度 |
| 行程、效率与动态模型 | 相遇追及、特殊行程、工程与增长 |
| 几何与代数建模 | 隐含条件、字母表示、等量方程 |

课程达标：最近一次独立变式答对，且家长讲题评分达到 8/10（五项，每项 0–2 分）。观看动画本身不算达标。

## 功能截图

以下为实际网站浏览器截图，而非设计稿。截图中的学习状态仅用于界面展示，不代表孩子的真实学习成果。点击图片可查看原图。

<!-- SCREENSHOT_GALLERY_START -->
| 功能 | 桌面端 |
| --- | --- |
| **首页与学习路线** — 课程体系、进度和入口 | [![首页桌面](docs/screenshots/home-desktop.jpg)](docs/screenshots/home-desktop.jpg) |
| **课程学习** — 原理、例题、变式、讲题 | [![课程桌面](docs/screenshots/curriculum-desktop.jpg)](docs/screenshots/curriculum-desktop.jpg) |
| **动画图解** — 数量关系、分步推导、播放控制 | [![动画桌面](docs/screenshots/animation-desktop.jpg)](docs/screenshots/animation-desktop.jpg) |
| **奥数闯关** — 逐关解锁、星级、经验值 | [![闯关桌面](docs/screenshots/challenge-desktop.jpg)](docs/screenshots/challenge-desktop.jpg) |
| **讲题白板** — 知识点任务、智能笔、图形工具及讲解提纲 | [![白板桌面](docs/screenshots/whiteboard-desktop.jpg)](docs/screenshots/whiteboard-desktop.jpg) |
| **学习报告** — 课程掌握率、正确率、讲题评分、趋势 | [![报告桌面](docs/screenshots/report-desktop.jpg)](docs/screenshots/report-desktop.jpg) |
| **错题本** — 课程与闯关错题分类复习 | [![错题本桌面](docs/screenshots/review-desktop.jpg)](docs/screenshots/review-desktop.jpg) |
<!-- SCREENSHOT_GALLERY_END -->

## 核心功能

- **可视化教学**：51 课配套图解，优先使用线段图、平面模型和数学白板；适合空间表达的 8 类场景采用 Three.js。支持分步播放、调速、重置和可选语音讲解。
- **独立变式与讲题**：通过新题检验迁移能力，并用讲题追问和家长五维评价检查是否真正理解。
- **游戏化闯关**：15 个单元关卡和 1 个终极挑战，按顺序解锁，达到正确率 80% 通关（题数向上取整）；满分 3 星，至少 80% 2 星，至少 50% 1 星，无倒计时。
- **智能讲题白板**：选知识点得到讲题任务，可用鼠标、触控笔或手指绘图，自动识别近似直线和平滑曲线，支持形状工具、撤销、重做、清空、作品保存和删除。
- **量化报告与错题复习**：区分掌握率、覆盖率、独立练习正确率和讲题评分，统计六大领域、近七天趋势及闯关成绩，推荐待巩固知识点。
- **隐私与响应式布局**：无需注册，学习记录保存在当前浏览器，未跨设备同步。录音需获得浏览器麦克风许可，仅在当前页面回听。

## 技术与运行

纯前端静态站点，以 HTML、CSS、JavaScript 为基础；SVG 负责平面数学关系，Three.js 负责适用的三维场景，GSAP 负责动态过渡，KaTeX 负责公式排版。通过 GitHub Actions 构建、检查和发布到 GitHub Pages。

本地预览（需 Python 3；三维模块需按部署工作流下载，部分动画库使用 CDN）：

```bash
git clone https://github.com/kongbowoo/math-explorer.git
cd math-explorer
curl -fL https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js -o three.module.js
python -m http.server 8000
```

打开 `http://localhost:8000/`。

- [闯关设计说明](docs/CHALLENGE.md)
- [图解审校记录](docs/VISUAL_AUDIT.md)

