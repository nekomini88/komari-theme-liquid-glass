# Komari Liquid Glass v1.0.0 交付说明（2026-12-18）

## 1. 输入与交付物
- 输入包：`hermes视频/komari-glass-pack-2026-12-18.tar.gz`
  - sha256 已复核：`ca16b2ecf29bba63003553c3cba541ba668723fa1203746b2a8e47273e520e1c`（`ca16b2ec…e1c`）
  - 包内：`komari-glass-theme-plan-2026-12-18.md`、`wallpaper.webp`（2048×1152 RGB）
- 主题版本：`Komari Liquid Glass` / short `LiquidGlass` / `1.0.0`
- 当前线上：面板 `https://komari.nekomini520.com/`，active theme=`LiquidGlass`，`/api/public` 返回 11 个 theme_settings 键
- 主题包：`release/komari-theme-LiquidGlass-v1.0.0.zip`（无外层目录，含 `komari-theme.json`、`preview.png`、`dist/`、`dist/assets/preview.webp`）
- 截图包：`release/LiquidGlass-screenshots-20261218.zip`

## 2. 方案落地
- 总览：Sonoma 渐变壁纸全屏打底；顶部浮动玻璃标题栏（品牌 + 模式/语言胶囊 + 系统蓝登录胶囊）；玻璃概览面板（5 张 vibrancy KPI 子卡）；搜索框 + 网格/表格分段控件；玻璃服务器卡片网格。
- 详情：玻璃页头（标题 + 8 位短 UUID 胶囊 + 完整 UUID 在 title）+ 玻璃服务器列表侧栏 + 玻璃图表卡片与玻璃工具/时间选择控件。
- Liquid Glass 配方：
  - 卡片：`backdrop-filter: blur(28px) saturate(180%)`（由 `glassBlur` 驱动）+ 渐变半透明底 + 1px 高光描边 + `inset 0 1px 0 rgba(255,255,255,.82)` 顶部高光 + 底部微光 + 外投影 + 20–28px 圆角。
  - 光标跟随径向高光：`GlassThemeBridge.tsx` 在 pointermove 时写入 `--lg-mx/--lg-my`，玻璃元素 `::before` 绘制 radial-gradient，`soft-light`（深色 `screen`）；reduced-motion 关闭。
  - 控件：分段控件 / 开关 / 搜索栏 / 胶囊按钮玻璃化；SF 字体栈；系统蓝 `#0A84FF`（深色用 `#4DA3FF`/高对比文字档）；仅登录主操作使用蓝色渐变玻璃。
  - 不玻璃叠玻璃：玻璃卡片内部 KPI 子卡与详情信息网格只用 `--lg-vibrancy` 渐变填充，不再叠加 `backdrop-filter`。
  - 弹层：Popover / DropdownMenu / Dialog 命中 Radix 双类选择器，玻璃半透明背景 + 模糊。
  - 动效：沿用官方 spring/AnimatedNumber；状态变化触发；`prefers-reduced-motion` 关闭装饰动效。
- 壁纸：内置 `public/assets/wallpaper.webp`；`wallpaperEnabled` 可关（切柔和渐变兜底）；`backgroundImageUrlDesktop/Mobile` 可换自定义 URL（桌面/移动可分别设置）。
- 数据文案：CPU/内存/磁盘/流量保持官方口径；图表默认标题改为 i18n key（5 语言：CPU 使用率 / 内存 / 磁盘 / 网络 / 延迟）并兼容旧 localStorage 标题迁移；UUID 短显 8 位；离线卡片/表格行降透明度 + 最后上报时间。
- 404 / 加载：404 全屏壁纸 + 居中玻璃卡片（404 渐变字 + 文案 + 蓝色胶囊按钮）；加载中为壁纸背景上的玻璃加载卡片（删除官方加载随机彩蛋文案，仅保留 `loading` 翻译）。
- 站点 icon：`public/favicon.ico` 与 `public/assets/pwa-icon.webp` 使用自有品牌 icon（`aadad1f082038bdd…` / `2c8151977cc62e6c…`）；`apple-touch-icon.png` 指向品牌图。

## 3. 实测证据
- 主题切换：`configs.theme` 由 `StardewFarm` 切到 `LiquidGlass` 后重启；`/api/public` theme=`LiquidGlass`，theme_settings 11 键。
- 玻璃：首页 `.km-summary-card` / `.km-node-card` / `.km-navbar` computed `backdropFilter = blur(28px) saturate(1.8)`；详情页头与图表 Card 同为 `blur(28px) saturate(1.8)`，圆角 24–28px。
- 光标高光：pointermove 后 `.km-node-card` inline `--lg-mx:165px` / `--lg-my:134px`，`::before opacity=1`。
- 桌面（1440×900）浅/深：`home-light.png`、`home-dark.png`；详情 `detail-light.png`、`detail-dark.png`；无横向溢出（`scrollWidth == clientWidth == 1430`，滚动条 10px 占宽）。
- 移动（390×844，DPR2）：`mobile-light.png`、`mobile-dark.png`；`scrollWidth == clientWidth == 390`，无横向溢出；顶栏/搜索/卡片单列正常。
- 404：`404-light.png` / `404-dark.png`；卡片 440×282.6 居中，按钮 `y=514` 在 900 视口内完整可见，文案「真不巧，网页被小鞠吃掉了。」。
- 加载：`loading-light.png`；挂起首页 chunk 捕获，`.km-loading-card` 340×136，`backdropFilter blur(28px) saturate(1.8)`，壁纸背景，文案「加载中...」。
- 对比度扫描（全页可见文本，按 4.5 / 大字 3.0 阈值，跳过 opacity<0.05 的折叠隐藏区）：
  - 首页浅色：0 违规；首页深色：0 违规；
  - 详情浅色：0 违规；详情深色：0 违规；
  - 修正项：系统蓝语义绿徽标深色文字档、图表工具/选择触发器文字、隐藏折叠区不可见（callouts visibility hidden）。
- 后台配置接线（临时改部署目录 `komari-theme.json` 默认值并重启，验证后已恢复原文件，`cmp` 一致、`/api/public` 复核恢复 `system/grid/28/true/''`）：
  - `appearanceDefault=dark` → 无 localStorage 时 `appearance=dark`、`html.dark` 生效；
  - `defaultViewMode=table` → 首页表格 `.km-node-table-row` 6 行、grid 卡片 0；
  - `glassBlur=12` → `--lg-blur:12px`，卡片 computed `backdropFilter: blur(12px) saturate(1.8)`；
  - `backgroundImageUrlDesktop=/assets/wallpaper.webp?custom=1` → `.lg-wallpaper` inline style 使用自定义 URL；
  - `wallpaperEnabled=false` → 无 `.lg-wallpaper` 节点、`.lg-layout` 为 `lg-wallpaper-off`，背景使用深/浅兜底渐变。
- 历史状态：`LiquidGlass` 主题目录与旧 `StardewFarm` / `NekoVPS` 主题目录互不覆盖；数据库备份在 `/data/apps/komari/data/komari.db.bak-before-liquidglass-*`。

## 4. 未做 / 限制
- 后台管理 `/admin` 的 managed 表单本身未登录逐项点选；配置通过临时切换部署清单默认值验证（前端读取/样式生效），最终已恢复。
- 真实离线节点样本当前未在面板上出现（6/6 在线）；离线卡片降透明度 + 最后上报时间已接线并通过类型/构建，但未取得真实离线节点截图。
- 未在各浏览器引擎逐一测试；主要验证 Chrome/Chromium。
- 图表 5 个默认标题中文已验证；用户自定义的旧标题按原样保留（合理行为）。
