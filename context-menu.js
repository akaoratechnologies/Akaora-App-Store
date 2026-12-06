/* Akaora App Store: custom context menu for non-editable content. */
(() => {
  'use strict';
  const menu = document.createElement('div');
  menu.id = 'akaora-context-menu';
  menu.className = 'akaora-context-menu';
  menu.setAttribute('role', 'menu');
  menu.setAttribute('aria-label', 'Akaora App Store actions');
  menu.hidden = true;
  const status = document.createElement('div');
  status.className = 'akaora-context-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.hidden = true;
  document.body.append(menu, status);
  let previousFocus = null, statusTimer;
  const isEditable = target => target instanceof Element && !!target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]');
  const glyphs = {
    home: '<path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/>',
    reload: '<path d="M20 7v5h-5M4 17v-5h5M5.8 7a7 7 0 0 1 12-2L20 8M4 16l2.2 3a7 7 0 0 0 12-2"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${glyphs[name] || `<use href="#i-${name}"/>`}</svg>`;
  function announce(message) {
    clearTimeout(statusTimer);
    status.textContent = message;
    status.hidden = false;
    statusTimer = setTimeout(() => { status.hidden = true; }, 2500);
  }
  function close(restore = false) {
    if (menu.hidden) return;
    menu.hidden = true;
    if (restore && previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({preventScroll:true});
    previousFocus = null;
  }
  function navigate(hash) {
    if (location.hash === hash) {
      if (hash === '#apps') document.getElementById('apps')?.scrollIntoView({block:'start'});
      else window.scrollTo({top:0,behavior:'auto'});
    } else location.hash = hash;
  }
  async function copy(text) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement('textarea');
      const focused = document.activeElement;
      field.value = text;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;';
      document.body.append(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* unsupported */ }
      field.remove();
      if (focused instanceof HTMLElement && focused.isConnected) focused.focus({preventScroll:true});
      if (!copied) { announce('Could not copy the link in this browser.'); return; }
    }
    announce('Link copied');
  }
  function contextApp(target) {
    if (!(target instanceof Element)) return null;
    const candidate = target.closest('a[href^="#/app/"]') || target.closest('.app-card, .site-platform-app')?.querySelector('a[href^="#/app/"]');
    const hash = candidate?.getAttribute('href') || (location.hash.startsWith('#/app/') ? location.hash : '');
    const slug = hash.slice('#/app/'.length);
    const app = (window.AKAORA_APPS || []).find(a => a.slug === slug || a.id === slug);
    return app ? {name:app.name,hash:`#/app/${app.slug}`} : null;
  }
  function item(label, glyph, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'akaora-context-item';
    button.setAttribute('role','menuitem');
    button.tabIndex = -1;
    button.innerHTML = icon(glyph);
    const text = document.createElement('span');
    text.textContent = label;
    button.append(text);
    button.addEventListener('click', () => { close(true); action(); });
    menu.append(button);
    return button;
  }
  function separator() {
    const line = document.createElement('div');
    line.className = 'akaora-context-divider';
    line.setAttribute('role','separator');
    menu.append(line);
  }
  function open(target, x, y) {
    close(false);
    previousFocus = target instanceof HTMLElement && target.closest('a,button,[tabindex]') || document.activeElement;
    menu.replaceChildren();
    const title = document.createElement('div');
    title.className = 'akaora-context-title';
    title.setAttribute('aria-hidden','true');
    const logo = document.createElement('img');
    logo.src = 'assets/app-store-icon.png';
    logo.alt = '';
    title.append(logo, document.createTextNode('Akaora App Store'));
    menu.append(title);
    const app = contextApp(target);
    if (app) {
      item(`Open ${app.name}`, 'arrow', () => navigate(app.hash));
      item('Copy app link', 'copy', () => copy(new URL(app.hash,location.href).href));
      separator();
    }
    item('Home', 'home', () => navigate('#home'));
    item('Browse Apps', 'grid', () => navigate('#apps'));
    item('Platforms', 'monitor', () => navigate('#/platforms'));
    item('About Akaora', 'info', () => navigate('#/about'));
    separator();
    item('Copy page link', 'link', () => copy(location.href));
    item('Reload page', 'reload', () => location.reload());
    menu.style.left = '0px'; menu.style.top = '0px'; menu.hidden = false;
    const bounds = menu.getBoundingClientRect();
    const gap = 8;
    const left = Math.max(gap, Math.min(x, window.innerWidth - bounds.width - gap));
    const top = Math.max(gap, Math.min(y, window.innerHeight - bounds.height - gap));
    menu.style.left = `${left}px`; menu.style.top = `${top}px`;
    menu.querySelector('[role="menuitem"]')?.focus({preventScroll:true});
  }
  document.addEventListener('contextmenu', event => {
    if (isEditable(event.target)) { close(false); return; }
    event.preventDefault();
    const keyboard = event.clientX === 0 && event.clientY === 0 && document.activeElement instanceof HTMLElement;
    if (keyboard) {
      const target = document.activeElement;
      const rect = target.getBoundingClientRect();
      open(target, rect.left, rect.bottom);
    } else open(event.target, event.clientX, event.clientY);
  });
  document.addEventListener('keydown', event => {
    if ((event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) && !isEditable(event.target)) {
      event.preventDefault();
      const rect = event.target instanceof Element ? event.target.getBoundingClientRect() : {left:8,bottom:8};
      open(event.target, rect.left, rect.bottom);
      return;
    }
    if (menu.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); close(true); return; }
    if (event.key === 'Tab') { close(true); return; }
    if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const items = [...menu.querySelectorAll('[role="menuitem"]')];
    const index = items.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length-1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  });
  document.addEventListener('pointerdown', event => { if (!menu.contains(event.target)) close(false); });
  document.addEventListener('focusin', event => { if (!menu.hidden && !menu.contains(event.target)) close(false); });
  document.addEventListener('scroll', event => { if (!menu.contains(event.target)) close(false); }, true);
  window.addEventListener('resize', () => close(false));
  window.addEventListener('blur', () => close(false));
  window.addEventListener('hashchange', () => close(false));
})();
