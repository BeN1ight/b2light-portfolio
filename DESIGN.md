# Design System — B2light Apple Liquid Glass (iOS 26 / macOS Tahoe HIG)

## Material Hierarchy

遵循 Apple WWDC25 Liquid Glass Human Interface Guidelines 的核心分层原则，严禁玻璃叠加玻璃（Glass-on-Glass）：

1. **内容画布层（Content Layer）**：
   - 默认 **Daylight Clear（浅色日光清透）**：画布 `#eef1f7`，内容卡片 `rgba(255, 255, 255, 0.84)`，主文字 `#111318`，次级 `#3e434f`。
   - 可切换 **Obsidian Clear（深空暗夜）**：画布 `#06070a`，内容卡片 `rgba(20, 23, 30, 0.78)`，主文字 `#f5f6fa`，次级 `#bcc2d1`。
2. **浮动液态玻璃控制层（Crystal-Clear Liquid Glass Layer）**：
   - 仅用于顶部导航胶囊（`.glass-nav` / `.detail-nav`）、全站底部悬浮 iOS 26 Tab 栏（`.lg-dock-capsule` + `.lg-dock-orb`）、首屏展台切换胶囊（`.hero-stage-dock`）、作品分段器（`.segmented-control`）、液态玻璃按钮与 B2light AI 悬浮入口。
   - 超低不透明度玻璃体：浅色 `rgba(255, 255, 255, 0.22)`，深色 `rgba(28, 33, 46, 0.26)`；配 `backdrop-filter: blur(18px–20px) saturate(210%–220%) brightness(1.06–1.14)`。
   - **菲涅尔镜面折射边（Fresnel Rim）**：`1.25px` `mask-composite: exclude` 渐变边界，由光标实时角度 `--lg-angle` 驱动。

## Kinetic & Optical Grammar (`scripts/liquid-glass.js`)

- **方案 A 纯光学液态玻璃（全浏览器 60fps 零重影）**：
  - **UI 控制层（`scripts/liquid-glass.js`）**：纯 CSS 光学液态玻璃 + 欠阻尼弹簧滑动水滴（`stiffness: 360, damping: 28`）+ 按住拖拽划选 + 随光标角度旋转的 `1.25px` 菲涅尔描边与内部高光漫射，100% 锐利零重影。
  - **背景光场（`scripts/ambient-flow.js`）**：轻量单次采样 WebGL 丝绸光场，低负载流畅运行，配合浅色/深色透明玻璃呈现柔和折射层次。
- **减弱动态效果（`prefers-reduced-motion`）**：自动降级为静态清透画面与柔和过渡，保留清晰状态反馈。

## Typography & Iconography

- 无衬线栈：`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Noto Sans SC", "PingFang SC", sans-serif`；等宽数据：`font-variant-numeric: tabular-nums`。
- 全站图标采用统一 `1.75px` 圆角描边 SF-Symbols 风格内联 SVG，禁止使用 Unicode 符号替代图标。
