# 数学思维探索馆：图解质量审查记录

审查日期：2026-12-18  
审查范围：51 个课程二维 SVG 模型，每个模型的 3 个教学关键帧（共 153 帧）。

## 审查结果

| 检查项 | 结果 |
|---|---:|
| 课程图解模型 | 51 / 51 |
| 关键帧渲染 | 153 / 153 |
| SVG 结构异常 | 0 |
| 文字越出 800×300 画布 | 0 |
| 文字相互重叠候选 | 0 |
| 浏览器渲染 | Chromium |
| 桌面总览 | 3 张关键帧联系表 |

检查由 `tests/visual-audit.test.cjs` 执行，截图与 JSON 报告作为 GitHub Actions artifact 保存。文字重叠检测采用边界框启发式，不能替代人工判断；颜色、数学语义、动画连续性仍需结合课程内容审查。

## 本轮修正

1. **假设法（assume）**：中间关键帧此前仍显示 20 题全对，却出现“一道改错”的说明，图文不一致。现改为先标出 3 道待核对题，说明假设分 80、实际分 56、相差 24，每改错一道减少 8 分；最后确认 17 道正确、3 道错误。
2. **相遇与再次相距（cases）**：分别展示相遇前 4 小时和相遇后 6 小时两种解，避免只给出单一答案。
3. **动画帧一致性**：关键帧均以课程模型的三个步骤生成；回归测试对假设法和行程分情况增加了针对性断言。

## 本轮覆盖的 51 个图解模型

`sumdiff`、`dilution`、`concentrate`、`diffratio`、`surplus`、`grass`、`ageapp`、`weekday`、`unitprice`、`regroup`、`summultiple`、`diffmultiple`、`scaleup`、`boat`、`clock`、`proportion`、`profit`、`interest`、`magic`、`pigeonhole`、`trianglecount`、`lcm`、`minimum`、`classify`、`triangle`、`trapezoid`、`ratio`、`coal`、`square`、`simplify`、`lines`、`decimal`、`meeting`、`chase`、`chicken`、`plant`、`balance`、`work`、`train`、`concrete`、`trial`、`average`、`knockout`、`bottle`、`assume`、`ages`、`dog`、`cases`、`adjust`、`letters`、`borrow`。

## 教材级验收原则

- 数学条件、单位、数量关系与最终答案必须一致。
- 图形长度、面积、份数、点阵数量应表达真实关系；非按比例示意时需明确标注“示意图”。
- 每一步只突出当前要理解的关系，不提前泄露答案或制造错误暗示。
- 动画过程必须与公式、旁白、推导白板同步。
- 优先二维图解；只有确实需要空间认知的内容才提供可选三维模型。
- 桌面与手机端均需检查文字可读性、控件可用性和画布边界。

## 尚未宣称完成的工作

本报告是 51 套二维图解的首轮视觉与关键帧审查，不等同于完整的教材出版审定。三维模型的十个可选场景、课程正文与题目答案、不同浏览器及真实移动设备上的可读性，仍需独立验收。后续发现数学条件或图形表达不严谨时，应优先修正课程本身，而不是只调整颜色或动画。
