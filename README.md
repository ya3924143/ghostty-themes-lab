# 👻 Ghostty Themes Lab

**20 terminal theme presets for Ghostty + Fish + Starship — fully customizable, one-click install.**

[**→ Open the Configurator**](https://waino.github.io/ghostty-themes-lab)

---

## What is this?

A browser-based theme configurator for [Ghostty](https://ghostty.org) terminal. You:

1. **Browse** 20 curated presets (dark, light, neon, retro, and more)
2. **Customize** every color via live color pickers — preview updates instantly
3. **Configure** prompt style, opacity, blur, font, Fish plugins
4. **Copy** the generated one-click install script

One script handles everything: backs up your existing configs, writes Ghostty + Fish + Starship configs, installs Fish/Starship via Homebrew if missing, and downloads theme files for non-built-in themes.

---

## Included Themes

| # | Theme | Vibe | Ghostty Built-in |
|---|-------|------|:---:|
| 1 | Catppuccin Mocha | 现代优雅 | ✓ |
| 2 | Tokyo Night | 都市霓虹 | ✓ |
| 3 | Dracula | 经典吸血鬼 | ✓ |
| 4 | Nord | 极地冰川 | ✓ |
| 5 | Gruvbox Dark | 复古暖调 | ✓ |
| 6 | Rosé Pine | 樱花墨水 | — |
| 7 | Kanagawa | 日式禅意 | — |
| 8 | Everforest | 森林秘境 | — |
| 9 | One Dark | Atom 经典 | ✓ |
| 10 | Moonlight | 月光霓虹 | — |
| 11 | Ayu Dark | 暗夜橙焰 | — |
| 12 | Material Palenight | 柔紫暮色 | — |
| 13 | Catppuccin Latte | 奶咖清晨 | ✓ |
| 14 | Gruvbox Light | 午后暖阳 | ✓ |
| 15 | Solarized Dark | 十年经典 | ✓ |
| 16 | Synthwave '84 | 霓虹复古 | — |
| 17 | Oxocarbon | IBM 极简 | — |
| 18 | Nightfox | 深蓝夜狐 | — |
| 19 | Horizon | 暮色地平线 | — |
| 20 | Matrix | 黑客帝国 | — |

---

## Prompt Styles

| Style | Look | Inspired by |
|-------|------|-------------|
| **Starship Minimal** | ` ~/projects  main ❯` | [Starship](https://starship.rs) |
| **Powerline** | ` ~/projects  main $` | [Powerlevel10k](https://github.com/romkatv/powerlevel10k) |
| **Pure (2-line)** | `~/projects main` / `❯` | [pure](https://github.com/sindresorhus/pure) |
| **OMZ Robbyrussell** | `➜ projects git:(main) ✗` | [oh-my-zsh](https://github.com/ohmyzsh/ohmyzsh) |
| **OMZ Agnoster** | `user  ~/dir  main ` | [oh-my-zsh agnoster](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes#agnoster) |
| **Retro user@host** | `user@mac:~/dir$` | Classic Unix |

---

## Fish vs Oh My Zsh — Feature Map

This setup brings OMZ's best features to Fish shell:

| OMZ Feature | Fish Equivalent | Source |
|-------------|-----------------|--------|
| zsh-syntax-highlighting | **Built-in** ✓ | Fish native |
| zsh-autosuggestions | **Built-in** ✓ | Fish native |
| history-substring-search | **Built-in** ✓ | Fish native |
| smart tab completion | **Built-in** ✓ | Fish native |
| `z` / autojump | `jethrokuan/z` | Fisher plugin |
| fzf integration | `PatrickF1/fzf.fish` | Fisher plugin |
| nvm support | `jorgebucaran/nvm.fish` | Fisher plugin |
| autopair `()[]{}` | `jorgebucaran/autopair.fish` | Fisher plugin |
| git aliases (gs, glo…) | `~/.config/fish/config.fish` | Included in config |
| Powerlevel10k prompt | **Starship** | Cross-shell |

---

## Customizable Settings

For every theme you can change:

- **14 colors** — background, foreground, cursor, selection, and all 8 ANSI terminal colors
- **Window opacity** (0.5 – 1.0) and **blur** (0 – 30)
- **Cursor style** — bar / block / underline
- **Horizontal and vertical padding**
- **Prompt style** — 6 options
- **Font family** and font size
- **Fish plugins** — enable/disable with checkboxes

---

## Custom Builder

The **Custom Builder** tab lets you assemble a theme from scratch:

- Start blank or load any of the 20 presets as a base
- Full color grid — edit all 14 colors individually
- 🎲 **Randomize** button generates random harmonious palettes
- Live terminal preview updates as you pick colors
- Same config generation + install script

---

## Generated Files

The install script produces/updates three files:

```
~/.config/ghostty/config    ← Ghostty terminal config
~/.config/fish/config.fish  ← Fish shell config + aliases
~/.config/starship.toml     ← Starship prompt config
```

Existing configs are backed up as `*.bak` before overwriting.

---

## Requirements

- **macOS** (Ghostty is macOS-native; Fish/Starship are cross-platform)
- **Homebrew** — for installing Fish and Starship if not present
- **Ghostty 1.0+** — [ghostty.org](https://ghostty.org)
- **A Nerd Font** — [nerdfonts.com](https://www.nerdfonts.com) — JetBrains Mono is included

---

## Run Locally

```bash
git clone https://github.com/waino/ghostty-themes-lab
cd ghostty-themes-lab
# Just open index.html in a browser — no build step required
open index.html
# Or serve locally (for ES module support)
npx serve .
```

> **Note:** ES modules (`import/export`) require a server. Use `npx serve .`, `python3 -m http.server`, or any static file server.

---

## Credits & Acknowledgements

This project builds on the work of these amazing theme creators:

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
- [material-theme](https://github.com/material-theme/vsc-material-theme) — Material Palenight
- [ethanschoonover/solarized](https://github.com/altercation/solarized) — Solarized Dark
- [robb0wen/synthwave-vscode](https://github.com/robb0wen/synthwave-vscode) — Synthwave '84
- [nyoom-engineering/oxocarbon.nvim](https://github.com/nyoom-engineering/oxocarbon.nvim) — Oxocarbon
- [EdenEast/nightfox.nvim](https://github.com/EdenEast/nightfox.nvim) — Nightfox
- [jolaleye/horizon-theme-vscode](https://github.com/jolaleye/horizon-theme-vscode) — Horizon

### Tooling

- [Ghostty](https://ghostty.org) — GPU-accelerated terminal by Mitchell Hashimoto
- [Fish Shell](https://fishshell.com) — The friendly interactive shell
- [Starship](https://starship.rs) — Cross-shell prompt
- [Fisher](https://github.com/jorgebucaran/fisher) — Fish plugin manager
- [Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh) — Inspiration for plugins and prompt styles

---

## License

MIT © waino

Theme color palettes are the intellectual property of their respective creators.
See individual theme repositories for their licenses.
