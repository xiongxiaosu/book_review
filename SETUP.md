# 上线配置

这个目录是可上线版本，使用 Next.js + Supabase。

## 需要你自己申请的账号

- Supabase：用于数据库和邮箱登录。
- Vercel：用于部署网站。

账号需要你自己创建，因为会绑定你的邮箱、项目归属和可能的计费信息。

## Supabase 配置

1. 新建 Supabase project。
2. 进入 SQL Editor。
3. 执行 `supabase/schema.sql`。
4. 进入 Project Settings -> API，复制：
   - Project URL
   - anon public key
5. 在本地创建 `.env.local`：

```bash
NEXT_PUBLIC_SUPABASE_URL=你的 Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 anon public key
```

## 本地运行

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

## Vercel 部署

1. 把 `webapp` 作为 Vercel 项目根目录。
2. 在 Vercel Project Settings -> Environment Variables 添加：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. 部署后，把 Vercel 域名加入 Supabase Auth 的允许跳转地址。

## 当前功能

- 邮箱 magic link 登录。
- 一个用户对一本书只能有一条评价，再次提交会更新。
- 评价保存到 Supabase `reviews` 表。
- 分层评分优先使用真实用户评价；某阶段少于 3 条评价时显示编辑标注。
- 书籍数据目前仍在代码里，后续可以迁移到数据库。
