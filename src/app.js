// ghostty-themes-lab · app.js
import { THEMES, COLOR_LABELS, COLOR_GROUPS, PROMPT_STYLES, FONTS, FISH_PLUGINS, BLANK_THEME } from './themes.js';
import { generateGhosttyConfig, generateFishConfig, generateStarshipConfig, generateInstallScript } from './generator.js';

// ── State ─────────────────────────────────────────────────────────────────────
const state = {
  view: 'gallery',
  activeTheme: null,
  customColors: {},
  settings: {},
  promptStyle: null,
  font: FONTS[0],
  fontSize: 14,
  enabledPlugins: ['z', 'fzf'],
  activeConfigTab: 'install',
  filterTag: 'all',
  isBuilderMode: false,
  effects: {},
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function getMergedColors()   { return { ...state.activeTheme?.colors, ...state.customColors }; }
function getMergedSettings() { return { ...state.activeTheme?.settings, ...state.settings }; }
function getPromptStyle()    { return state.promptStyle || state.activeTheme?.promptStyle || 'minimal'; }

function getMergedEffects() {
  const t = state.activeTheme;
  const base = t?.effects || {
    glow: t?.neon || false,
    glowStrength: t?.glowStrength || 8,
    scanlines: false,
    vignette: false,
  };
  return {
    glow:         state.effects.glow         !== undefined ? state.effects.glow         : base.glow,
    glowStrength: state.effects.glowStrength  !== undefined ? state.effects.glowStrength  : base.glowStrength,
    scanlines:    state.effects.scanlines     !== undefined ? state.effects.scanlines     : base.scanlines,
    vignette:     state.effects.vignette      !== undefined ? state.effects.vignette      : base.vignette,
  };
}

function buildEffectOverlays(effects) {
  return [
    effects.scanlines ? `<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.05) 2px,rgba(0,0,0,.05) 4px);pointer-events:none;z-index:5;border-radius:inherit"></div>` : '',
    effects.vignette  ? `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.65) 100%);pointer-events:none;z-index:6;border-radius:inherit"></div>` : '',
  ].join('');
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => showToast('✓ 已复制到剪贴板'));
}

// ── Neon glow helper ──────────────────────────────────────────────────────────
// Returns an inline style string with neon text-shadow for neon themes
function neonStyle(color, strength = 8) {
  return `text-shadow: 0 0 ${strength}px ${color}, 0 0 ${strength * 2}px ${color}88, 0 0 ${strength * 3}px ${color}44;`;
}

function styleFor(color, theme) {
  if (!theme?.neon) return `color:${color}`;
  const s = theme.glowStrength || 8;
  return `color:${color}; ${neonStyle(color, s)}`;
}

// ── Navigation ────────────────────────────────────────────────────────────────
function showView(name) {
  state.view = name;
  $$('.view').forEach(v => v.classList.toggle('active', v.id === `${name}-view`));
  $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === name));
}

// ── Gallery card hover preview ────────────────────────────────────────────────
let _cardHoverTimer = null;

function showCardPreview(theme, cardEl) {
  clearTimeout(_cardHoverTimer);
  let pop = document.getElementById('card-hover-preview');
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'card-hover-preview';
    pop.className = 'card-hover-preview';
    document.body.appendChild(pop);
  }

  const c = theme.colors;
  const eff = theme.effects || { glow: theme.neon || false, glowStrength: theme.glowStrength || 8 };
  const gs  = eff.glowStrength || 8;
  const glowBox = eff.glow ? `box-shadow:0 0 ${gs*4}px ${c.cursor}55,0 0 ${gs*8}px ${c.cursor}22;` : '';
  const scanOverlay = eff.scanlines
    ? `<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.05) 2px,rgba(0,0,0,.05) 4px);pointer-events:none;z-index:5"></div>`
    : '';
  const vigOverlay = eff.vignette
    ? `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.65) 100%);pointer-events:none;z-index:6"></div>`
    : '';

  pop.innerHTML = `
    <div class="chp-header" style="background:color-mix(in srgb,${c.bg} 85%,black);border-bottom:1px solid rgba(255,255,255,.07)">
      <div style="display:flex;gap:5px">
        <div style="width:9px;height:9px;border-radius:50%;background:#ff5f57"></div>
        <div style="width:9px;height:9px;border-radius:50%;background:#febc2e"></div>
        <div style="width:9px;height:9px;border-radius:50%;background:#28c840"></div>
      </div>
      <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(255,255,255,.3);margin-left:8px">${theme.name}</span>
      <span style="font-size:9px;color:${c.cursor};background:${c.cursor}18;padding:1px 6px;border-radius:3px;margin-left:auto;font-family:'JetBrains Mono',monospace">${theme.vibe}</span>
    </div>
    <div style="background:${c.bg};padding:12px 14px;font-family:'JetBrains Mono',monospace;font-size:11px;line-height:1.6;position:relative;${glowBox}">
      ${renderRichPreview(theme)}
      ${scanOverlay}${vigOverlay}
    </div>
  `;

  const rect   = cardEl.getBoundingClientRect();
  const vpW    = window.innerWidth;
  const vpH    = window.innerHeight;
  let left = rect.right + 10;
  let top  = rect.top;

  if (left + 310 > vpW) {
    left = Math.max(8, rect.left - 320);
  }
  top = Math.min(top, vpH - 420);
  top = Math.max(top, 8);

  pop.style.cssText = `left:${left}px;top:${top}px;display:block`;
}

function hideCardPreview() {
  _cardHoverTimer = setTimeout(() => {
    const pop = document.getElementById('card-hover-preview');
    if (pop) pop.style.display = 'none';
  }, 80);
}

// ── Gallery ───────────────────────────────────────────────────────────────────
function renderGallery() {
  const grid = $('#theme-grid');
  grid.innerHTML = '';
  THEMES.forEach((t, idx) => {
    const card = document.createElement('div');
    card.className = 'theme-card';
    card.dataset.tags = t.tags.join(',');
    card.onclick = () => openCustomize(t);
    card.addEventListener('mouseenter', () => showCardPreview(t, card));
    card.addEventListener('mouseleave', hideCardPreview);

    const tagBadges = t.tags.map(tg => `<span class="card-tag">${tg}</span>`).join('');

    card.innerHTML = `
      <div class="card-num">${String(idx + 1).padStart(2, '0')}</div>
      <div class="card-mini-term" style="background:${t.colors.bg}">
        <div class="mini-chrome">
          <div class="mini-dot dot-r"></div>
          <div class="mini-dot dot-y"></div>
          <div class="mini-dot dot-g"></div>
          <span class="mini-title">${t.name}</span>
        </div>
        ${renderMiniPrompt(t)}
      </div>
      <div class="card-info">
        <div class="card-name" style="color:${t.colors.cursor}">${t.name}</div>
        <div class="card-sub">${PROMPT_STYLES.find(p => p.id === t.promptStyle)?.label || 'Starship'} · Fish</div>
        <div class="card-vibe" style="color:${t.colors.cursor};background:${t.colors.cursor}18">${t.vibe}</div>
        <div class="card-palette">${
          Object.values(t.colors).slice(0, 8).map(c =>
            `<div class="palette-dot" style="background:${c}"></div>`).join('')
        }</div>
        <div class="card-tags">
          ${tagBadges}
          ${t.ghosttyBuiltin ? '<span class="card-tag builtin">内置</span>' : ''}
          ${t.neon ? '<span class="card-tag" style="color:#ff7edb;background:#ff7edb18">Neon✦</span>' : ''}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterCards(tag) {
  state.filterTag = tag;
  $$('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.tag === tag));
  $$('.theme-card').forEach(c => {
    if (tag === 'all') { c.classList.remove('hidden'); return; }
    c.classList.toggle('hidden', !c.dataset.tags.includes(tag));
  });
}

// ── Rich mini-prompt renderer ─────────────────────────────────────────────────
// Renders a realistic terminal preview snippet for the given theme
function renderMiniPrompt(theme) {
  const c   = theme.colors;
  const sty = theme.promptStyle;
  const n   = theme.effects?.glow ?? theme.neon ?? false;
  const gs  = theme.effects?.glowStrength ?? theme.glowStrength ?? 8;

  // helper: apply color + optional glow
  const col = (color, extra = '') =>
    `style="${extra ? extra + ';' : ''}color:${color}${n ? `;text-shadow:0 0 ${gs}px ${color},0 0 ${gs*1.8}px ${color}66` : ''}"`;

  if (sty === 'powerline') {
    const bg1 = n ? `${c.blue}40` : `${c.blue}22`;
    const bg2 = n ? `${c.green}40` : `${c.green}22`;
    return `
      <div class="pline" style="margin-top:6px;font-size:10px">
        <span style="background:${bg1};color:${c.blue};padding:2px 7px;border-radius:3px 0 0 3px${n ? `;text-shadow:0 0 ${gs}px ${c.blue}` : ''}"> ~/projects</span>
        <span style="color:${bg1};font-size:16px;line-height:1;vertical-align:middle"></span>
        <span style="background:${bg2};color:${c.green};padding:2px 7px 2px 4px${n ? `;text-shadow:0 0 ${gs}px ${c.green}` : ''}"> main</span>
        <span style="color:${bg2};font-size:16px;line-height:1;vertical-align:middle"></span>
        <span ${col(c.blue)}> $ </span>
        <span style="color:${c.fg}">ls src/</span>
      </div>
      <div ${col(c.blue)} style="color:${c.blue};margin-top:2px${n ? `;text-shadow:0 0 6px ${c.blue}` : ''}">health/ &nbsp;nutrition/ &nbsp;sleep/</div>
      <div class="pline" style="margin-top:5px;font-size:10px">
        <span style="background:${bg1};color:${c.blue};padding:2px 7px;border-radius:3px 0 0 3px${n ? `;text-shadow:0 0 ${gs}px ${c.blue}` : ''}"> ~/projects</span>
        <span style="color:${bg1};font-size:16px;line-height:1;vertical-align:middle"></span>
        <span style="background:${bg2};color:${c.green};padding:2px 7px 2px 4px${n ? `;text-shadow:0 0 ${gs}px ${c.green}` : ''}"> main</span>
        <span style="color:${bg2};font-size:16px;line-height:1;vertical-align:middle"></span>
        <span ${col(c.blue)}> $ </span>
        <span class="pcursor-block" style="background:${c.cursor}${n ? `;box-shadow:0 0 8px ${c.cursor}` : ''}"></span>
      </div>
    `;
  }

  if (sty === 'pure') {
    return `
      <div ${col(c.magenta)} style="margin-top:5px">~/projects/active</div>
      <div ${col(c.cyan)}> main ✓</div>
      <div class="pline">
        <span ${col(c.cyan)}>❯ </span>
        <span style="color:${c.fg}">cat health.ts</span>
      </div>
      <div style="margin-top:2px;font-size:9.5px">
        <span style="color:${c.brightBlack}">// score calculator</span>
      </div>
      <div style="font-size:9.5px">
        <span ${col(c.blue)}>export </span>
        <span ${col(c.magenta)}>function </span>
        <span style="color:${c.fg}">calc(</span>
        <span ${col(c.yellow)}>d</span>
        <span style="color:${c.fg}">: </span>
        <span ${col(c.cyan)}>Data</span>
        <span style="color:${c.fg}">) {}</span>
      </div>
      <div class="pline" style="margin-top:5px">
        <span ${col(c.cyan)}>❯ </span>
        <span class="pcursor" style="background:${c.cursor}"></span>
      </div>
    `;
  }

  if (sty === 'robbyrussell') {
    return `
      <div class="pline" style="margin-top:5px">
        <span style="color:${c.green};font-size:12px${n ? `;text-shadow:0 0 ${gs}px ${c.green}` : ''}">➜ </span>
        <span ${col(c.blue)}>projects </span>
        <span style="color:${c.fg}">git:(</span>
        <span ${col(c.red)}>main</span>
        <span style="color:${c.fg}">) </span>
        <span ${col(c.yellow)}>✗ </span>
        <span style="color:${c.fg}">npm run build</span>
      </div>
      <div ${col(c.green)} style="margin-top:2px">✓ Build → dist/</div>
      <div class="pline" style="margin-top:4px">
        <span style="color:${c.green};font-size:12px">➜ </span>
        <span ${col(c.blue)}>projects </span>
        <span class="pcursor" style="background:${c.cursor}"></span>
      </div>
    `;
  }

  if (sty === 'agnoster') {
    return `
      <div class="pline" style="margin-top:5px;font-size:10px">
        <span style="background:${c.magenta};color:${c.bg};padding:2px 6px;font-weight:700">waino</span>
        <span style="color:${c.magenta};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.brightBlack};color:${c.fg};padding:2px 6px 2px 2px"> ~/projects</span>
        <span style="color:${c.brightBlack};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.green};color:${c.bg};padding:2px 6px 2px 2px;font-weight:700"> main</span>
        <span style="color:${c.green};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="color:${c.fg}"> ls</span>
      </div>
      <div ${col(c.blue)} style="margin-top:2px">src/ &nbsp;tests/ &nbsp;dist/</div>
      <div class="pline" style="margin-top:5px;font-size:10px">
        <span style="background:${c.magenta};color:${c.bg};padding:2px 6px;font-weight:700">waino</span>
        <span style="color:${c.magenta};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.brightBlack};color:${c.fg};padding:2px 6px 2px 2px"> ~/projects</span>
        <span style="color:${c.brightBlack};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="color:${c.fg}"> </span>
        <span class="pcursor" style="background:${c.cursor}"></span>
      </div>
    `;
  }

  if (sty === 'retro') {
    return `
      <div class="pline" style="margin-top:5px">
        <span ${col(c.green)} style="font-weight:700;color:${c.green}">waino</span>
        <span style="color:${c.fg}">@</span>
        <span ${col(c.cyan)} style="font-weight:700;color:${c.cyan}">mac</span>
        <span style="color:${c.fg}">:</span>
        <span ${col(c.blue)} style="font-weight:700;color:${c.blue}">~/projects</span>
        <span style="color:${c.fg}">$ </span>
        <span style="color:${c.fg}">git log --oneline -2</span>
      </div>
      <div ${col(c.yellow)} style="margin-top:2px;font-size:9.5px;color:${c.yellow}">a3f1b2c feat: nutrition API</div>
      <div ${col(c.yellow)} style="font-size:9.5px;color:${c.yellow}">9e72da1 fix: JWT refresh</div>
      <div class="pline" style="margin-top:4px">
        <span ${col(c.green)} style="font-weight:700;color:${c.green}">waino</span>
        <span style="color:${c.fg}">@</span>
        <span ${col(c.cyan)} style="font-weight:700;color:${c.cyan}">mac</span>
        <span style="color:${c.fg}">:~/projects$ </span>
        <span class="pcursor-block" style="background:${c.cursor}${n ? `;box-shadow:0 0 8px ${c.cursor}` : ''}"></span>
      </div>
    `;
  }

  // ── Default: Starship minimal ─────────────────────────────────────────────
  return `
    <div class="pline" style="margin-top:6px">
      <span ${col(c.blue)}>  </span>
      <span ${col(c.blue)} style="font-weight:600;color:${c.blue}">~/projects</span>
      <span style="color:${c.brightBlack}"> on </span>
      <span ${col(c.green)} style="color:${c.green}"> main</span>
      <span ${col(c.yellow)} style="color:${c.yellow}"> [!2]</span>
      <span ${col(c.green)} style="color:${c.green}"> ❯ </span>
      <span style="color:${c.fg}">cat health.ts</span>
    </div>
    <div style="margin-top:2px;font-size:9.5px">
      <span style="color:${c.brightBlack}${n ? `;text-shadow:0 0 5px ${c.brightBlack}` : ''}">// health score module</span>
    </div>
    <div style="font-size:9.5px">
      <span ${col(c.blue)} style="color:${c.blue}">export </span>
      <span ${col(c.magenta)} style="color:${c.magenta}">function </span>
      <span style="color:${c.fg}">calc(</span><span ${col(c.yellow)} style="color:${c.yellow}">d</span><span style="color:${c.fg}">: </span><span ${col(c.cyan)} style="color:${c.cyan}">Data</span><span style="color:${c.fg}">) {</span>
    </div>
    <div style="font-size:9.5px">
      <span style="color:${c.fg}">  return </span><span ${col(c.yellow)} style="color:${c.yellow}">d.steps * 0.3</span>
    </div>
    <div class="pline" style="margin-top:4px">
      <span ${col(c.blue)}>  </span>
      <span ${col(c.blue)} style="font-weight:600;color:${c.blue}">~/projects</span>
      <span ${col(c.green)} style="color:${c.green}"> ❯ </span>
      <span class="pcursor" style="background:${c.cursor}${n ? `;box-shadow:0 0 8px ${c.cursor}` : ''}"></span>
    </div>
  `;
}

// ── Rich preview (full detail in customizer) ───────────────────────────────────
function renderRichPreview(theme) {
  const c = theme.colors;
  const eff = theme.effects || { glow: theme.neon || false, glowStrength: theme.glowStrength || 8 };
  const n  = eff.glow ?? false;
  const gs = eff.glowStrength ?? 8;
  const g  = (color) => n ? `text-shadow:0 0 ${gs}px ${color},0 0 ${gs*1.6}px ${color}55;` : '';
  const promptHtml = renderMiniPrompt(theme);

  return promptHtml + `
    <div class="pline" style="margin-top:10px">
      <span style="color:${c.blue};${g(c.blue)}" data-colorkey="blue">  </span>
      <span style="color:${c.blue};font-weight:600;${g(c.blue)}" data-colorkey="blue">~/projects</span>
      <span style="color:${c.brightBlack}" data-colorkey="brightBlack"> on </span>
      <span style="color:${c.green};${g(c.green)}" data-colorkey="green"> main</span>
      <span style="color:${c.green};${g(c.green)}" data-colorkey="green"> ❯ </span>
      <span style="color:${c.fg}" data-colorkey="fg">npm test</span>
    </div>
    <div style="color:${c.brightBlack};margin-top:2px;font-size:11px" data-colorkey="brightBlack">▶ Running 24 tests…</div>
    <div style="color:${c.green};font-size:11px;${g(c.green)}" data-colorkey="green">✓ health.test.ts &nbsp;&nbsp;12 passed · 84ms</div>
    <div style="color:${c.green};font-size:11px;${g(c.green)}" data-colorkey="green">✓ nutrition.test.ts &nbsp;8 passed · 213ms</div>
    <div style="color:${c.yellow};font-size:11px;${g(c.yellow)}" data-colorkey="yellow">⚠ sleep.test.ts &nbsp;&nbsp;&nbsp;1 skipped · 91ms</div>
    <div style="color:${c.cyan};font-size:11px;margin-top:2px;${g(c.cyan)}" data-colorkey="cyan">Coverage: 87.3% · 21 passed, 1 skipped · 388ms</div>
    <div style="margin-top:8px;font-size:10.5px">
      <span style="color:${c.brightBlack};${g(c.brightBlack)}" data-colorkey="brightBlack">// autosuggestion demo (gray = Fish 自动建议)</span>
    </div>
    <div class="pline" style="font-size:10.5px">
      <span style="color:${c.green};${g(c.green)}" data-colorkey="green"> ❯ </span>
      <span style="color:${c.fg}" data-colorkey="fg">git push</span>
      <span style="color:${c.brightBlack}" data-colorkey="brightBlack"> origin main</span>
    </div>
  `;
}

// ── Customize View ────────────────────────────────────────────────────────────
function openCustomize(theme) {
  state.activeTheme  = theme;
  state.customColors = {};
  state.settings     = {};
  state.effects      = {};
  state.promptStyle  = theme.promptStyle;
  state.isBuilderMode = false;
  showView('customize');
  renderCustomizeView();
}

function renderCustomizeView() {
  const t = state.activeTheme;
  const c = getMergedColors();

  $('#breadcrumb-current').textContent = t.name;

  const previewWrap = $('#preview-wrap');
  previewWrap.innerHTML = buildPreviewWindow(t, c, false);

  renderColorSections();
  renderSettingsSections();
  updateConfigTabs();
}

function buildPreviewWindow(t, c, isBuilder) {
  const titlebarBg = `color-mix(in srgb, ${c.bg} 80%, black)`;
  const effects = getMergedEffects();
  const gs = effects.glowStrength || 8;
  const n = effects.glow;
  const glowStyle = n
    ? `box-shadow: 0 0 ${gs * 3}px ${c.cursor}55, 0 0 ${gs * 6}px ${c.cursor}28, 0 0 ${gs * 10}px ${c.cursor}12;`
    : '';
  return `
    <div id="live-preview" class="live-preview-wrap" style="${glowStyle}">
      <div class="preview-titlebar" style="background:${titlebarBg}">
        <div class="preview-dot dot-r"></div>
        <div class="preview-dot dot-y"></div>
        <div class="preview-dot dot-g"></div>
        <div class="preview-tabs">
          <div class="preview-tab active" style="background:${c.selection};color:${c.fg}${n ? `;text-shadow:0 0 ${gs}px ${c.fg}44` : ''}">
            ${isBuilder ? 'My Theme' : t.name.split(' ')[0]}
          </div>
          <div class="preview-tab inactive" style="color:${c.brightBlack}">~/projects</div>
        </div>
      </div>
      <div class="preview-terminal" style="background:${c.bg};position:relative">
        ${renderRichPreview({ ...t, colors: c })}
        ${buildEffectOverlays(effects)}
      </div>
    </div>
  `;
}

function renderColorSections() {
  const c = getMergedColors();
  const container = $('#color-sections');
  if (!container) return;

  container.innerHTML = COLOR_GROUPS.map(group => `
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>${group.icon} ${group.label}</span>
        ${group.desc ? `<span style="font-size:9px;color:var(--text-dim);margin-left:6px;font-weight:400">${group.desc}</span>` : ''}
        <span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="color-grid">
          ${group.keys.map(key => {
            const meta = COLOR_LABELS[key];
            return `
              <div class="color-item" onclick="openColorPicker('${key}', this)"
                onmouseenter="highlightColorKey('${key}')" onmouseleave="clearColorHighlight()">
                <div class="color-swatch" style="background:${c[key] || '#000'}" data-key="${key}"></div>
                <div style="flex:1;min-width:0">
                  <div class="color-label">${meta?.zh || key}</div>
                  <div class="color-semantic">${meta?.semantic || ''}</div>
                  <div class="color-hex">${c[key] || '#000000'}</div>
                </div>
                <input type="color" class="color-input" value="${c[key] || '#000000'}"
                  data-key="${key}" oninput="onColorChange('${key}', this.value)">
              </div>
            `;
          }).join('')}
        </div>
        <button class="reset-colors-btn"
          onclick="resetGroupColors([${group.keys.map(k => `'${k}'`).join(',')}])">
          ↺ 重置为主题默认色
        </button>
      </div>
    </div>
  `).join('');
}

function renderEffectsPanel() {
  const e = getMergedEffects();
  return `
    <div class="effect-row">
      <div class="effect-label">
        <span>霓虹发光</span>
        <span class="effect-badge neon-badge">Neon</span>
      </div>
      <button class="toggle-btn ${e.glow ? 'on' : ''}" onclick="toggleEffect('glow')">
        ${e.glow ? '开' : '关'}
      </button>
    </div>
    ${e.glow ? `
    <div class="slider-item" style="margin-top:10px">
      <div class="slider-label">
        <span>发光强度</span><span class="slider-val" id="glow-str-val">${e.glowStrength}</span>
      </div>
      <input type="range" min="2" max="20" step="1" value="${e.glowStrength}"
        oninput="onEffectChange('glowStrength', parseInt(this.value)); document.getElementById('glow-str-val').textContent=this.value">
    </div>` : ''}
    <div class="effect-row" style="margin-top:12px">
      <div class="effect-label">
        <span>扫描线</span>
        <span class="effect-badge crt-badge">CRT</span>
      </div>
      <button class="toggle-btn ${e.scanlines ? 'on' : ''}" onclick="toggleEffect('scanlines')">
        ${e.scanlines ? '开' : '关'}
      </button>
    </div>
    <div class="effect-row" style="margin-top:12px">
      <div class="effect-label">
        <span>暗角光晕</span>
        <span class="effect-badge vignette-badge">Film</span>
      </div>
      <button class="toggle-btn ${e.vignette ? 'on' : ''}" onclick="toggleEffect('vignette')">
        ${e.vignette ? '开' : '关'}
      </button>
    </div>
  `;
}

function renderSettingsSections() {
  const s = getMergedSettings();
  const container = $('#settings-sections');
  if (!container) return;

  container.innerHTML = `
    <!-- Visual Effects -->
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>✨ 视觉特效</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        ${renderEffectsPanel()}
      </div>
    </div>

    <!-- Effects -->
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>⚙ 窗口效果</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="slider-group">
          <div class="slider-item">
            <div class="slider-label">
              <span>透明度</span><span class="slider-val" id="opacity-val">${s.opacity}</span>
            </div>
            <input type="range" min="0.5" max="1.0" step="0.01" value="${s.opacity}"
              oninput="onSettingChange('opacity', parseFloat(this.value)); document.getElementById('opacity-val').textContent=parseFloat(this.value).toFixed(2)">
          </div>
          <div class="slider-item">
            <div class="slider-label">
              <span>模糊强度</span><span class="slider-val" id="blur-val">${s.blur}</span>
            </div>
            <input type="range" min="0" max="30" step="1" value="${s.blur}"
              oninput="onSettingChange('blur', parseInt(this.value)); document.getElementById('blur-val').textContent=this.value">
          </div>
          <div class="slider-item">
            <div class="slider-label">
              <span>水平内边距</span><span class="slider-val" id="px-val">${s.paddingX}</span>
            </div>
            <input type="range" min="4" max="32" step="2" value="${s.paddingX}"
              oninput="onSettingChange('paddingX', parseInt(this.value)); document.getElementById('px-val').textContent=this.value">
          </div>
          <div class="slider-item">
            <div class="slider-label">
              <span>垂直内边距</span><span class="slider-val" id="py-val">${s.paddingY}</span>
            </div>
            <input type="range" min="4" max="28" step="2" value="${s.paddingY}"
              oninput="onSettingChange('paddingY', parseInt(this.value)); document.getElementById('py-val').textContent=this.value">
          </div>
        </div>
        <div class="divider mt-8"></div>
        <div class="gap-label mt-8">光标样式</div>
        <div class="cursor-opts">
          ${['bar','block','underline'].map(cs =>
            `<div class="cursor-opt ${s.cursorStyle === cs ? 'selected' : ''}" onclick="setCursorStyle('${cs}')">${cs}</div>`
          ).join('')}
        </div>
      </div>
    </div>

    <!-- Prompt -->
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>✦ Prompt 风格</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="radio-group">
          ${PROMPT_STYLES.map(ps => `
            <div class="radio-item ${getPromptStyle() === ps.id ? 'selected' : ''}" onclick="setPromptStyle('${ps.id}')">
              <div class="radio-circle"></div>
              <div class="radio-text">
                <span class="radio-label">${ps.label}</span>
                <span class="radio-desc">${ps.desc}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Font -->
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>A 字体</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <select class="settings-select" onchange="onFontChange(this.value)">
          ${FONTS.map(f => `<option ${f === state.font ? 'selected' : ''} value="${f}">${f}</option>`).join('')}
        </select>
        <div class="font-row">
          <span class="font-label">字体大小:</span>
          <input class="font-size-input" type="number" min="10" max="24" value="${state.fontSize}"
            onchange="onFontSizeChange(parseInt(this.value))">
          <span class="font-label">px</span>
        </div>
      </div>
    </div>

    <!-- Fish plugins -->
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>🐟 Fish 插件</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="checkbox-group">
          ${FISH_PLUGINS.map(p => `
            <div class="checkbox-item ${state.enabledPlugins.includes(p.id) ? 'checked' : ''}"
              onclick="togglePlugin('${p.id}', this)">
              <div class="checkbox-box"></div>
              <div class="checkbox-text">
                <div class="checkbox-label">${p.label}</div>
                <div class="checkbox-desc">${p.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ── Live preview update ───────────────────────────────────────────────────────
function refreshPreview() {
  const t = state.activeTheme;
  if (!t) return;
  const c = getMergedColors();
  const effects = getMergedEffects();
  const mockTheme = { ...t, colors: c };

  const term = document.querySelector('.preview-terminal');
  if (term) {
    term.style.background = c.bg;
    term.innerHTML = renderRichPreview(mockTheme) + buildEffectOverlays(effects);
  }

  const livePreview = document.querySelector('#live-preview');
  if (livePreview) {
    const gs = effects.glowStrength || 8;
    livePreview.style.boxShadow = effects.glow
      ? `0 0 ${gs * 3}px ${c.cursor}55, 0 0 ${gs * 6}px ${c.cursor}28, 0 0 ${gs * 10}px ${c.cursor}12`
      : '';
  }

  const titlebar = document.querySelector('.preview-titlebar');
  if (titlebar) titlebar.style.background = `color-mix(in srgb, ${c.bg} 80%, black)`;

  const activeTab = document.querySelector('.preview-tab.active');
  if (activeTab) { activeTab.style.background = c.selection; activeTab.style.color = c.fg; }
  const inactiveTabs = document.querySelectorAll('.preview-tab.inactive');
  inactiveTabs.forEach(tab => { tab.style.color = c.brightBlack; });
}

// ── Event handlers (exposed to window for inline HTML) ────────────────────────
window.onColorChange = function(key, value) {
  state.customColors[key] = value;
  // Update all swatches for this key
  document.querySelectorAll(`[data-key="${key}"]`).forEach(el => {
    if (el.classList.contains('color-swatch') || el.classList.contains('builder-swatch')) {
      el.style.background = value;
    }
    const parent = el.closest('.color-item, .builder-color-item');
    if (parent) {
      const hex = parent.querySelector('.color-hex, .builder-color-hex');
      if (hex) hex.textContent = value;
    }
  });
  refreshPreview();
  updateConfigTabs();
};

window.openColorPicker = function(key, itemEl) {
  const input = itemEl.querySelector('.color-input');
  if (input) input.click();
};

window.resetGroupColors = function(keys) {
  if (!state.activeTheme) return;
  keys.forEach(k => delete state.customColors[k]);
  renderColorSections();
  refreshPreview();
  updateConfigTabs();
};

window.toggleSection = function(header) {
  header.closest('.settings-section').classList.toggle('collapsed');
};

window.onSettingChange = function(key, value) {
  state.settings[key] = value;
  updateConfigTabs();
};

window.toggleEffect = function(key) {
  const cur = getMergedEffects();
  state.effects[key] = !cur[key];
  renderSettingsSections();
  refreshPreview();
};

window.onEffectChange = function(key, value) {
  state.effects[key] = value;
  refreshPreview();
};

// ── Color key hover highlight ─────────────────────────────────────────────────
window.highlightColorKey = function(key) {
  clearColorHighlight();
  // Highlight matching elements in the live preview
  document.querySelectorAll(`#live-preview [data-colorkey="${key}"]`).forEach(el => {
    el.classList.add('colorkey-highlight');
  });
  // For bg/selection: highlight the terminal background itself
  if (key === 'bg' || key === 'selection') {
    const term = document.querySelector('#live-preview .preview-terminal');
    if (term) term.classList.add('colorkey-highlight-bg');
  }
  if (key === 'cursor') {
    document.querySelectorAll('#live-preview .pcursor, #live-preview .pcursor-block').forEach(el =>
      el.classList.add('colorkey-highlight-cursor'));
  }
};

window.clearColorHighlight = function() {
  document.querySelectorAll('#live-preview .colorkey-highlight').forEach(el =>
    el.classList.remove('colorkey-highlight'));
  const term = document.querySelector('#live-preview .preview-terminal');
  if (term) {
    term.classList.remove('colorkey-highlight-bg');
    term.classList.remove('colorkey-highlight-cursor');
  }
  document.querySelectorAll('#live-preview .colorkey-highlight-cursor').forEach(el =>
    el.classList.remove('colorkey-highlight-cursor'));
};

window.setCursorStyle = function(style) {
  state.settings.cursorStyle = style;
  document.querySelectorAll('.cursor-opt').forEach(el =>
    el.classList.toggle('selected', el.textContent.trim() === style));
  updateConfigTabs();
};

window.setPromptStyle = function(style) {
  state.promptStyle = style;
  document.querySelectorAll('.radio-item').forEach(el =>
    el.classList.toggle('selected', el.getAttribute('onclick')?.includes(`'${style}'`)));
  refreshPreview();
  updateConfigTabs();
};

window.onFontChange    = function(font) { state.font = font; updateConfigTabs(); };
window.onFontSizeChange = function(sz)  { state.fontSize = sz; updateConfigTabs(); };

window.togglePlugin = function(id, itemEl) {
  const idx = state.enabledPlugins.indexOf(id);
  if (idx > -1) {
    state.enabledPlugins.splice(idx, 1);
    itemEl.classList.remove('checked');
  } else {
    state.enabledPlugins.push(id);
    itemEl.classList.add('checked');
  }
  updateConfigTabs();
};

// ── Config Tab logic ──────────────────────────────────────────────────────────
function updateConfigTabs() {
  const t = state.activeTheme;
  if (!t) return;
  const cc = state.customColors;
  const s  = state.settings;
  const ps = getPromptStyle();

  const configs = {
    install:  generateInstallScript(t, cc, s, ps, state.enabledPlugins, state.font, state.fontSize),
    ghostty:  generateGhosttyConfig(t, cc, s, state.font, state.fontSize),
    fish:     generateFishConfig(state.enabledPlugins),
    starship: generateStarshipConfig(t, cc, ps),
  };

  Object.entries(configs).forEach(([tab, content]) => {
    // Update both customize-view and builder-view textareas
    document.querySelectorAll(`#config-${tab}`).forEach(ta => { ta.value = content; });
  });
}

window.switchConfigTab = function(tab) {
  state.activeConfigTab = tab;
  document.querySelectorAll('.config-tab-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.config-tab-content').forEach(c =>
    c.classList.toggle('active', c.id === `tab-${tab}`));
};

window.copyCurrentTab = function() {
  const ta = document.querySelector(`#config-${state.activeConfigTab}`);
  if (ta) copyToClipboard(ta.value);
};

window.copyInstallScript = function() {
  const ta = document.querySelector('#config-install');
  if (ta) copyToClipboard(ta.value);
};

// ── Custom Builder ────────────────────────────────────────────────────────────
function openBuilder(loadFromId) {
  const base = loadFromId ? THEMES.find(t => t.id === loadFromId) : null;
  state.activeTheme = JSON.parse(JSON.stringify(base || BLANK_THEME));
  state.activeTheme.id = 'custom';
  state.activeTheme.ghosttyBuiltin = false;
  state.customColors = {};
  state.settings = {};
  state.effects = {};
  state.promptStyle  = state.activeTheme.promptStyle;
  state.isBuilderMode = true;
  showView('builder');
  renderBuilderView();
}

function renderBuilderView() {
  const t = state.activeTheme;
  const c = getMergedColors();

  const nameInput = $('#builder-name-input');
  if (nameInput) nameInput.value = t.name;

  // Populate preset dropdown
  const presetSel = $('#load-preset-select');
  if (presetSel) {
    presetSel.innerHTML = `<option value="">— 从主题加载颜色 —</option>` +
      THEMES.map(th => `<option value="${th.id}">${th.name}</option>`).join('');
  }

  const wrap = $('#builder-preview-wrap');
  if (wrap) wrap.innerHTML = buildPreviewWindow(t, c, true);

  renderBuilderColorGrid();
  renderBuilderPromptRadio();
  updateConfigTabs();
}

function renderBuilderColorGrid() {
  const c = getMergedColors();
  const grid = $('#builder-color-grid');
  if (!grid) return;

  // Render in groups with section headers
  grid.innerHTML = COLOR_GROUPS.map(group => `
    <div class="builder-group">
      <div class="builder-group-label">${group.icon} ${group.label} <span class="builder-group-desc">${group.desc || ''}</span></div>
      <div class="builder-colors-row">
        ${group.keys.map(key => {
          const meta = COLOR_LABELS[key];
          return `
            <div class="builder-color-item" onclick="openBuilderColorPicker('${key}', this)" title="${meta?.semantic || ''}"
              onmouseenter="highlightColorKey('${key}')" onmouseleave="clearColorHighlight()">
              <div class="builder-swatch" style="background:${c[key] || '#000'}" data-key="${key}"></div>
              <div class="builder-color-info">
                <div class="builder-color-name">${meta?.zh || key}</div>
                <div class="builder-color-semantic">${meta?.semantic || ''}</div>
                <div class="builder-color-hex">${c[key] || '#000000'}</div>
              </div>
              <input type="color" class="color-input" value="${c[key] || '#000000'}"
                data-key="${key}" oninput="onColorChange('${key}', this.value)"
                style="position:absolute;opacity:0;width:0;height:0">
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
}

function renderBuilderPromptRadio() {
  const pg = $('#builder-prompt-group');
  if (!pg) return;
  pg.innerHTML = PROMPT_STYLES.map(ps => `
    <div class="radio-item ${getPromptStyle() === ps.id ? 'selected' : ''}" onclick="setPromptStyle('${ps.id}')">
      <div class="radio-circle"></div>
      <div class="radio-text">
        <span class="radio-label">${ps.label}</span>
        <span class="radio-desc">${ps.desc}</span>
      </div>
    </div>
  `).join('');
}

window.openBuilderColorPicker = function(key, itemEl) {
  const input = itemEl.querySelector('.color-input');
  if (input) input.click();
};

window.loadBuilderPreset = function(id) {
  if (!id) return;
  const theme = THEMES.find(t => t.id === id);
  if (!theme) return;
  state.activeTheme = JSON.parse(JSON.stringify(theme));
  state.activeTheme.id = 'custom';
  state.activeTheme.ghosttyBuiltin = false;
  state.customColors = {};
  state.promptStyle  = theme.promptStyle;
  renderBuilderView();
};

window.randomizeColors = function() {
  const hsl = (h, s, l) => {
    s /= 100; l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = n => {
      const k = (n + h / 30) % 12;
      return Math.round(255 * (l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1))).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };
  const base = Math.random() * 360;
  const bg = hsl(base, 15 + Math.random() * 20, 8 + Math.random() * 12);
  const colors = {
    bg,
    fg:           hsl(base, 5, 80 + Math.random() * 15),
    cursor:       hsl((base + 120) % 360, 70 + Math.random() * 20, 65 + Math.random() * 15),
    selection:    hsl(base, 20, 20 + Math.random() * 8),
    black:        hsl(base, 15, 18 + Math.random() * 8),
    red:          hsl(0 + Math.random() * 20, 70 + Math.random() * 20, 60 + Math.random() * 10),
    green:        hsl(100 + Math.random() * 40, 50 + Math.random() * 30, 55 + Math.random() * 15),
    yellow:       hsl(40 + Math.random() * 20, 80 + Math.random() * 15, 65 + Math.random() * 10),
    blue:         hsl((base + 60) % 360, 60 + Math.random() * 25, 60 + Math.random() * 15),
    magenta:      hsl((base + 180) % 360, 55 + Math.random() * 25, 60 + Math.random() * 15),
    cyan:         hsl((base + 90) % 360, 50 + Math.random() * 30, 60 + Math.random() * 15),
    white:        hsl(base, 8, 72 + Math.random() * 15),
    brightBlack:  hsl(base, 10, 35 + Math.random() * 10),
    brightRed:    hsl(0 + Math.random() * 20, 75, 65),
    brightGreen:  hsl(110 + Math.random() * 30, 55, 62),
    brightYellow: hsl(45 + Math.random() * 15, 85, 70),
    brightBlue:   hsl((base + 60) % 360, 65, 68),
    brightMagenta:hsl((base + 180) % 360, 60, 68),
    brightCyan:   hsl((base + 90) % 360, 55, 68),
    brightWhite:  hsl(base, 5, 90 + Math.random() * 8),
  };
  // Merge into customColors
  Object.assign(state.customColors, colors);
  renderBuilderColorGrid();
  const wrap = $('#builder-preview-wrap');
  if (wrap) wrap.innerHTML = buildPreviewWindow(state.activeTheme, getMergedColors(), true);
  updateConfigTabs();
};

// ── Init ──────────────────────────────────────────────────────────────────────
export function init() {
  renderGallery();

  $$('.nav-btn').forEach(btn => {
    btn.onclick = () => {
      if (btn.dataset.view === 'builder') {
        openBuilder();
      } else {
        showView(btn.dataset.view);
      }
    };
  });

  $$('.filter-btn').forEach(btn => {
    btn.onclick = () => filterCards(btn.dataset.tag);
  });

  window.goToGallery = () => showView('gallery');
  window.$ = $;
  window.state = state;

  showView('gallery');
}
