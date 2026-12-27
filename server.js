// 智能任务管理系统 —— Node.js + Express + Supabase
const path = require('path');
const express = require('express');
const { createClient } = require('@supabase/supabase-js');

// ====== Supabase 密钥（两种方式二选一）======
// 方式一（本地运行推荐）：设置环境变量 SUPABASE_URL / SUPABASE_ANON_KEY
// 方式二（课堂简单做法）：直接把下面两行的占位内容换成你自己的
//   Supabase 控制台 -> Project Settings -> API 里复制 Project URL 和 anon public key
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://dkonwtysbghqiikanhkb.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'sb_publishable_LocxviI6cmU-NEuPBFF-4w_4-gU1XMx';
// ==========================================

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PRIORITIES = ['高', '中', '低'];

// 获取任务列表：按创建时间倒序，可按优先级筛选
app.get('/api/tasks', async (req, res) => {
  try {
    const { priority } = req.query;
    let query = supabase.from('tasks').select('*').order('created_at', { ascending: false });
    if (priority && priority !== '全部') {
      if (!PRIORITIES.includes(priority)) {
        return res.status(400).json({ error: '优先级只能是 高 / 中 / 低' });
      }
      query = query.eq('priority', priority);
    }
    const { data, error } = await query;
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
});

// 添加任务
app.post('/api/tasks', async (req, res) => {
  try {
    const title = String(req.body.title || '').trim();
    const priority = req.body.priority || '中';
    if (!title) return res.status(400).json({ error: '任务标题不能为空' });
    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: '优先级只能是 高 / 中 / 低' });
    }
    const { data, error } = await supabase
      .from('tasks')
      .insert({ title, priority })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
});

// 切换完成状态
app.patch('/api/tasks/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: '任务 id 不合法' });
    const { data, error } = await supabase
      .from('tasks')
      .update({ completed: !!req.body.completed })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
});

// 删除任务
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: '任务 id 不合法' });
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
});

// 本地运行：node server.js  ->  http://localhost:3000
// Vercel 部署：platform 会把 app 当作云函数导出，不需要 listen
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`智能任务管理系统已启动：http://localhost:${PORT}`));
}

module.exports = app;