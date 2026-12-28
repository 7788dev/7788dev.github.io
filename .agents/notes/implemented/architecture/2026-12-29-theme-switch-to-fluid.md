# Agent Note: 切换到 Fluid

Status: implemented

## Problem

站点从 [Redefine](../../archived/architecture/2026-11-09-theme-switch-to-redefine.md) 切换到 Fluid。仓库已有 Fluid 配置，但其中开启了评论，导航缺少 GitHub 入口，关于页也还在使用普通页面布局。

## Decision

在 [站点配置](../../../../_config.yml) 中启用已安装的 `hexo-theme-fluid`，复用 [Fluid 配置](../../../../_config.fluid.yml)，保留 GitHub 导航和关闭评论的设置。[关于页](../../../../source/about/index.md) 使用 `layout: about` 展示头像、简介和原有正文。分类、标签和 404 页面由 Fluid 生成。

首页副标题由[每日一句脚本](../../../../source/js/iciba-slogan.js)在访问时读取金山词霸当天的中英文，接口超时则保留站名。Fluid 打字效果只在其他页面启用，避免覆盖这两行文字。

[首页背景脚本](../../../../source/js/bing-banner.js)通过 `bing.biturl.top` 获取必应中国每日一图的地址与署名。浏览器解码成功后才替换 Fluid 默认图，按北京时间缓存当天的图片信息。文章页和分类页保留原背景。

图片署名与 `#banner` 并列，按页头底边定位。放在 `#banner` 内部会跟随视差滚动，被文章面板遮住。[首页样式](../../../../source/css/home-banner.css)在竖屏下为面板上移预留 1rem，调整 Fluid 的头图宽高比或箭头显示阈值时要同步检查这两个断点。

## Alternatives considered

**复制完整主题到仓库。** 现有依赖和局部配置已经能完成切换，复制源码会增加升级时需要同步的文件。

**直接启用原有 Fluid 配置。** 会重新加载 Giscus，普通页面布局也无法显示关于页的个人资料。

**使用 Fluid 内置的副标题接口。** 金山词霸没有返回允许跨域读取 JSON 的响应头，因此使用沙箱 iframe 加载 JSONP，主页面只显示返回的文本。

**直接从浏览器获取必应图片信息。** 必应的 `HPImageArchive.aspx` 没有返回跨域读取所需的响应头，因此使用支持跨域的接口获取信息，图片仍从必应加载。

## Consequences

文章短链接和部署分支保持不变。Fluid 默认从 `/local-search.xml` 搜索文章。保留旧主题配置以便回退，切回 Redefine 时需将关于页恢复为 `layout: page`。
