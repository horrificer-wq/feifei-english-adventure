// 从 js/data.js 导出「原始生成图 id -> 本地透明 PNG 路径」清单到 scripts/manifest.json
// 用法：node scripts/export_manifest.cjs
const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..');
global.window = {};
require(path.join(ROOT, 'js', 'expansion.js'));
require(path.join(ROOT, 'js', 'data.js'));
const DATA = global.window.GAME_DATA;

// 兼容两种 data.js：本地 assets 路径（新版）或远程 static%2F 路径（旧版）
const idFromUrl = (u) => {
  if (u.indexOf('static%2F') >= 0) return decodeURIComponent(u.split('static%2F')[1]).replace('_ve_miaoda', '');
  return path.basename(u, '.png'); // 新版本地路径无远程 id 时，用文件名做占位
};

const out = [];
out.push({ id: idFromUrl(DATA.MASCOTS.wave), rel: 'assets/mascots/wave.png' });
out.push({ id: idFromUrl(DATA.MASCOTS.cheer), rel: 'assets/mascots/cheer.png' });
Object.keys(DATA.WORDS).forEach((world) => {
  DATA.WORDS[world].forEach((w) => {
    out.push({
      id: idFromUrl(w.img),
      rel: w.img.startsWith('assets/') ? w.img : 'assets/words/' + world + '/' + w.en.replace(/ /g, '-') + '.png'
    });
  });
});
fs.writeFileSync(path.join(__dirname, 'manifest.json'), JSON.stringify(out));
console.log('manifest entries:', out.length);
