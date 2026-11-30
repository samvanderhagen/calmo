const assert = require('assert'); const { step } = require('./calmo.user.js');
function walk(site, ...paths) { let s = { prev: '', allowed: null }, r;
  for (const p of paths) { r = step(site, p, s); s = r.state; } return r.redirect || 'ok'; }
const t = (want, ...a) => { assert.strictEqual(walk(...a), want, a.join(' > ')); n++; }; let n = 0;
const I = 'instagram', Y = 'youtube', D = '/direct/t/123/';
t('ok', I, '/'); t('ok', I, '/p/ABC/'); t('ok', I, '/stories/ana/1/'); t('ok', I, D);
t('/', I, '/reels/'); t('/', I, '/reel/ABC/'); t('/', I, '/', '/reels/ABC/');
t('/', I, '/ana/reels/'); t('/', I, '/ana/reel/ABC/'); t('/', I, D, '/reels/');
t('/', I, D, '/reels/audio/1/');
t('ok', I, D, '/reel/ABC/'); t('ok', I, D, '/reels/ABC/'); t('ok', I, D, '/ana/reel/ABC/');
t('ok', I, D, '/reel/ABC/', '/reels/ABC/');
t('/direct/inbox/', I, D, '/reels/ABC/', '/reels/XYZ/');
t('/', I, D, '/reels/ABC/', '/reels/XYZ/', '/reels/XYZ/');
t('ok', I, D, '/reel/ABC/', D, '/reel/XYZ/');
t('/', I, D, '/reel/ABC/', '/', '/reel/ABC/');
t('ok', Y, '/'); t('ok', Y, '/watch'); t('/', Y, '/shorts/abc'); t('/', Y, '/shorts');
console.log(n + ' rules passed');
