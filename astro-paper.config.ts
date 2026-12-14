import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // 部署到 Vercel 后，把这里换成你的 vercel.app 地址或自己的域名
    url: "https://chenglang-blog.vercel.app/",
    title: "程朗的博客",
    description: "记录生活、跑步和作品。",
    author: "程朗",
    profile: "https://chenglang-blog.vercel.app/",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 10,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [],
});
