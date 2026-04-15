<div align="center">

# 👻 Ghostty Themes Lab

**20 款精选终端主题 · Ghostty + Fish + Starship · 选主题 → 调颜色 → 一键装好**

[English](README.en.md) | **中文**

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Themes](https://img.shields.io/badge/主题-20_款-blueviolet)
![No Build](https://img.shields.io/badge/无需构建-✓-brightgreen)
![Fish + Starship](https://img.shields.io/badge/Fish_+_Starship-✓-orange)

</div>

---

<div align="center">
  <img src="assets/preview-gallery.svg" alt="主题画廊预览" width="100%">
</div>

---

## 三步搞定你的终端

### Step 1 — 下载预览

下载本项目的 `index.html`（连同 `src/` 和 `styles/` 目录），直接在浏览器中打开：

```bash
git clone https://github.com/ya3924143/ghostty-themes-lab
cd ghostty-themes-lab
open index.html    # macOS — 或直接双击 index.html
```

> 纯静态页面，不需要任何服务器、不需要 npm install，双击就能跑。

### Step 2 — 选主题 → 调颜色

在浏览器里：

1. **Gallery** — 浏览 20 款精选主题，鼠标悬停查看效果
2. **点击任意主题** — 进入自定义面板，实时调整：
   - 18 种 ANSI 颜色（背景、前景、光标、8 色标准 + 8 色高亮）
   - Prompt 风格（6 种 Starship 配置）
   - 窗口透明度、模糊、内边距
   - 视觉特效（霓虹发光、CRT 扫描线、暗角）
   - 字体、Fish 插件
3. **Custom Builder** — 不满意预设？从零开始搭建，或用 🎲 随机配色

### Step 3 — 复制脚本，终端粘贴，一步到位

点击页面上的 **⚡ 复制一键安装脚本**，你会得到一段完整的 bash 脚本。粘贴到终端执行即可。

**脚本里包含了全部配置，不需要额外操作：**

```
✓ Ghostty 主题配置     → ~/.config/ghostty/config
✓ Fish shell 配置      → ~/.config/fish/config.fish
✓ Starship prompt 配置 → ~/.config/starship.toml
✓ 自动备份已有配置（*.bak）
✓ 自动安装 Fish / Starship（如果没有的话）
✓ 自动安装选中的 Fish 插件
```

脚本头部带有主题名称和本项目地址，方便溯源和二次调整。

---

## 主题列表

<div align="center">
  <img src="assets/theme-palettes.svg" alt="20 款主题色板" width="100%">
</div>

| # | 主题 | 风格 | 标签 | Ghostty 内置 |
|---|------|------|------|:---:|
| 1 | **Catppuccin Mocha** | 现代优雅 | Dark · Minimal | ✓ |
| 2 | **Tokyo Night** | 都市霓虹 | Dark · Powerline | ✓ |
| 3 | **Dracula** | 经典吸血鬼 | Dark · Powerline | ✓ |
| 4 | **Nord** | 极地冰川 | Dark · Minimal | ✓ |
| 5 | **Gruvbox Dark** | 复古暖调 | Dark · Retro | ✓ |
| 6 | **Rosé Pine** | 樱花墨水 | Dark · Minimal | — |
| 7 | **Kanagawa** | 日式禅意 | Dark · Minimal | — |
| 8 | **Everforest** | 森林秘境 | Dark · Minimal | — |
| 9 | **One Dark** | Atom 经典 | Dark · Minimal | ✓ |
| 10 | **Moonlight** | 月光霓虹 | Dark · Neon | — |
| 11 | **Ayu Dark** | 暗夜橙焰 | Dark · Minimal | — |
| 12 | **Material Palenight** | 柔紫暮色 | Dark · Powerline | — |
| 13 | **Catppuccin Latte** | 奶咖清晨 | **Light** · Minimal | ✓ |
| 14 | **Gruvbox Light** | 午后暖阳 | **Light** · Retro | ✓ |
| 15 | **Solarized Dark** | 十年经典 | Dark · Minimal | ✓ |
| 16 | **Synthwave '84** | 霓虹复古 | Neon · Retro · Special | — |
| 17 | **Oxocarbon** | IBM 极简 | Dark · Minimal | — |
| 18 | **Nightfox** | 深蓝夜狐 | Dark · Minimal | — |
| 19 | **Horizon** | 暮色地平线 | Dark · Neon | — |
| 20 | **Matrix** | 黑客帝国 | Neon · Retro · Special | — |

> ✓ = Ghostty 内置主题，直接引用。其余主题安装时自动下载色板文件。

---

## Prompt 风格

6 种 Starship prompt 配置，安装脚本里自动包含你选择的风格：

| 风格 | 预览 | 灵感来源 |
|------|------|----------|
| **Starship Minimal** | ` ~/projects  main ❯` | [Starship](https://starship.rs) |
| **Powerline** | ` ~/projects  main $` | [Powerlevel10k](https://github.com/romkatv/powerlevel10k) |
| **Pure (两行)** | `~/projects main` / `❯` | [pure](https://github.com/sindresorhus/pure) |
| **OMZ Robbyrussell** | `➜ projects git:(main) ✗` | [oh-my-zsh](https://github.com/ohmyzsh/ohmyzsh) |
| **OMZ Agnoster** | `user  ~/dir  main ` | [oh-my-zsh agnoster](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes#agnoster) |
| **Retro user@host** | `user@mac:~/dir$` | Classic Unix |

---

## 自定义构建器

不喜欢预设？自己搭一个。

<div align="center">
  <img src="assets/preview-builder.svg" alt="自定义构建器" width="100%">
</div>

- 加载任意预设作为起点，或从空白开始
- 逐一编辑全部 18 种 ANSI 颜色
- **🎲 随机配色** — 一键生成协调的随机色板
- 霓虹发光 · CRT 扫描线 · 暗角光晕 — 视觉特效可配置
- 同样支持实时预览和一键安装脚本

---

## Fish vs Oh My Zsh 对照

从 Zsh/OMZ 转过来？Fish 原生就有大部分功能：

| OMZ / Zsh 功能 | Fish 对应 | 来源 |
|----------------|-----------|------|
| zsh-syntax-highlighting | **内置** | Fish 原生 |
| zsh-autosuggestions | **内置** | Fish 原生 |
| history-substring-search | **内置** | Fish 原生 |
| 智能 Tab 补全 | **内置** | Fish 原生 |
| `z` / autojump | `jethrokuan/z` | Fisher 插件 |
| fzf 模糊搜索 | `PatrickF1/fzf.fish` | Fisher 插件 |
| nvm Node 版本 | `jorgebucaran/nvm.fish` | Fisher 插件 |
| 自动括号配对 | `jorgebucaran/autopair.fish` | Fisher 插件 |
| 长任务通知 | `franciscolourenco/done` | Fisher 插件 |
| git 别名 (`gs` `glo`…) | `config.fish` | 安装脚本自动包含 |
| Powerlevel10k prompt | **Starship** | 跨 shell 通用 |

> 所有 Fisher 插件都是可选的 — 在配置器里勾选后才会出现在安装脚本中。

---

## 环境要求

| 依赖 | 说明 |
|------|------|
| **macOS** | Ghostty 是 macOS 原生应用；Fish/Starship 跨平台 |
| **Ghostty 1.0+** | [ghostty.org](https://ghostty.org) |
| **Homebrew** | 脚本用它安装 Fish 和 Starship（如果你还没装的话）|
| **Nerd Font** | [nerdfonts.com](https://www.nerdfonts.com) — 推荐 JetBrains Mono Nerd Font |

---

## 致谢

主题色板来自这些优秀的开源项目：

[Catppuccin](https://github.com/catppuccin/catppuccin) ·
[Tokyo Night](https://github.com/enkia/tokyo-night-vscode-theme) ·
[Dracula](https://draculatheme.com) ·
[Nord](https://github.com/nordtheme/nord) ·
[Gruvbox](https://github.com/morhetz/gruvbox) ·
[Rosé Pine](https://github.com/rose-pine/rose-pine-theme) ·
[Kanagawa](https://github.com/rebelot/kanagawa.nvim) ·
[Everforest](https://github.com/sainnhe/everforest) ·
[One Dark](https://github.com/atom/atom) ·
[Moonlight](https://github.com/shaunsingh/moonlight.nvim) ·
[Ayu](https://github.com/ayu-theme/ayu-colors) ·
[Material Palenight](https://github.com/material-theme/vsc-material-theme) ·
[Solarized](https://github.com/altercation/solarized) ·
[Synthwave '84](https://github.com/robb0wen/synthwave-vscode) ·
[Oxocarbon](https://github.com/nyoom-engineering/oxocarbon.nvim) ·
[Nightfox](https://github.com/EdenEast/nightfox.nvim) ·
[Horizon](https://github.com/jolaleye/horizon-theme-vscode)

**工具链：**
[Ghostty](https://ghostty.org) · [Fish Shell](https://fishshell.com) · [Starship](https://starship.rs) · [Fisher](https://github.com/jorgebucaran/fisher) · [Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh)（灵感来源）

---

## License

MIT © ya3924143

主题色板版权归各原作者所有，详见各主题仓库的许可证。
