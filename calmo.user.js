// ==UserScript==
// @name         Calmo
// @description  Blocks Reels and Shorts, but lets you open a reel sent by DM
// @version      1.0.0
// @match        https://*.instagram.com/*
// @match        https://*.youtube.com/*
// @run-at       document-start
// @inject-into  content
// @noframes
// @grant        none
// @license      MIT
// ==/UserScript==
(() => {
  'use strict';

  // /reel/CODE, /reels/CODE, /user/reel/CODE, /user/reels/
  const REEL = /^\/(?:[^/]+\/)?reels?(?:\/([\w-]+))?\/?/;
  const isReel = p => !p.startsWith('/direct') && REEL.test(p);
  const isDM = p => /^\/direct(\/|$)/.test(p);

  // state = { prev: last path, allowed: code of the reel opened from a DM }
  function step(site, path, state) {
    if (site === 'youtube') {
      return /^\/shorts(\/|$)/.test(path)
        ? { redirect: '/', state } : { state };
    }
    if (!isReel(path)) return { state: { prev: path, allowed: null } };
    const code = /^\/reels\/(audio|videos)\b/.test(path) ? null : (path.match(REEL)[1] || null);
    if (code && (code === state.allowed || isDM(state.prev))) {
      return { state: { prev: path, allowed: code } };
    }
    // Swiping on from a DM reel goes back to the inbox; anything else goes home.
    return { redirect: state.allowed ? '/direct/inbox/' : '/', state: { prev: '', allowed: null } };
  }

  if (typeof module !== 'undefined') { module.exports = { step }; return; }

  const site = /(^|\.)instagram\.com$/.test(location.hostname) ? 'instagram'
    : /(^|\.)youtube\.com$/.test(location.hostname) ? 'youtube' : null;
  if (!site) return;

  const css = {
    youtube: `
      ytm-reel-shelf-renderer, ytd-reel-shelf-renderer,
      ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2,
      ytm-pivot-bar-item-renderer:has(.pivot-shorts),
      ytd-guide-entry-renderer:has(a[href^="/shorts"]),
      ytd-rich-section-renderer:has([is-shorts]),
      ytm-rich-section-renderer:has(a[href^="/shorts/"]),
      ytm-item-section-renderer ytm-video-with-context-renderer:has(a[href^="/shorts/"]),
      ytd-video-renderer:has(a[href^="/shorts/"]),
      grid-shelf-view-model:has(a[href^="/shorts/"]),
      a[href^="/shorts/"] { display: none !important; }`,
    instagram: `
      a[href="/reels/"],
      html[data-calmo="feed"] article:has(a[href*="/reel/"]),
      html[data-calmo="feed"] a[href*="/reel/"],
      html[data-calmo="feed"] a[href$="/reels/"] { display: none !important; }`,
  }[site] + `html[data-calmo="block"] body { visibility: hidden !important; }`;

  function addStyle() {
    if (document.getElementById('calmo-css') || !document.documentElement) return;
    const s = document.createElement('style');
    s.id = 'calmo-css';
    s.textContent = css;
    document.documentElement.appendChild(s);
  }

  const KEY = 'calmo-state';
  let state = { prev: '', allowed: null };
  try { state = JSON.parse(sessionStorage.getItem(KEY)) || state; } catch {}
  let last = null, leaving = false;

  function check() {
    addStyle();
    if (leaving) {
      document.querySelectorAll('video').forEach(v => v.pause());
      return;
    }
    if (location.pathname === last) return;
    last = location.pathname;
    const r = step(site, last, state);
    state = r.state;
    try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch {}
    const mode = r.redirect ? 'block' : (isDM(last) || isReel(last)) ? 'dm' : 'feed';
    if (document.documentElement) document.documentElement.dataset.calmo = mode;
    if (r.redirect) {
      leaving = true;
      document.querySelectorAll('video').forEach(v => v.pause());
      location.replace(r.redirect);
    }
  }

  // Stop feed links before the site handles them. Without this, going from the
  // inbox to the Reels tab could be mistaken for opening a reel from a DM.
  addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const p = new URL(a.href, location.href).pathname;
    const bad = site === 'youtube' ? /^\/shorts(\/|$)/.test(p)
      : /^\/(?:[^/]+\/)?reels\/?$/.test(p);
    if (bad) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  addEventListener('popstate', check);
  addEventListener('pageshow', () => { leaving = false; last = null; check(); });
  setInterval(check, 100);
  check();
})();
