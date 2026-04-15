<div align="center">

# 👻 Ghostty Themes Lab

**20 beautiful terminal themes for Ghostty + Fish + Starship — pick, customize, install.**

[**→ Open Live Demo**](https://ya3924143.github.io/ghostty-themes-lab)

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Themes](https://img.shields.io/badge/Themes-20-blueviolet)
![No Build Step](https://img.shields.io/badge/No_Build_Step-✓-brightgreen)
![Fish + Starship](https://img.shields.io/badge/Fish_+_Starship-✓-orange)

</div>

---

<div align="center">
  <img src="assets/preview-gallery.svg" alt="Theme Gallery Preview" width="100%">
</div>

---

## What is this?

A browser-based configurator for [Ghostty](https://ghostty.org) terminal. Open it, pick a theme, tweak colors, copy the install script. That's it.

One script handles the rest: backs up your existing configs, writes `~/.config/ghostty/config`, `~/.config/fish/config.fish`, and `~/.config/starship.toml`, and installs Fish/Starship via Homebrew if they aren't already there.

**No server. No build step. Just open `index.html`.**

---

## Features

- **20 curated theme presets** — dark, light, neon, retro, and everything in between
- **Live color customization** — 18 ANSI colors + background, foreground, cursor, selection — all editable with color pickers, preview updates instantly
- **Custom theme builder** — start blank or load any preset, randomize to get a harmonious palette, export the result
- **One-click install script** — generates a ready-to-paste shell script that sets up your entire terminal stack

---

## Theme Gallery

<div align="center">
  <img src="assets/theme-palettes.svg" alt="All 20 Theme Color Palettes" width="100%">
</div>

| # | Theme | Vibe | Tags | Ghostty Built-in |
|---|-------|------|------|:---:|
| 1 | **Catppuccin Mocha** | 现代优雅 | dark, pastel, warm | ✓ |
| 2 | **Tokyo Night** | 都市霓虹 | dark, blue, neon | ✓ |
| 3 | **Dracula** | 经典吸血鬼 | dark, purple, classic | ✓ |
| 4 | **Nord** | 极地冰川 | dark, arctic, minimal | ✓ |
| 5 | **Gruvbox Dark** | 复古暖调 | dark, retro, warm | ✓ |
| 6 | **Rosé Pine** | 樱花墨水 | dark, rose, soft | — |
| 7 | **Kanagawa** | 日式禅意 | dark, japanese, subtle | — |
| 8 | **Everforest** | 森林秘境 | dark, green, nature | — |
| 9 | **One Dark** | Atom 经典 | dark, classic, atom | ✓ |
| 10 | **Moonlight** | 月光霓虹 | dark, blue, neon | — |
| 11 | **Ayu Dark** | 暗夜橙焰 | dark, orange, vibrant | — |
| 12 | **Material Palenight** | 柔紫暮色 | dark, purple, material | — |
| 13 | **Catppuccin Latte** | 奶咖清晨 | **light**, pastel, warm | ✓ |
| 14 | **Gruvbox Light** | 午后暖阳 | **light**, retro, warm | ✓ |
| 15 | **Solarized Dark** | 十年经典 | dark, classic, timeless | ✓ |
| 16 | **Synthwave '84** | 霓虹复古 | neon, retro, pink | — |
| 17 | **Oxocarbon** | IBM 极简 | dark, minimal, IBM | — |
| 18 | **Nightfox** | 深蓝夜狐 | dark, blue, cool | — |
| 19 | **Horizon** | 暮色地平线 | dark, sunset, warm | — |
| 20 | **Matrix** | 黑客帝国 | neon, green, hacker | — |

> Themes marked ✓ use Ghostty's built-in palette. Others download the theme file automatically during install.

---

## Prompt Styles

Six Starship prompt configurations to choose from:

| Style | Preview | Inspired by |
|-------|---------|-------------|
| **Starship Minimal** | `~/projects  main ❯` | [Starship](https://starship.rs) |
| **Powerline** | `~/projects  main $` | [Powerlevel10k](https://github.com/romkatv/powerlevel10k) |
| **Pure (2-line)** | `~/projects main` / `❯` | [pure](https://github.com/sindresorhus/pure) |
| **OMZ Robbyrussell** | `➜ projects git:(main) ✗` | [oh-my-zsh](https://github.com/ohmyzsh/ohmyzsh) |
| **OMZ Agnoster** | `user  ~/dir  main ` | [oh-my-zsh agnoster](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes#agnoster) |
| **Retro user@host** | `user@mac:~/dir$` | Classic Unix |

---

## Custom Builder

Don't love any of the presets? Build your own.

<div align="center">
  <img src="assets/preview-builder.svg" alt="Custom Theme Builder" width="100%">
</div>

- Load any preset as a starting point, or start from a blank slate
- Edit all 18 ANSI terminal colors individually
- Hit **Randomize** to generate a harmonious palette — useful for breaking out of a rut
- Visual effects: neon glow, CRT scanlines, vignette
- Same live preview and install script generation as the presets

---

## Fish vs Oh My Zsh — Feature Map

Coming from Zsh/OMZ? Fish has most of it built in:

| OMZ / Zsh Feature | Fish Equivalent | Notes |
|-------------------|-----------------|-------|
| zsh-syntax-highlighting | Built-in | Fish native |
| zsh-autosuggestions | Built-in | Fish native |
| history-substring-search | Built-in | Fish native |
| Smart tab completion | Built-in | Fish native |
| `z` / autojump | `jethrokuan/z` | Fisher plugin |
| fzf integration | `PatrickF1/fzf.fish` | Fisher plugin |
| nvm support | `jorgebucaran/nvm.fish` | Fisher plugin |
| Autopair `()[]{}""` | `jorgebucaran/autopair.fish` | Fisher plugin |
| Done notifications | `franciscolourenco/done` | Fisher plugin |
| git aliases (`gs`, `glo`…) | `~/.config/fish/config.fish` | Included in generated config |
| Powerlevel10k prompt | Starship | Cross-shell |

All Fisher plugins are optional — toggle them on/off in the configurator before generating your install script.

---

## Quick Start

```bash
git clone https://github.com/ya3924143/ghostty-themes-lab
cd ghostty-themes-lab
open index.html
```

That's it. No server, no build step, no dependencies.

Pick a theme → tweak settings → copy the install script → paste it in your terminal.

---

## What the Install Script Does

```
~/.config/ghostty/config    ← written (existing file backed up as *.bak)
~/.config/fish/config.fish  ← written (existing file backed up as *.bak)
~/.config/starship.toml     ← written (existing file backed up as *.bak)
```

It also runs `brew install fish starship` and `fisher install …` for any enabled plugins, skipping anything already installed.

---

## Requirements

| Requirement | Notes |
|-------------|-------|
| **macOS** | Ghostty is macOS-native; Fish and Starship work on Linux too |
| **Ghostty 1.0+** | [ghostty.org](https://ghostty.org) |
| **Homebrew** | Used to install Fish and Starship if missing |
| **A Nerd Font** | [nerdfonts.com](https://www.nerdfonts.com) — JetBrains Mono Nerd Font recommended |

---

## Credits

This project builds on the work of these theme creators:

- [Catppuccin](https://github.com/catppuccin/catppuccin) — Catppuccin Mocha & Latte
- [enkia/tokyo-night-vscode-theme](https://github.com/enkia/tokyo-night-vscode-theme) — Tokyo Night
- [Dracula Theme](https://draculatheme.com) — Dracula
- [nordtheme/nord](https://github.com/nordtheme/nord) — Nord
- [morhetz/gruvbox](https://github.com/morhetz/gruvbox) — Gruvbox Dark & Light
- [rose-pine/rose-pine-theme](https://github.com/rose-pine/rose-pine-theme) — Rosé Pine
- [rebelot/kanagawa.nvim](https://github.com/rebelot/kanagawa.nvim) — Kanagawa
- [sainnhe/everforest](https://github.com/sainnhe/everforest) — Everforest
- [atom/atom](https://github.com/atom/atom) — One Dark
- [shaunsingh/moonlight.nvim](https://github.com/shaunsingh/moonlight.nvim) — Moonlight
- [ayu-theme/ayu-colors](https://github.com/ayu-theme/ayu-colors) — Ayu Dark
- [material-theme/vsc-material-theme](https://github.com/material-theme/vsc-material-theme) — Material Palenight
- [altercation/solarized](https://github.com/altercation/solarized) — Solarized Dark
- [robb0wen/synthwave-vscode](https://github.com/robb0wen/synthwave-vscode) — Synthwave '84
- [nyoom-engineering/oxocarbon.nvim](https://github.com/nyoom-engineering/oxocarbon.nvim) — Oxocarbon
- [EdenEast/nightfox.nvim](https://github.com/EdenEast/nightfox.nvim) — Nightfox
- [jolaleye/horizon-theme-vscode](https://github.com/jolaleye/horizon-theme-vscode) — Horizon

**Tooling:**
[Ghostty](https://ghostty.org) · [Fish Shell](https://fishshell.com) · [Starship](https://starship.rs) · [Fisher](https://github.com/jorgebucaran/fisher) · [Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh) (inspiration)

---

## License

MIT © ya3924143

Theme color palettes are the intellectual property of their respective creators — see individual theme repositories for their licenses.
