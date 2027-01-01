// 对数：拿开源排盘库 iztro 随机抽盘，比命宫、五行局、十四颗主星的位置；再比公历换农历。
import { createRequire } from 'node:module';
import { build, chart, toLunar, STARS, ZHI, JU } from './data.js';

const { astro } = createRequire(import.meta.url)('iztro');
const N = +(process.argv[2] || 2000);
let seed = 20270101, bad = 0, leap = 0;
const rnd = (n) => (seed = (seed * 1664525 + 1013904223) >>> 0) % n;
const t0 = performance.now(), { count } = build();
console.log(`518,400 张盘算了 ${((performance.now() - t0) / 1000).toFixed(2)} 秒`, count);

for (let i = 0; i < N; i++) {
  const date = new Date(Date.UTC(1950, 1, 17 + rnd(21910))).toISOString().slice(0, 10), slot = rnd(13), sex = rnd(2) ? '男' : '女';
  const me = toLunar(date, slot), ours = chart(me.year, me.month, me.day, me.hour);
  // 夜里 11 点以后：我们按第二天的子时排，所以也拿第二天的子时去比
  const next = new Date(Date.parse(date) + 864e5).toISOString().slice(0, 10);
  const theirs = astro.bySolar(slot === 12 ? next : date, slot % 12, sex, true, 'zh-CN');
  const where = {};
  for (const p of theirs.palaces) for (const s of p.majorStars) where[s.name] = p.earthlyBranch;
  const wrong = STARS.filter((s, k) => where[s] !== ZHI[ours.pos[k]]);
  if (me.leap) leap++;
  if (wrong.length || theirs.earthlyBranchOfSoulPalace !== ZHI[ours.ming] || theirs.fiveElementsClass !== JU[ours.ju]) {
    if (bad++ < 5) console.log('不一样', date, slot, sex, me, theirs.lunarDate, theirs.fiveElementsClass, JU[ours.ju], wrong.join(' '));
  }
}
let days = 0, off = 0;
const { solar2lunar } = createRequire(import.meta.url)('lunar-lite');
for (let t = Date.UTC(1950, 1, 17); t <= Date.UTC(2010, 1, 13); t += 864e5) {
  const date = new Date(t).toISOString().slice(0, 10), a = toLunar(date, 6), b = solar2lunar(date);
  const month = b.isLeap && b.lunarDay > 15 ? b.lunarMonth + 1 : b.lunarMonth;
  days++;
  if (a.year !== b.lunarYear || a.month !== month || a.day !== b.lunarDay || a.leap !== b.isLeap) off++;
}
console.log(`公历换农历 ${days} 天：${off} 天不一样`);
console.log(`随机 ${N} 张和 iztro 比：${bad} 张不一样（其中闰月 ${leap} 张）`);
process.exit(bad || off ? 1 : 0);
