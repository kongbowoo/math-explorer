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
| 功能 | 桌面端 | 手机端 |
| --- | --- | --- |
| **首页与学习路线** — 课程体系、进度和入口 | <a href="docs/screenshots/home-desktop.jpg"><img src="docs/screenshots/home-desktop.jpg" width="540" alt="首页与学习路线桌面端"></a> | <a href="docs/screenshots/home-mobile.jpg"><img src="docs/screenshots/home-mobile.jpg" width="180" alt="首页与学习路线手机端"></a> |
| **课程学习** — 原理、例题、变式、讲题 | <a href="docs/screenshots/curriculum-desktop.jpg"><img src="docs/screenshots/curriculum-desktop.jpg" width="540" alt="课程学习桌面端"></a> | <a href="docs/screenshots/curriculum-mobile.jpg"><img src="docs/screenshots/curriculum-mobile.jpg" width="180" alt="课程学习手机端"></a> |
| **动画图解** — 数量关系、逐步推导、播放控制 | <a href="docs/screenshots/animation-desktop.jpg"><img src="docs/screenshots/animation-desktop.jpg" width="540" alt="动画图解桌面端"></a> | <a href="docs/screenshots/animation-mobile.jpg"><img src="docs/screenshots/animation-mobile.jpg" width="180" alt="动画图解手机端"></a> |
| **奥数闯关** — 逐关解锁、星级、经验值 | <a href="docs/screenshots/challenge-desktop.jpg"><img src="docs/screenshots/challenge-desktop.jpg" width="540" alt="奥数闯关桌面端"></a> | <a href="docs/screenshots/challenge-mobile.jpg"><img src="docs/screenshots/challenge-mobile.jpg" width="180" alt="奥数闯关手机端"></a> |
| **讲题白板** — 知识点任务、智能笔、图形工具与讲解提纲 | <a href="docs/screenshots/whiteboard-desktop.jpg"><img src="docs/screenshots/whiteboard-desktop.jpg" width="540" alt="讲题白板桌面端"></a> | <a href="docs/screenshots/whiteboard-mobile.jpg"><img src="docs/screenshots/whiteboard-mobile.jpg" width="180" alt="讲题白板手机端"></a> |
| **学习报告** — 掌握率、正确率、讲题评分、趋势 | <a href="docs/screenshots/report-desktop.jpg"><img src="docs/screenshots/report-desktop.jpg" width="540" alt="学习报告桌面端"></a> | <a href="docs/screenshots/report-mobile.jpg"><img src="docs/screenshots/report-mobile.jpg" width="180" alt="学习报告手机端"></a> |
| **错题本** — 课程与闯关错题分类复习 | <a href="docs/screenshots/review-desktop.jpg"><img src="docs/screenshots/review-desktop.jpg" width="540" alt="错题本桌面端"></a> | <a href="docs/screenshots/review-mobile.jpg"><img src="docs/screenshots/review-mobile.jpg" width="180" alt="错题本手机端"></a> |
<!-- SCREENSHOT_GALLERY_END -->

## 核心功能

- **可视化教学**：51 课配套图解，优先使用线段图、平面模型和数学白板；适合空间表达的 8 类场景采用 Three.js。支持分步播放、调速、重置和可选语音讲解。
- **独立变式与讲题**：通过新题检验迁移能力，并用讲题追问和家长五维评价检查是否真正理解。
- **游戏化闯关**：15 个单元关卡和 1 个终极挑战，按顺序解锁，达到正确率 80% 通关（题数向上取整）；满分 3 星，至少 80% 2 星，至少 50% 1 星，无倒计时。
- **智能讲题白板**：选知识点得到讲题任务，可用鼠标、触控笔或手指绘图，自动识别近似直线和平滑曲线，支持形状工具、撤销、重做、清空、作品保存和删除。
- **量化报告与错题复习**：区分掌握率、覆盖率、独立练习正确率和讲题评分，统计六大领域、近七天趋势及闯关成绩，推荐待巩固知识点。
- **隐私与响应式布局**：支持用户名注册与登录（无需邮箱），登录后学习进度、闯关、错题、讲题作品和报告可跨设备同步；访客模式仍保留本地记录，登录后可主动导入。录音需获得浏览器麦克风许可，仅在当前页面回听。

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

- [账号与同步配置](docs/SUPABASE_SETUP.md)
- [闯关设计说明](docs/CHALLENGE.md)
- [图解审校记录](docs/VISUAL_AUDIT.md)

