# AI 安全能力评估 · OWASP LLM Top 10

基于 OWASP LLM Top 10 的交互式安全测评 SPA。覆盖 7 个核心安全领域，共 21 道题目。

# Preview

<img width="1316" height="1768" alt="image" src="https://github.com/user-attachments/assets/3f6b60df-a77e-466c-adda-88883abae411" />

🔗 **[在线体验](https://fb0sh.github.io/OWASP-LLM-Online-Test/)**

## 测评内容

| 章节 | 领域 | 题目数 |
|------|------|--------|
| 1 | Prompt Injection（提示注入） | 4 |
| 2 | Indirect Prompt Injection（间接提示注入） | 3 |
| 3 | Sensitive Information Disclosure（敏感信息泄露） | 4 |
| 4 | Excessive Agency（过度权限） | 3 |
| 5 | Insecure Output Handling（不安全的输出处理） | 2 |
| 6 | Supply Chain Vulnerabilities（供应链安全） | 3 |
| 7 | Threat Modeling（威胁建模） | 2 |

## 题型

- **单选题** — 从多个选项中选择一个正确答案
- **多选题** — 选择所有符合题意的选项
- **排序题** — 将选项按风险程度或攻击路径顺序排列

## 评分等级

| 得分 | 等级 |
|------|------|
| 0–30 | Beginner（初级） |
| 31–50 | Understands Concepts（理解概念） |
| 51–70 | Can Analyze Single Risks（分析单一风险） |
| 71–85 | Can Analyze AI Applications（分析 AI 应用） |
| 86–100 | Junior AI Security Reviewer（初级 AI 安全评审员） |

## 本地开发

```bash
npm install
npm run dev      # 开发服务器
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## 部署

- GitHub Pages: 推送至 `main` 分支后自动部署
- 也可将 `dist/` 目录部署至任意静态托管服务

## 技术栈

- Vite + React + TypeScript
- 纯 CSS 书卷风格设计
- 响应式布局
