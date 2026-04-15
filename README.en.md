<div align="center">

# 👻 Ghostty Themes Lab

**20 terminal themes for Ghostty + Fish + Starship — pick, customize, install in one script.**

**English** | [中文](README.md)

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

## 3 Steps to a Beautiful Terminal

### Step 1 — Download & Preview

Clone and open `index.html` in your browser:

```bash
git clone https://github.com/ya3924143/ghostty-themes-lab
cd ghostty-themes-lab
open index.html    # macOS — or just double-click the file
```

> Pure static HTML. No server, no npm install, no build step.

### Step 2 — Pick a Theme & Customize

In the browser:

1. **Gallery** — browse 20 curated themes, hover to preview
2. **Click any theme** — enter the customization panel:
   - 18 ANSI colors (background, foreground, cursor, 8 standard + 8 bright)
   - 6 Starship prompt styles
   - Window opacity, blur, padding
   - Visual effects (neon glow, CRT scanlines, vignette)
   - Font, Fish plugins
3. **Custom Builder** — start from scratch or load any preset, hit 🎲 to randomize

### Step 3 — Copy Script, Paste in Terminal, Done

Click **⚡ Copy Install Script** in the configurator. Paste the script into your terminal. That's it.

**The script contains everything — no extra steps needed:**

```
✓ Ghostty theme config   → ~/.config/ghostty/config
✓ Fish shell config       → ~/.config/fish/config.fish
✓ Starship prompt config  → ~/.config/starship.toml
✓ Auto-backup existing configs (*.bak)
✓ Auto-install Fish / Starship via Homebrew if missing
✓ Auto-install selected Fish plugins via Fisher
```

The script header includes the theme name and this project's URL for easy reference.

---

## Theme Gallery

<div align="center">
  <img src="assets/theme-palettes.svg" alt="All 20 Theme Color Palettes" width="100%">
</div>

| # | Theme | Vibe | Tags | Built-in |
|---|-------|------|------|:---:|
| 1 | **Catppuccin Mocha** | Modern Elegance | Dark · Minimal | ✓ |
| 2 | **Tokyo Night** | Urban Neon | Dark · Powerline | ✓ |
| 3 | **Dracula** | Vampire Classic | Dark · Powerline | ✓ |
| 4 | **Nord** | Arctic Glacier | Dark · Minimal | ✓ |
| 5 | **Gruvbox Dark** | Retro Warmth | Dark · Retro | ✓ |
| 6 | **Rosé Pine** | Cherry Blossom | Dark · Minimal | — |
| 7 | **Kanagawa** | Japanese Zen | Dark · Minimal | — |
| 8 | **Everforest** | Forest Realm | Dark · Minimal | — |
| 9 | **One Dark** | Atom Classic | Dark · Minimal | ✓ |
| 10 | **Moonlight** | Moonlit Neon | Dark · Neon | — |
| 11 | **Ayu Dark** | Dark Orange Flame | Dark · Minimal | — |
| 12 | **Material Palenight** | Soft Purple Dusk | Dark · Powerline | — |
| 13 | **Catppuccin Latte** | Morning Latte | **Light** · Minimal | ✓ |
| 14 | **Gruvbox Light** | Afternoon Sun | **Light** · Retro | ✓ |
| 15 | **Solarized Dark** | Decade Classic | Dark · Minimal | ✓ |
| 16 | **Synthwave '84** | 80s Neon Retro | Neon · Retro · Special | — |
| 17 | **Oxocarbon** | IBM Minimal | Dark · Minimal | — |
| 18 | **Nightfox** | Deep Blue Fox | Dark · Minimal | — |
| 19 | **Horizon** | Twilight Horizon | Dark · Neon | — |
| 20 | **Matrix** | The Matrix | Neon · Retro · Special | — |

> ✓ = uses Ghostty's built-in palette. Others are downloaded automatically during install.

---

## Prompt Styles

6 Starship prompt configurations — your choice is included in the generated install script:

| Style | Preview | Inspired by |
|-------|---------|-------------|
| **Starship Minimal** | ` ~/projects  main ❯` | [Starship](https://starship.rs) |
| **Powerline** | ` ~/projects  main $` | [Powerlevel10k](https://github.com/romkatv/powerlevel10k) |
| **Pure (2-line)** | `~/projects main` / `❯` | [pure](https://github.com/sindresorhus/pure) |
| **OMZ Robbyrussell** | `➜ projects git:(main) ✗` | [oh-my-zsh](https://github.com/ohmyzsh/ohmyzsh) |
| **OMZ Agnoster** | `user  ~/dir  main ` | [oh-my-zsh agnoster](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes#agnoster) |
| **Retro user@host** | `user@mac:~/dir$` | Classic Unix |

---

## Custom Builder

Don't love any preset? Build your own.

<div align="center">
  <img src="assets/preview-builder.svg" alt="Custom Theme Builder" width="100%">
</div>

- Load any preset as a starting point, or start blank
- Edit all 18 ANSI terminal colors individually
- **🎲 Randomize** — generate a harmonious random palette
- Visual effects: neon glow, CRT scanlines, vignette
- Same live preview and install script generation

---

## Fish vs Oh My Zsh

Coming from Zsh/OMZ? Fish has most of it built in:

| OMZ / Zsh Feature | Fish Equivalent | Source |
|-------------------|-----------------|--------|
| zsh-syntax-highlighting | **Built-in** | Fish native |
| zsh-autosuggestions | **Built-in** | Fish native |
| history-substring-search | **Built-in** | Fish native |
| Smart tab completion | **Built-in** | Fish native |
| `z` / autojump | `jethrokuan/z` | Fisher plugin |
| fzf integration | `PatrickF1/fzf.fish` | Fisher plugin |
| nvm support | `jorgebucaran/nvm.fish` | Fisher plugin |
| Autopair `()[]{}""` | `jorgebucaran/autopair.fish` | Fisher plugin |
| Done notifications | `franciscolourenco/done` | Fisher plugin |
| git aliases (`gs`, `glo`…) | `config.fish` | Included in generated config |
| Powerlevel10k prompt | **Starship** | Cross-shell |

> All Fisher plugins are optional — toggle them in the configurator before generating your script.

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

Theme palettes from these open-source projects:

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

**Tooling:**
[Ghostty](https://ghostty.org) · [Fish Shell](https://fishshell.com) · [Starship](https://starship.rs) · [Fisher](https://github.com/jorgebucaran/fisher) · [Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh) (inspiration)

---

## License

MIT © ya3924143

Theme color palettes are the intellectual property of their respective creators — see individual theme repositories for their licenses.
