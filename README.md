# 程朗的博客

Astro + AstroPaper，部署在 Vercel。

## 写文章

在 `src/content/posts/` 里新建一个 `.md` 文件，照着 `hello.md` 的格式写，提交到 GitHub 后 Vercel 会自动更新。

## 本地运行

```bash
npm install
npm run dev
```

## 部署

把仓库导入 Vercel，直接 Deploy，其他设置不用改。部署后把 `astro-paper.config.ts` 里的 `url` 换成实际地址。
