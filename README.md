# 智能任务管理系统（Node.js + Express + Supabase）

《低代码开发实践》课堂练习二项目：用 AI 生成代码，Node.js 提供接口和页面，Supabase 存数据，Vercel 部署上线。

## 项目结构

```
task-manager/
├── server.js           # Node.js + Express 服务器（提供 API + 托管页面）
├── package.json        # 项目依赖清单（express、@supabase/supabase-js）
├── vercel.json         # Vercel 部署配置
├── public/
│   └── index.html      # 前端页面（浏览器里看的）
└── supabase/
    └── schema.sql      # 建表 SQL（Supabase SQL Editor 里执行）
```

## 运行步骤

1. 在 Supabase（https://supabase.com）新建项目（Name：task-manager-郭瑞龙，Region：Singapore）。
2. 打开 SQL Editor → New query，粘贴 `supabase/schema.sql` 的全部内容 → Run，看到 Success 即可。
3. 在 Supabase 项目 Project Settings → API 里复制：
   - Project URL
   - anon public key
4. 把这两项填到 `server.js` 顶部（或本地运行时设置环境变量 `SUPABASE_URL`、`SUPABASE_ANON_KEY`）。
5. 本地运行：
   ```
   npm install
   node server.js
   ```
   浏览器打开 http://localhost:3000
6. 部署：推到 GitHub 后在 Vercel Import 该仓库，或直接 `vercel --prod`。

## 页面功能

- 输入框 + 优先级下拉（高/中/低）添加任务
- 任务列表显示标题、优先级、完成状态，按创建时间倒序
- 每条任务有「完成/未完成」切换按钮和「删除」按钮
- 按优先级筛选（全部/高/中/低）
- 中文界面，已完成任务加删除线