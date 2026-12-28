---
name: publish-blog
description: 在用户要求发布 Looks Blog 或更新线上版本时，推送 Hexo 源码、部署 GitHub Pages 并核对线上结果。仅预览或仅提交源码时跳过部署。
---

# 发布 Looks Blog

1. 对照 [站点配置](../../../_config.yml) 和 `git remote -v` 确认目标仓库。检查工作区和暂存区，只提交本次改动。Hexo 也会复制 `source/` 下未跟踪的可发布文件，构建时一并核对。
2. 每次执行 Hexo 前确认当前目录是仓库根目录。配置变更或移除文件后先执行 `pnpm exec hexo clean`，再执行 `pnpm exec hexo generate`。检查生成的页面和资源。主题改动按[仓库指南](../../../AGENTS.md)启动本地预览并验证首页和文章页。
3. 将源码推送到 `main`。部署插件会强制推送，先用 `git ls-remote --heads origin main gh-pages` 核对源码提交和远端发布记录。若远端已有 `gh-pages`，用 `git -C .deploy_git rev-parse HEAD` 比对发布基线。若基线缺失或落后，先查明差异，避免覆盖他人的发布。
4. 从根目录执行 `pnpm exec hexo deploy -m "Publish blog from <源码短提交号>"`，替换为实际提交号。推送结果不明确时先查远端，避免重复部署。
5. 按 `gh-pages` 新提交号核对 GitHub Pages 构建结果，并在正式域名检查本次变更。若站点仍是旧版，先检查对应的 Pages 任务和缓存，再判断是否需要修复。
