# Komari Liquid Glass

苹果 Liquid Glass 风格的 Komari Monitor 主题（v1.6.2 面板验证）。基于官方 React 前端 `komari-monitor/komari-web` fork，保留完整数据层、`/admin` 与 `/terminal`。

- 主题名：`Komari Liquid Glass`，short `LiquidGlass`，version `1.0.0`
- 风格：Sonoma 流体渐变壁纸打底，半透明玻璃卡片（`backdrop-filter: blur(28px) saturate(180%)`、渐变高光描边、内阴影顶部高光），SF 字体栈与系统蓝 `#0A84FF`
- 素材：内置 `public/assets/wallpaper.webp`（2048×1152），纯 CSS 玻璃实现，SF Symbols 风格线性 SVG 图标；站点图标使用自有品牌 icon
- 构建：`npm run build`（本机构建约 30s），产物在 `dist/`；打包根目录 `komari-theme.json` + `preview.png` + `dist/`

## 功能
- 总览：顶部玻璃标题栏 + 玻璃概览面板（5 张 vibrancy KPI 卡）+ 搜索栏 / 视图分段控件 + 玻璃服务器卡片网格
- 玻璃卡片：CSS 渐变玻璃 + 1px 高光描边 + 外投影 + 鼠标跟随径向高光（`--lg-mx/--lg-my`），卡片内部用 vibrancy 填充不再叠加 blur
- 详情页：玻璃页头 + 玻璃服务器列表侧栏 + 玻璃图表卡片；UUID 短显（8 位，完整 UUID 在 title）；图表标题五语言本地化（CPU 使用率 / 内存 / 磁盘 / 网络 / 延迟）
- 离线卡片：降低透明度并显示最后上报时间（表格行同样处理）；长标题截断保护；服务端断连隐藏报错刷屏由官方结构保留
- 404 / 加载页：玻璃拟态卡片、壁纸背景、品牌蓝主按钮
- 动效：KPI 数字与状态沿用官方 spring/AnimatedNumber，仅状态变化触发；`prefers-reduced-motion` 关闭装饰动效
- 内置壁纸 / 自定义壁纸 / 壁纸关闭（柔和渐变兜底）

## 后台 managed 配置（komari-theme.json）
- 深浅色：`appearanceDefault`（`system,light,dark`，默认 `system`）
- 默认视图：`defaultViewMode`（`grid,table`，默认 `grid`）
- 布局：`mainContentWidth`、`showIpTagsInCard`、`showServerListInDetails`、`offlineServerPosition`、`customFooterHtml`
- 玻璃与壁纸：`wallpaperEnabled`、`backgroundImageUrlDesktop`、`backgroundImageUrlMobile`、`glassBlur`（0–40，默认 28）

## 开发提示
- 设计令牌在 `src/liquid-glass-tokens.css`（独立文件，先于 `global.css` 引入，避免 Tailwind v4 吞掉 `:root`）；覆盖样式在 `src/liquid-glass.css`（在 Radix styles 之后引入）。
- 配置/高光桥接在 `src/components/GlassThemeBridge.tsx`；壁纸层与主布局在 `src/pages/_layout.tsx`。
