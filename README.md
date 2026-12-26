# Cloud Files (UI 预设计版)

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](LICENSE)


- 移动端：底部导航 + 浮动任务抽屉
- 桌面端：侧边栏 + 顶栏搜索 + 网格/列表
- 模块化：components / hooks / utils 分层
- R2：当前直连（仅测试），后续切换到 /api 代理


## 本地开发
```bash
npm i
npm run dev
```

## 上传鉴权

在 Cloudflare Pages 项目的生产和预览环境中分别将 `UPLOAD_TOKEN` 配为加密 Secret。客户端通过 `x-auth` 请求头提供口令。缺少服务端密钥时，受保护的接口拒绝请求。只有显式设置 `LIST_PUBLIC=1` 或 `true` 才允许公开列目录。

## 许可与爬虫

本版本的自有代码采用 [MITNC-1.1](LICENSE) 源码可用许可证。第三方依赖保留各自的许可，已发布的旧版本沿用各自的原许可。站点另行拒绝声明为 Anthropic 爬虫的请求。
