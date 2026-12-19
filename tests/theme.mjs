// Run with Node and chrome-headless-shell on PATH, or set CHROME to its path.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const base = new URL("../quadeca-vanisher-night.json", import.meta.url);
const theme = JSON.parse(readFileSync(base, "utf8"));
const image = new URL(base.href.replace(/\.json$/, ".webp"));
const fixture = reduced => `<!doctype html>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src file: data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<style>:root { --theme-background-image: url("${image}"); }${theme.css}</style>
<img src="${image}" hidden>
<div data-slot="sidebar-wrapper">
  <aside data-slot="sidebar-inner"></aside>
  <div data-chat-header><button data-pressed><svg></svg></button></div>
  <div data-workspace-area="conversation">
    <div style="background-color: white"><div class="messages-timeline-scroll"></div></div>
  </div>
  <form data-chat-composer-form>
    <button type="submit" disabled></button>
    <button type="button" data-popup-open><span></span></button>
    <button type="button" data-popup-open disabled style="background-color: transparent"></button>
    <button type="button" data-chat-provider-model-picker data-popup-open>
      <span data-chat-provider-model-picker-icon><span class="absolute" aria-hidden="true">AB</span></span>
    </button>
  </form>
  <div data-thread-details-card></div>
  <div data-slot="composer-host"></div>
  <div data-model-picker-content><div data-slot="combobox-item" data-highlighted></div></div>
  <div data-slot="combobox-list" aria-multiselectable="true"><div data-slot="combobox-item" data-highlighted></div></div>
  <div data-panel-layout-controls><button data-pressed><svg></svg></button></div>
  <div data-message-role="assistant"><div class="tabular-nums"><button data-pressed><svg></svg></button></div></div>
  <div data-slot="command-item" data-active>
    <span class="text-foreground" style="color: white"></span>
    <span class="text-muted-foreground" style="color: white"></span>
    <span data-slot="command-shortcut"></span>
  </div>
  <button data-composer-context-control data-popup-open><svg class="lucide-shield-off"></svg></button>
  <button data-composer-permissions-trigger aria-expanded="true"><span data-composer-label></span></button>
  <div data-slot="popover-popup"><div data-model-picker-content><div role="radiogroup">
    <button role="radio" data-checked aria-checked="true"></button>
  </div></div></div>
</div>
<script>
  window.onload = () => {
    const reduced = ${reduced};
    const errors = [];
    function check(selector, expected, pseudo = null) {
      const style = getComputedStyle(document.querySelector(selector), pseudo);
      for (const [key, value] of Object.entries(expected)) {
        const actual = style.getPropertyValue(key);
        if (actual !== value) errors.push([selector, key, actual, value]);
      }
    }
    function checkEffect(selector, property, pseudo = null) {
      const style = getComputedStyle(document.querySelector(selector), pseudo);
      const value = style.getPropertyValue(property);
      if (!value || value === 'none') errors.push(selector + ' missing ' + property);
    }
    const accent = 'rgb(232, 171, 113)';
    const ink = 'rgb(21, 27, 40)';
    const black = 'rgb(0, 0, 0)';
    const glass = { 'background-color': 'rgba(14, 23, 42, 0.64)', 'backdrop-filter': 'blur(16px) saturate(1.2)' };
    const img = document.images[0];
    if (img.naturalWidth !== 2160 || img.naturalHeight !== 1440) errors.push('Scene failed to load at 2160x1440');
    check('[data-slot=sidebar-wrapper]', {
      'background-image': 'url("' + img.src + '")',
      'background-size': '100% 200%',
      'background-position-y': reduced ? '100%' : '0%'
    }, '::before');
    check('body', { 'background-color': 'rgb(12, 20, 41)' });
    checkEffect('[data-slot=sidebar-wrapper]', 'mask-image', '::before');
    checkEffect('[data-chat-header]', 'mask-image', '::after');
    checkEffect('[data-slot=sidebar-inner]', 'backdrop-filter');
    checkEffect('[data-slot=popover-popup]', 'backdrop-filter');
    checkEffect('[data-slot=popover-popup]', 'background-image');
    check('[data-chat-header]', { height: '34px' }, '::after');
    check('[data-workspace-area] > div', { 'background-color': 'rgba(0, 0, 0, 0)' });
    check('.messages-timeline-scroll', { '--workspace-titlebar-scroll-fade-height': '34px' });
    check('[data-slot=composer-host]', glass, '::before');
    check('[data-thread-details-card]', glass);
    check('button[type=submit]', { opacity: '0.58', 'background-color': accent });
    check('[data-popup-open]', { 'background-color': accent });
    check('[data-popup-open]:disabled', { 'background-color': 'rgba(0, 0, 0, 0)' });
    check('[data-pressed]', { 'background-color': accent });
    check('[data-chat-header] svg', { color: ink });
    check('[data-popup-open] span', { color: ink });
    check('[data-slot=command-shortcut]', { color: ink });
    check('.text-foreground', { color: ink });
    check('.text-muted-foreground', { color: 'rgb(54, 48, 58)' });
    check('[data-composer-context-control]', { 'background-color': accent });
    check('[data-chat-provider-model-picker-icon] span', { color: 'rgb(255, 255, 255)', 'background-color': 'rgb(26, 40, 66)' });
    check('[data-panel-layout-controls] svg', { stroke: black });
    check('.tabular-nums svg', { stroke: black });
    check('[data-composer-label]', { color: black });
    for (const list of ['[data-model-picker-content]', '[data-slot=combobox-list]']) {
      check(list + ' [data-highlighted]', { 'background-color': 'rgb(43, 54, 75)' });
    }
    document.querySelector('[role=radio]').focus();
    check('[role=radio]', { 'outline-style': 'solid' });
    document.documentElement.textContent = JSON.stringify(errors);
  };
</script>`;

const dir = mkdtempSync(join(tmpdir(), "lighthouse-"));
try {
  const file = join(dir, "theme.html");
  for (const reduced of [false, true]) {
    writeFileSync(file, fixture(reduced));
    const html = execFileSync(process.env.CHROME || "chrome-headless-shell", [
      "--headless", "--dump-dom", "--disable-gpu", "--user-data-dir=" + dir,
      ...(reduced ? ["--force-prefers-reduced-motion"] : []), pathToFileURL(file).href
    ], { encoding: "utf8", timeout: 15000, stdio: ["ignore", "pipe", "pipe"] });
    const output = html.match(/<html>(\[.*\])<\/html>/);
    assert.ok(output, "Theme fixture failed to render");
    assert.deepEqual(JSON.parse(output[1]), [], "Unexpected theme styles (selector, property, actual, expected)");
    console.log(reduced ? "Reduced motion passed" : "Full motion passed");
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
