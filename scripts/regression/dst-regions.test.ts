/**
 * 回归：香港、澳门、台湾地区的钟表拨快记录（Issue #121）必须与独立来源逐日一致。
 *
 * 对照用 Node 自带的 IANA 时区库（Asia/Taipei、Asia/Hong_Kong、Asia/Macau），不再手抄一份同样的表：
 * 手抄的对照和被测表同源，只能查出改错字，查不出史实错误。
 * 1937-01-01 ~ 1980-12-31 逐日比，允许的差异逐天列在 KNOWN 里，多一天少一天都算不过。
 *
 * Issue #121 原文提到的年份（台湾 1974/1975/1979，香港 1975/1979）单独断言，防止回归时被改掉。
 * 最后把表单真渲染出来，核对什么时候出提示、什么时候不出。
 */
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import BirthForm, { type BirthFormState } from '../../components/BirthForm';
import { PROVINCES } from '../../lib/ziwei/cities';
import {
  isRegionDST, isRegionDSTYear, regionDSTRanges, regionDSTYears, dstRegionForProvince, type DstRegion,
} from '../../lib/ziwei/dst-regions';

// 与 birth-year-range.test.tsx 一致，兼容 tsx 独立运行时的 classic JSX transform。
Object.assign(globalThis, { React });

let pass = 0; let failCount = 0;
const fail = (msg: string) => { failCount++; console.error('  ✗', msg); };
const ok = (msg: string) => { pass++; console.log('  ✓', msg); };

/* ── 1. 与 IANA 时区库逐日比：1937–1980，三地 ─────────────── */
const DAY = 86400e3;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** 时区库里钟表快 1 小时（UTC+9）的日子：这一天的开头或结尾有一头是快的就算，凌晨拨回的那天也算 */
function zoneDays(timeZone: string): Set<string> {
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' });
  const ahead = (t: number) => fmt.formatToParts(t).some(p => p.type === 'timeZoneName' && p.value === 'GMT+09:00');
  const days = new Set<string>();
  for (let t = Date.UTC(1937, 0, 1); t < Date.UTC(1981, 0, 1); t += DAY) {
    if (ahead(t + 5 * 60e3 - 9 * 3600e3) || ahead(t + 1435 * 60e3 - 9 * 3600e3)) days.add(iso(t));
  }
  return days;
}

type Judge = (y: number, m: number, d: number) => boolean;
/** 逐日比，返回差异：「+日期」表里有、时区库没有；「-日期」时区库有、表里没有 */
function diff(judge: Judge, zone: Set<string>): string[] {
  const out: string[] = [];
  for (let t = Date.UTC(1937, 0, 1); t < Date.UTC(1981, 0, 1); t += DAY) {
    const day = new Date(t);
    const got = judge(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate());
    if (got !== zone.has(iso(t))) out.push((got ? '+' : '-') + iso(t));
  }
  return out;
}

const span = (from: string, to: string) => {
  const out: string[] = [];
  for (let t = Date.parse(from); t <= Date.parse(to); t += DAY) out.push(iso(t));
  return out;
};

const ZONE: Record<DstRegion, string> = { tw: 'Asia/Taipei', hk: 'Asia/Hong_Kong', mo: 'Asia/Macau' };
/** 允许的差异，理由见 dst-regions.ts 文件头。台湾、香港的天数也钉住；澳门只是战时整段未收录 */
const KNOWN: Record<DstRegion, (d: string) => boolean> = {
  tw: d => d === '-1945-09-21',
  hk: d => d === '+1946-04-20' || d === '-1945-11-18' || d === '-1941-10-01' || span('1941-12-25', '1941-12-31').includes(d.slice(1)),
  mo: d => d[0] === '-' && d.slice(1) >= '1941-12-21' && d.slice(1) <= '1945-09-30',
};
const KNOWN_COUNT: Record<DstRegion, number | null> = { tw: 1, hk: 10, mo: null };

const zones = Object.fromEntries((['tw', 'hk', 'mo'] as const).map(r => [r, zoneDays(ZONE[r])])) as Record<DstRegion, Set<string>>;
for (const region of ['tw', 'hk', 'mo'] as const) {
  if (!zones[region].has('1955-07-01')) { fail(`${ZONE[region]}：这份 Node 的时区库没有当年记录，没法核对`); continue; }
  const all = diff((y, m, d) => isRegionDST(region, y, m, d), zones[region]);
  const extra = all.filter(d => !KNOWN[region](d));
  const known = all.length - extra.length;
  if (extra.length) fail(`${region}：与时区库有 ${extra.length} 天不符，前 5 天 ${extra.slice(0, 5).join('、')}`);
  else if (KNOWN_COUNT[region] !== null && known !== KNOWN_COUNT[region]) fail(`${region}：列明的差异应为 ${KNOWN_COUNT[region]} 天，实得 ${known} 天`);
  else ok(`${region}：1937–1980 逐日与 IANA 时区库一致（列明的差异 ${known} 天）`);
}

/* ── 2. Issue #121 原文年份单独断言 ───────────────────────── */
{
  const cases: [DstRegion, number, number, number, boolean][] = [
    ['tw', 1974, 4, 1, true], ['tw', 1974, 9, 30, true], ['tw', 1974, 10, 1, false],
    ['tw', 1975, 4, 1, true], ['tw', 1975, 9, 30, true], ['tw', 1976, 7, 1, false],
    ['tw', 1979, 7, 1, true], ['tw', 1979, 9, 30, true], ['tw', 1979, 6, 30, false], ['tw', 1980, 7, 1, false],
    ['hk', 1975, 4, 20, true], ['hk', 1975, 4, 19, false], ['hk', 1975, 10, 19, true], ['hk', 1975, 10, 20, false],
    ['hk', 1979, 5, 13, true], ['hk', 1979, 5, 12, false], ['hk', 1979, 10, 21, true], ['hk', 1979, 10, 22, false],
    ['hk', 1977, 7, 1, false], ['hk', 1978, 7, 1, false], ['hk', 1980, 7, 1, false],
    // 天文台与时区库差一天的那处，从天文台
    ['hk', 1946, 4, 20, true], ['hk', 1946, 4, 19, false],
    // 日占时期改用东九区时间
    ['tw', 1937, 9, 30, false], ['tw', 1937, 10, 1, true], ['tw', 1945, 9, 20, true], ['tw', 1945, 9, 21, false],
    ['hk', 1942, 1, 1, true], ['hk', 1945, 11, 17, true], ['hk', 1945, 11, 18, false],
  ];
  const wrong = cases.filter(([r, y, m, d, want]) => isRegionDST(r, y, m, d) !== want);
  for (const [r, y, m, d, want] of wrong) fail(`${r} ${y}-${m}-${d} 应为 ${want}`);
  if (!wrong.length) ok('Issue #121 原文年份与起止边界日断言通过');
}

/* ── 3. 省份路由 ──────────────────────────────────────────── */
{
  const routed = PROVINCES.map(p => [p.name, dstRegionForProvince(p.name)] as const).filter(([, r]) => r);
  const want = { 香港特别行政区: 'hk', 澳门特别行政区: 'mo', 台湾省: 'tw' };
  if (JSON.stringify(Object.fromEntries(routed)) !== JSON.stringify(want)) fail(`省份路由异常 → ${JSON.stringify(routed)}`);
  else if (dstRegionForProvince(undefined) !== null || dstRegionForProvince('') !== null) fail('空省份不应路由');
  else ok('省份路由：城市表里只有台湾、香港、澳门三个走本表，其余→null');
}

/* ── 4. 辅助函数 ──────────────────────────────────────────── */
{
  const before = failCount;
  if (!isRegionDSTYear('tw', 1979) || isRegionDSTYear('tw', 1980)) fail('isRegionDSTYear(tw) 错误');
  if (!isRegionDSTYear('hk', 1975) || isRegionDSTYear('hk', 1977)) fail('isRegionDSTYear(hk) 错误');
  const r1975 = regionDSTRanges('hk', 1975);
  if (r1975.length !== 1 || !r1975[0].start.includes('4 月 20') || !r1975[0].end.includes('10 月 19')) fail(`regionDSTRanges(hk,1975) 异常 → ${JSON.stringify(r1975)}`);
  if (regionDSTRanges('hk', 1973).length !== 2) fail('香港 1973 应有两条区间（4/22–10/21 与 12/30–12/31）');
  // 台湾：1937–1945 共 9 年，加 1946 年以后的 19 年
  const twYears = regionDSTYears('tw');
  if (twYears[0] !== 1937 || twYears[twYears.length - 1] !== 1979 || twYears.length !== 28) fail(`regionDSTYears(tw) 异常 → ${twYears.length}`);
  if (failCount === before) ok('辅助函数 isRegionDSTYear / regionDSTRanges / regionDSTYears 通过');
}

/* ── 5. 变异测试：证明与时区库的比对抓得住错 ───────────────── */
{
  const early: Judge = (y, m, d) => (y === 1975 && m === 4 && d === 19) || isRegionDST('hk', y, m, d);
  const caught = diff(early, zones.hk).filter(d => !KNOWN.hk(d));
  if (caught.length !== 1 || caught[0] !== '+1975-04-19') fail(`变异测试：香港 1975 起始日改早 1 天，应正好抓到这一天 → ${caught.join('、')}`);
  else ok('变异测试：起始日改早 1 天被时区库抓住');
}

/* ── 6. 表单：真渲染，核对提示 ───────────────────────────── */
{
  const hint = (over: Partial<BirthFormState>) => {
    const html = renderToStaticMarkup(React.createElement(BirthForm, {
      initialData: { year: '1988', month: '7', day: '1', clockHour: '8', clockMinute: '0', ...over }, onSubmit: () => {},
    }));
    return html.match(/出生当天，(.*?)的钟表比标准时间快 1 小时/)?.[1] ?? null;
  };
  const cases: [string, Partial<BirthFormState>, string | null][] = [
    ['1988 北京', { province: '北京市' }, '中国大陆'],
    ['1955 北京', { year: '1955', province: '北京市' }, null],
    ['1988-04-12 北京', { month: '4', day: '12', province: '北京市' }, null],
    ['1965 香港', { year: '1965', province: '香港特别行政区' }, '中国香港'],
    ['1988 香港', { province: '香港特别行政区' }, null],
    ['1965 澳门', { year: '1965', province: '澳门特别行政区' }, '中国澳门'],
    ['1955 台湾', { year: '1955', province: '台湾省' }, '台湾地区'],
    ['1940 台湾', { year: '1940', province: '台湾省' }, '台湾地区'],
    ['1988 北京，时辰不详', { province: '北京市', unknownTime: true }, null],
    ['1988，没选出生地', {}, null],
  ];
  const wrong = cases.filter(([, over, want]) => hint(over) !== want);
  for (const [name, over, want] of wrong) fail(`表单 ${name}：应为 ${want ?? '不提示'}，实得 ${hint(over) ?? '不提示'}`);
  if (!wrong.length) ok(`表单提示：${cases.length} 种情形都对（时辰不详、没选出生地不提示）`);
}

console.log(`\n港澳台钟表回归：${pass} 项通过，${failCount} 项失败`);
if (failCount > 0) process.exit(1);
