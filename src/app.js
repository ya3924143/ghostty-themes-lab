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
};

// ── DOM refs ──────────────────────────────────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

// ── Helpers ───────────────────────────────────────────────────────────────────
function getMergedColors() {
  if (!state.activeTheme) return {};
  return { ...state.activeTheme.colors, ...state.customColors };
}
function getMergedSettings() {
  if (!state.activeTheme) return {};
  return { ...state.activeTheme.settings, ...state.settings };
}
function getPromptStyle() {
  return state.promptStyle || (state.activeTheme && state.activeTheme.promptStyle) || 'minimal';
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

// ── Navigation ────────────────────────────────────────────────────────────────
function showView(name) {
  state.view = name;
  $$('.view').forEach(v => v.classList.toggle('active', v.id === `${name}-view`));
  $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === name));
}

// ── Gallery ───────────────────────────────────────────────────────────────────
function renderGallery() {
  const grid = $('#theme-grid');
  grid.innerHTML = '';
  THEMES.forEach(t => {
    const card = document.createElement('div');
    card.className = 'theme-card';
    card.dataset.tags = t.tags.join(',');
    card.onclick = () => openCustomize(t);

    const tagBadges = t.tags.map(tg =>
      `<span class="card-tag">${tg}</span>`).join('');
    const palette = t.palette || Object.values(t.colors).slice(0, 8);

    card.innerHTML = `
      <div class="card-num">${String(t.id).padStart ? String(THEMES.indexOf(t) + 1).padStart(2,'0') : ''}</div>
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
        <div class="card-sub">${PROMPT_STYLES.find(p=>p.id===t.promptStyle)?.label || 'Starship'} · Fish</div>
        <div class="card-vibe" style="color:${t.colors.cursor};background:${t.colors.cursor}18">${t.vibe}</div>
        <div class="card-palette">${Object.values(t.colors).slice(0,8).map(c =>
          `<div class="palette-dot" style="background:${c}"></div>`).join('')}</div>
        <div class="card-tags">
          ${tagBadges}
          ${t.ghosttyBuiltin ? '<span class="card-tag builtin">内置</span>' : ''}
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

// ── Mini prompt renderer ──────────────────────────────────────────────────────
function renderMiniPrompt(theme) {
  const c = theme.colors;
  const style = theme.promptStyle;
  const lines = [];

  if (style === 'powerline') {
    lines.push(`
      <div class="pline" style="margin-top:6px;font-size:10px">
        <span style="background:${c.blue}22;color:${c.blue};padding:2px 7px;border-radius:3px 0 0 3px"> ~/projects</span>
        <span style="color:${c.blue}22;font-size:16px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.green}22;color:${c.green};padding:2px 7px 2px 4px"> main</span>
        <span style="color:${c.green}22;font-size:16px;line-height:1;vertical-align:middle"></span>
        <span style="color:${c.blue}"> $ </span>
        <span style="color:${c.fg}">ls</span>
      </div>
      <div style="color:${c.blue};margin-top:2px">src/&nbsp; tests/&nbsp; dist/</div>
      <div class="pline" style="margin-top:5px;font-size:10px">
        <span style="background:${c.blue}22;color:${c.blue};padding:2px 7px;border-radius:3px 0 0 3px"> ~/projects</span>
        <span style="color:${c.blue}22;font-size:16px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.green}22;color:${c.green};padding:2px 7px 2px 4px"> main</span>
        <span style="color:${c.green}22;font-size:16px;line-height:1;vertical-align:middle"></span>
        <span style="color:${c.blue}"> $ </span>
        <span class="pcursor-block" style="background:${c.cursor}"></span>
      </div>
    `);
  } else if (style === 'pure') {
    lines.push(`
      <div style="color:${c.magenta};margin-top:5px">~/projects/active</div>
      <div style="color:${c.cyan}"> main ✓</div>
      <div class="pline">
        <span style="color:${c.cyan}">❯ </span>
        <span style="color:${c.fg}">git log -2</span>
      </div>
      <div style="color:${c.yellow};margin-top:2px;font-size:9.5px">a3f1b2c feat: nutrition</div>
      <div class="pline" style="margin-top:4px">
        <span style="color:${c.cyan}">❯ </span>
        <span class="pcursor" style="background:${c.cursor}"></span>
      </div>
    `);
  } else if (style === 'robbyrussell') {
    lines.push(`
      <div class="pline" style="margin-top:5px">
        <span style="color:${c.green};font-size:12px">➜ </span>
        <span style="color:${c.blue}">projects </span>
        <span style="color:${c.fg}">git:(</span>
        <span style="color:${c.red}">main</span>
        <span style="color:${c.fg}">) </span>
        <span style="color:${c.yellow}">✗ </span>
        <span style="color:${c.fg}">npm run build</span>
      </div>
      <div style="color:${c.green};margin-top:2px">✓ Build complete</div>
      <div class="pline" style="margin-top:4px">
        <span style="color:${c.green};font-size:12px">➜ </span>
        <span style="color:${c.blue}">projects </span>
        <span class="pcursor" style="background:${c.cursor}"></span>
      </div>
    `);
  } else if (style === 'agnoster') {
    lines.push(`
      <div class="pline" style="margin-top:5px;font-size:10px">
        <span style="background:${c.magenta};color:${c.bg};padding:2px 6px;font-weight:700">waino</span>
        <span style="color:${c.magenta};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.brightBlack};color:${c.fg};padding:2px 6px 2px 2px"> ~/projects</span>
        <span style="color:${c.brightBlack};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.green};color:${c.bg};padding:2px 6px 2px 2px;font-weight:700"> main</span>
        <span style="color:${c.green};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="color:${c.fg}"> </span>
        <span style="color:${c.fg}">ls src/</span>
      </div>
      <div style="color:${c.blue};margin-top:2px">health/ nutrition/ sleep/</div>
      <div class="pline" style="margin-top:5px;font-size:10px">
        <span style="background:${c.magenta};color:${c.bg};padding:2px 6px;font-weight:700">waino</span>
        <span style="color:${c.magenta};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="background:${c.brightBlack};color:${c.fg};padding:2px 6px 2px 2px"> ~/projects</span>
        <span style="color:${c.brightBlack};font-size:18px;line-height:1;vertical-align:middle"></span>
        <span style="color:${c.fg}"> </span>
        <span class="pcursor" style="background:${c.cursor}"></span>
      </div>
    `);
  } else if (style === 'retro') {
    lines.push(`
      <div class="pline" style="margin-top:5px">
        <span style="color:${c.green};font-weight:700">waino</span>
        <span style="color:${c.fg}">@</span>
        <span style="color:${c.cyan};font-weight:700">mac</span>
        <span style="color:${c.fg}">:</span>
        <span style="color:${c.blue};font-weight:700">~/projects</span>
        <span style="color:${c.fg}">$ </span>
        <span style="color:${c.fg}">git log --oneline -2</span>
      </div>
      <div style="color:${c.yellow};margin-top:2px;font-size:9.5px">a3f1b2c feat: API</div>
      <div style="color:${c.yellow};font-size:9.5px">9e72da1 fix: auth</div>
      <div class="pline" style="margin-top:4px">
        <span style="color:${c.green};font-weight:700">waino</span>
        <span style="color:${c.fg}">@</span>
        <span style="color:${c.cyan};font-weight:700">mac</span>
        <span style="color:${c.fg}">:</span>
        <span style="color:${c.blue};font-weight:700">~/projects</span>
        <span style="color:${c.fg}">$ </span>
        <span class="pcursor-block" style="background:${c.cursor}"></span>
      </div>
    `);
  } else {
    // Minimal Starship
    lines.push(`
      <div class="pline" style="margin-top:6px">
        <span style="color:${c.blue}"> </span>&nbsp;
        <span style="color:${c.blue};font-weight:600">~/projects</span>
        <span style="color:${c.brightBlack}"> on </span>
        <span style="color:${c.green}"> main</span>
        <span style="color:${c.yellow}"> [!2]</span>
        <span style="color:${c.green}"> ❯ </span>
        <span style="color:${c.fg}">ls src/</span>
      </div>
      <div style="color:${c.blue};margin-top:2px">health/ &nbsp; nutrition/ &nbsp; sleep/</div>
      <div class="pline" style="margin-top:4px">
        <span style="color:${c.blue}"> </span>&nbsp;
        <span style="color:${c.blue};font-weight:600">~/projects</span>
        <span style="color:${c.brightBlack}"> on </span>
        <span style="color:${c.green}"> main</span>
        <span style="color:${c.green}"> ❯ </span>
        <span class="pcursor" style="background:${c.cursor}"></span>
      </div>
    `);
  }
  return lines.join('');
}

// ── Live Preview ──────────────────────────────────────────────────────────────
function updatePreviewColors() {
  const c = getMergedColors();
  const preview = $('#live-preview');
  if (!preview) return;

  Object.entries({
    '--p-bg': c.bg, '--p-fg': c.fg, '--p-cursor': c.cursor,
    '--p-sel': c.selection, '--p-black': c.black, '--p-red': c.red,
    '--p-green': c.green, '--p-yellow': c.yellow, '--p-blue': c.blue,
    '--p-magenta': c.magenta, '--p-cyan': c.cyan, '--p-white': c.white,
    '--p-dim': c.brightBlack, '--p-bright': c.brightWhite,
  }).forEach(([k, v]) => preview.style.setProperty(k, v));

  // Apply background directly
  const term = preview.querySelector('.preview-terminal');
  const titlebar = preview.querySelector('.preview-titlebar');
  if (term) term.style.background = c.bg;
  if (titlebar) titlebar.style.background = `color-mix(in srgb, ${c.bg} 80%, black)`;

  // Update titlebar text and tab
  const activeTab = preview.querySelector('.preview-tab.active');
  if (activeTab) activeTab.style.cssText = `background:${c.selection};color:${c.fg}`;
  const inactiveTabs = preview.querySelectorAll('.preview-tab.inactive');
  inactiveTabs.forEach(t => { t.style.color = c.brightBlack; });

  // Update glow color on wrapper
  const wrap = preview.closest('.live-preview-wrap');
  if (wrap) {
    wrap.style.setProperty('--preview-accent', c.cursor);
    wrap.style.setProperty('--preview-blue', c.blue);
    wrap.style.setProperty('--preview-cyan', c.cyan);
  }

  // Re-render terminal content with new colors
  renderPreviewContent();
}

function renderPreviewContent() {
  const t = state.activeTheme;
  if (!t) return;
  const c = getMergedColors();
  const mockTheme = { ...t, colors: c };
  const term = document.querySelector('.preview-terminal');
  if (!term) return;
  term.innerHTML = renderMiniPrompt(mockTheme) + `
    <div class="pline" style="margin-top:8px">
      <span style="color:${c.blue}"> </span>&nbsp;
      <span style="color:${c.blue};font-weight:600">~/projects</span>
      <span style="color:${c.brightBlack}"> on </span>
      <span style="color:${c.green}"> main</span>
      <span style="color:${c.green}"> ❯ </span>
      <span style="color:${c.fg}">npm test</span>
    </div>
    <div style="color:${c.brightBlack};margin-top:2px;font-size:11px">▶ Running 24 tests...</div>
    <div style="color:${c.green};font-size:11px">✓ health.test.ts &nbsp; 12 passed · 84ms</div>
    <div style="color:${c.green};font-size:11px">✓ nutrition.test.ts &nbsp; 8 passed · 213ms</div>
    <div style="color:${c.yellow};font-size:11px">⚠ sleep.test.ts &nbsp; 1 skipped · 91ms</div>
    <div style="color:${c.cyan};font-size:11px;margin-top:2px">Coverage: 87.3% · 21 passed, 1 skipped · 388ms</div>
  `;
}

// ── Customize View ────────────────────────────────────────────────────────────
function openCustomize(theme) {
  state.activeTheme = theme;
  state.customColors = {};
  state.settings = {};
  state.promptStyle = theme.promptStyle;
  showView('customize');
  renderCustomizeView();
}

function renderCustomizeView() {
  const t = state.activeTheme;
  const c = getMergedColors();
  const s = getMergedSettings();

  // Breadcrumb
  $('#breadcrumb-current').textContent = t.name;

  // Build preview window
  const previewWrap = $('#preview-wrap');
  previewWrap.innerHTML = `
    <div id="live-preview" class="live-preview-wrap">
      <div class="preview-titlebar" style="background:color-mix(in srgb,${c.bg} 80%,black)">
        <div class="preview-dot dot-r"></div>
        <div class="preview-dot dot-y"></div>
        <div class="preview-dot dot-g"></div>
        <div class="preview-tabs">
          <div class="preview-tab active" style="background:${c.selection};color:${c.fg}">
            <span>~/projects</span>
          </div>
          <div class="preview-tab inactive" style="color:${c.brightBlack}">
            <span>health-butler</span>
          </div>
        </div>
      </div>
      <div class="preview-terminal" style="background:${c.bg}">
        ${renderMiniPrompt({ ...t, colors: c })}
      </div>
    </div>
  `;

  // Color sections
  renderColorSections();

  // Settings sections
  renderSettingsSections();

  // Config tabs
  updateConfigTabs();
}

function renderColorSections() {
  const t = state.activeTheme;
  const c = getMergedColors();
  const container = $('#color-sections');
  if (!container) return;

  container.innerHTML = COLOR_GROUPS.map(group => `
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>${group.label}</span>
        <span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="color-grid">
          ${group.keys.map(key => `
            <div class="color-item" onclick="openColorPicker('${key}', this)">
              <div class="color-swatch" style="background:${c[key] || '#000'}" data-key="${key}"></div>
              <div style="flex:1;min-width:0">
                <div class="color-label">${COLOR_LABELS[key]}</div>
                <div class="color-hex">${c[key] || '#000000'}</div>
              </div>
              <input type="color" class="color-input" value="${c[key] || '#000000'}"
                data-key="${key}" oninput="onColorChange('${key}', this.value)">
            </div>
          `).join('')}
        </div>
        <button class="reset-colors-btn" onclick="resetGroupColors([${group.keys.map(k=>`'${k}'`).join(',')}])">
          ↺ 重置为主题默认色
        </button>
      </div>
    </div>
  `).join('');
}

function renderSettingsSections() {
  const t = state.activeTheme;
  const s = getMergedSettings();
  const container = $('#settings-sections');
  if (!container) return;

  // Ghostty effects
  const effectsHtml = `
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>窗口效果</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="slider-group">
          <div class="slider-item">
            <div class="slider-label">
              <span>透明度</span>
              <span class="slider-val" id="opacity-val">${s.opacity}</span>
            </div>
            <input type="range" min="0.5" max="1.0" step="0.01" value="${s.opacity}"
              oninput="onSettingChange('opacity', parseFloat(this.value)); $('#opacity-val').textContent=this.value">
          </div>
          <div class="slider-item">
            <div class="slider-label">
              <span>模糊强度</span>
              <span class="slider-val" id="blur-val">${s.blur}</span>
            </div>
            <input type="range" min="0" max="30" step="1" value="${s.blur}"
              oninput="onSettingChange('blur', parseInt(this.value)); $('#blur-val').textContent=this.value">
          </div>
          <div class="slider-item">
            <div class="slider-label"><span>水平内边距</span><span class="slider-val" id="px-val">${s.paddingX}</span></div>
            <input type="range" min="4" max="32" step="2" value="${s.paddingX}"
              oninput="onSettingChange('paddingX', parseInt(this.value)); $('#px-val').textContent=this.value">
          </div>
          <div class="slider-item">
            <div class="slider-label"><span>垂直内边距</span><span class="slider-val" id="py-val">${s.paddingY}</span></div>
            <input type="range" min="4" max="28" step="2" value="${s.paddingY}"
              oninput="onSettingChange('paddingY', parseInt(this.value)); $('#py-val').textContent=this.value">
          </div>
        </div>
        <div class="divider mt-8"></div>
        <div class="gap-label mt-8">光标样式</div>
        <div class="cursor-opts">
          ${['bar','block','underline'].map(cs =>
            `<div class="cursor-opt ${s.cursorStyle===cs?'selected':''}" onclick="setCursorStyle('${cs}')">${cs}</div>`
          ).join('')}
        </div>
      </div>
    </div>
  `;

  // Prompt style
  const promptHtml = `
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>Prompt 风格</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="radio-group">
          ${PROMPT_STYLES.map(ps => `
            <div class="radio-item ${getPromptStyle()===ps.id?'selected':''}" onclick="setPromptStyle('${ps.id}')">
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
  `;

  // Font
  const fontHtml = `
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>字体</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <select class="settings-select" onchange="onFontChange(this.value)">
          ${FONTS.map(f => `<option ${f===state.font?'selected':''} value="${f}">${f}</option>`).join('')}
        </select>
        <div class="font-row">
          <span class="font-label">字体大小:</span>
          <input class="font-size-input" type="number" min="10" max="24" value="${state.fontSize}"
            onchange="onFontSizeChange(parseInt(this.value))">
          <span class="font-label">px</span>
        </div>
      </div>
    </div>
  `;

  // Fish plugins
  const pluginsHtml = `
    <div class="settings-section">
      <div class="settings-section-header" onclick="toggleSection(this)">
        <span>Fish 插件 (Fisher)</span><span class="section-toggle">▼</span>
      </div>
      <div class="settings-section-body">
        <div class="checkbox-group">
          ${FISH_PLUGINS.map(p => `
            <div class="checkbox-item ${state.enabledPlugins.includes(p.id)?'checked':''}"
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

  container.innerHTML = effectsHtml + promptHtml + fontHtml + pluginsHtml;
}

// ── Customize event handlers ───────────────────────────────────────────────────
window.onColorChange = function(key, value) {
  state.customColors[key] = value;
  // Update swatch display
  $$(`[data-key="${key}"]`).forEach(el => {
    if (el.classList.contains('color-swatch') || el.classList.contains('builder-swatch')) {
      el.style.background = value;
    }
    const hex = el.closest('.color-item, .builder-color-item')?.querySelector('.color-hex, .builder-color-hex');
    if (hex) hex.textContent = value;
  });
  updatePreviewColors();
  updateConfigTabs();
};

window.openColorPicker = function(key, itemEl) {
  const input = itemEl.querySelector('.color-input') || itemEl.nextElementSibling;
  if (input && input.type === 'color') input.click();
};

window.resetGroupColors = function(keys) {
  const t = state.activeTheme;
  if (!t) return;
  keys.forEach(k => { delete state.customColors[k]; });
  renderColorSections();
  updatePreviewColors();
  updateConfigTabs();
};

window.toggleSection = function(header) {
  header.closest('.settings-section').classList.toggle('collapsed');
};

window.onSettingChange = function(key, value) {
  state.settings[key] = value;
  updateConfigTabs();
};

window.setCursorStyle = function(style) {
  state.settings.cursorStyle = style;
  $$('.cursor-opt').forEach(el => el.classList.toggle('selected', el.textContent === style));
  updateConfigTabs();
};

window.setPromptStyle = function(style) {
  state.promptStyle = style;
  $$('.radio-item').forEach(el => {
    el.classList.toggle('selected', el.getAttribute('onclick')?.includes(`'${style}'`));
  });
  renderPreviewContent();
  updateConfigTabs();
};

window.onFontChange = function(font) {
  state.font = font;
  updateConfigTabs();
};

window.onFontSizeChange = function(size) {
  state.fontSize = size;
  updateConfigTabs();
};

window.togglePlugin = function(id, itemEl) {
  const idx = state.enabledPlugins.indexOf(id);
  if (idx > -1) {
    state.enabledPlugins.splice(idx, 1);
    itemEl.classList.remove('checked');
  } else {
    state.enabledPlugins.push(id);
    itemEl.classList.add('checked');
  }
  const box = itemEl.querySelector('.checkbox-box');
  box.textContent = '';
  if (state.enabledPlugins.includes(id)) box.innerHTML = '';
  updateConfigTabs();
};

// ── Config Tabs ───────────────────────────────────────────────────────────────
function updateConfigTabs() {
  const t = state.activeTheme;
  if (!t) return;
  const cc = state.customColors;
  const s = state.settings;
  const ps = getPromptStyle();

  const configs = {
    install:  generateInstallScript(t, cc, s, ps, state.enabledPlugins, state.font, state.fontSize),
    ghostty:  generateGhosttyConfig(t, cc, s, state.font, state.fontSize),
    fish:     generateFishConfig(state.enabledPlugins),
    starship: generateStarshipConfig(t, cc, ps),
  };

  Object.entries(configs).forEach(([tab, content]) => {
    const ta = $(`#config-${tab}`);
    if (ta) ta.value = content;
  });
}

window.switchConfigTab = function(tab) {
  state.activeConfigTab = tab;
  $$('.config-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.config-tab-content').forEach(c => c.classList.toggle('active', c.id === `tab-${tab}`));
};

window.copyCurrentTab = function() {
  const ta = $(`#config-${state.activeConfigTab}`);
  if (ta) copyToClipboard(ta.value);
};

window.copyInstallScript = function() {
  const ta = $('#config-install');
  if (ta) copyToClipboard(ta.value);
};

// ── Builder View ──────────────────────────────────────────────────────────────
function openBuilder(loadFrom) {
  const base = loadFrom ? THEMES.find(t => t.id === loadFrom) : BLANK_THEME;
  state.activeTheme = JSON.parse(JSON.stringify(base || BLANK_THEME));
  state.activeTheme.id = 'custom';
  state.activeTheme.ghosttyBuiltin = false;
  state.customColors = {};
  state.settings = {};
  state.promptStyle = state.activeTheme.promptStyle;
  state.isBuilderMode = true;
  showView('builder');
  renderBuilderView();
}

function renderBuilderView() {
  const t = state.activeTheme;
  const c = getMergedColors();

  // Name input
  const nameInput = $('#builder-name-input');
  if (nameInput) nameInput.value = t.name;

  // Load preset options
  const presetSel = $('#load-preset-select');
  if (presetSel) {
    presetSel.innerHTML = `<option value="">— 从主题加载颜色 —</option>` +
      THEMES.map(th => `<option value="${th.id}">${th.name}</option>`).join('');
  }

  // Preview
  const wrap = $('#builder-preview-wrap');
  if (wrap) {
    wrap.innerHTML = `
      <div id="live-preview" class="live-preview-wrap">
        <div class="preview-titlebar" style="background:color-mix(in srgb,${c.bg} 80%,black)">
          <div class="preview-dot dot-r"></div>
          <div class="preview-dot dot-y"></div>
          <div class="preview-dot dot-g"></div>
          <div class="preview-tabs">
            <div class="preview-tab active" style="background:${c.selection};color:${c.fg}">My Theme</div>
            <div class="preview-tab inactive" style="color:${c.brightBlack}">~/projects</div>
          </div>
        </div>
        <div class="preview-terminal" style="background:${c.bg}">
          ${renderMiniPrompt({ ...t, colors: c })}
        </div>
      </div>
    `;
  }

  // Full color grid
  renderBuilderColorGrid();

  // Config tabs
  updateConfigTabs();
}

function renderBuilderColorGrid() {
  const c = getMergedColors();
  const grid = $('#builder-color-grid');
  if (!grid) return;

  const allKeys = Object.keys(COLOR_LABELS);
  grid.innerHTML = allKeys.map(key => `
    <div class="builder-color-item" onclick="openBuilderColorPicker('${key}', this)">
      <div class="builder-swatch" style="background:${c[key] || '#000'}" data-key="${key}"></div>
      <div class="builder-color-info">
        <div class="builder-color-name">${COLOR_LABELS[key]}</div>
        <div class="builder-color-hex">${c[key] || '#000000'}</div>
      </div>
      <input type="color" class="color-input" value="${c[key] || '#000000'}"
        data-key="${key}" oninput="onColorChange('${key}', this.value)" style="position:absolute;opacity:0;width:0;height:0">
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
  state.promptStyle = theme.promptStyle;
  renderBuilderView();
  updatePreviewColors();
};

window.randomizeColors = function() {
  const hsl = () => {
    const h = Math.random() * 360;
    const s = 50 + Math.random() * 40;
    const l = 50 + Math.random() * 30;
    return hslToHex(h, s, l);
  };
  const bg = hslToHex(Math.random() * 360, 20 + Math.random() * 30, 8 + Math.random() * 15);
  state.customColors = {
    bg, fg: hslToHex(0, 0, 80 + Math.random() * 15),
    cursor: hsl(), selection: hslToHex(0, 0, 20 + Math.random() * 10),
    red: hsl(), green: hsl(), yellow: hsl(), blue: hsl(),
    magenta: hsl(), cyan: hsl(),
  };
  renderBuilderColorGrid();
  updatePreviewColors();
  updateConfigTabs();
};

function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

// ── Init ──────────────────────────────────────────────────────────────────────
export function init() {
  renderGallery();

  // Nav buttons
  $$('.nav-btn').forEach(btn => {
    btn.onclick = () => {
      const view = btn.dataset.view;
      if (view === 'builder') {
        openBuilder();
      } else {
        showView(view);
      }
    };
  });

  // Filter buttons
  $$('.filter-btn').forEach(btn => {
    btn.onclick = () => filterCards(btn.dataset.tag);
  });

  // Gallery back link
  window.goToGallery = () => showView('gallery');

  // Expose $ globally for inline event handlers
  window.$ = $;

  showView('gallery');
}
