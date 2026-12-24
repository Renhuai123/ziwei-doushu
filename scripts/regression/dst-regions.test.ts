/**
 * 回归：港台夏令时判定（Issue #121）必须与官方记录逐日一致。
 *
 * 方法沿用 dst-cn.test.ts 的「神谕差分」：把台湾地区与中国香港的夏令时表独立誊写一遍作为 oracle，
 * 对 1940-01-01 ~ 1999-12-31 逐日穷举比对，再做变异测试证明比对抓得住错。
 *
 * 誊写依据：
 *   台湾 —— 交通部中央氣象局《台灣的日光節約時及夏令時》及各年度行政院公報；
 *   香港 —— 香港天文台《香港自 1941 年實施夏令時間的記錄》。
 * Issue #121 原文提到的年份（台湾 1974/1975/1979，香港 1975/1979）单独断言，防止回归时被改掉。
 */
import {
  isRegionDST, isRegionDSTYear, regionDSTRanges, regionDSTYears, dstRegionForProvince,
} from '../../lib/ziwei/dst-regions';

/* ── oracle：独立誊写，不引用被测实现 ──────────────────────── */
const ORACLE_TW: number[][] = [
  [1946, 5, 15, 9, 30], [1947, 4, 15, 10, 31], [1948, 5, 1, 9, 30], [1949, 5, 1, 9, 30],
  [1950, 5, 1, 9, 30], [1951, 5, 1, 9, 30], [1952, 3, 1, 10, 31], [1953, 4, 1, 10, 31],
  [1954, 4, 1, 10, 31], [1955, 4, 1, 9, 30], [1956, 4, 1, 9, 30], [1957, 4, 1, 9, 30],
  [1958, 4, 1, 9, 30], [1959, 4, 1, 9, 30], [1960, 6, 1, 9, 30], [1961, 6, 1, 9, 30],
  [1974, 4, 1, 9, 30], [1975, 4, 1, 9, 30], [1979, 7, 1, 9, 30],
];
const ORACLE_HK: number[][] = [
  [1941, 6, 15, 9, 30],
  [1942, 1, 1, 12, 31], [1943, 1, 1, 12, 31], [1944, 1, 1, 12, 31], [1945, 1, 1, 11, 17],
  [1946, 4, 20, 12, 1], [1947, 4, 13, 11, 30], [1948, 5, 2, 10, 31], [1949, 4, 3, 10, 30],
  [1950, 4, 2, 10, 29], [1951, 4, 1, 10, 28], [1952, 4, 6, 11, 2], [1953, 4, 5, 11, 1],
  [1954, 3, 21, 10, 31], [1955, 3, 20, 11, 6], [1956, 3, 18, 11, 4], [1957, 3, 24, 11, 3],
  [1958, 3, 23, 11, 2], [1959, 3, 22, 11, 1], [1960, 3, 20, 11, 6], [1961, 3, 19, 11, 5],
  [1962, 3, 18, 11, 4], [1963, 3, 24, 11, 3], [1964, 3, 22, 11, 1], [1965, 4, 18, 10, 17],
  [1966, 4, 17, 10, 16], [1967, 4, 16, 10, 22], [1968, 4, 21, 10, 20], [1969, 4, 20, 10, 19],
  [1970, 4, 19, 10, 18], [1971, 4, 18, 10, 17], [1972, 4, 16, 10, 22], [1973, 4, 22, 10, 21],
  [1973, 12, 30, 12, 31], [1974, 1, 1, 10, 20], [1975, 4, 20, 10, 19], [1976, 4, 18, 10, 17],
  [1979, 5, 13, 10, 21],
];

function oracleIsDST(table: number[][], year: number, month: number, day: number): boolean {
  for (const [y, m1, d1, m2, d2] of table) {
    if (year !== y) continue;
    if (month > m1 && month < m2) return true;
    if (month === m1) { if (day >= d1) return true; }
    else if (month === m2) { if (day <= d2) return true; }
  }
  return false;
}

const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

let pass = 0; let failCount = 0;
const fail = (msg: string) => { failCount++; console.error('  ✗', msg); };
const ok = (msg: string) => { pass++; console.log('  ✓', msg); };

/* ── 1. 逐日穷举：1940–1999，两地区 ──────────────────────── */
for (const [region, table] of [['tw', ORACLE_TW], ['hk', ORACLE_HK]] as const) {
  let mismatch = 0;
  for (let y = 1940; y <= 1999; y++) {
    for (let m = 1; m <= 12; m++) {
      for (let d = 1; d <= daysInMonth(y, m); d++) {
        if (isRegionDST(region, y, m, d) !== oracleIsDST(table, y, m, d)) mismatch++;
      }
    }
  }
  if (mismatch === 0) ok(`${region}：1940–1999 逐日穷举（${60 * 365}+ 天）与 oracle 零分歧`);
  else fail(`${region}：与 oracle 有 ${mismatch} 天分歧`);
}

/* ── 2. Issue #121 原文年份单独断言 ───────────────────────── */
{
  const twCases: [number, number, number, boolean][] = [
    [1974, 4, 1, true], [1974, 9, 30, true], [1974, 10, 1, false],
    [1975, 4, 1, true], [1975, 9, 30, true], [1976, 7, 1, false],
    [1979, 7, 1, true], [1979, 9, 30, true], [1979, 6, 30, false], [1980, 7, 1, false],
  ];
  const hkCases: [number, number, number, boolean][] = [
    [1975, 4, 20, true], [1975, 4, 19, false], [1975, 10, 19, true], [1975, 10, 20, false],
    [1979, 5, 13, true], [1979, 5, 12, false], [1979, 10, 21, true], [1979, 10, 22, false],
    [1977, 7, 1, false], [1978, 7, 1, false], [1980, 7, 1, false],
  ];
  for (const [y, m, d, want] of twCases) {
    if (isRegionDST('tw', y, m, d) !== want) fail(`台湾 ${y}-${m}-${d} 应为 ${want}`);
  }
  for (const [y, m, d, want] of hkCases) {
    if (isRegionDST('hk', y, m, d) !== want) fail(`香港 ${y}-${m}-${d} 应为 ${want}`);
  }
  ok('Issue #121 原文年份与起止边界日断言通过');
}

/* ── 3. 省份路由 ──────────────────────────────────────────── */
{
  if (dstRegionForProvince('台湾省') !== 'tw') fail('台湾省应路由到 tw');
  if (dstRegionForProvince('香港特别行政区') !== 'hk') fail('香港特别行政区应路由到 hk');
  if (dstRegionForProvince('澳门特别行政区') !== null) fail('澳门不应路由（无夏令时表）');
  if (dstRegionForProvince('广东省') !== null) fail('广东不应路由');
  if (dstRegionForProvince(undefined) !== null) fail('undefined 不应路由');
  ok('省份路由：台湾→tw，香港→hk，其余→null');
}

/* ── 4. 辅助函数 ──────────────────────────────────────────── */
{
  if (!isRegionDSTYear('tw', 1979) || isRegionDSTYear('tw', 1980)) fail('isRegionDSTYear(tw) 错误');
  if (!isRegionDSTYear('hk', 1975) || isRegionDSTYear('hk', 1977)) fail('isRegionDSTYear(hk) 错误');
  const r1975 = regionDSTRanges('hk', 1975);
  if (r1975.length !== 1 || !r1975[0].start.includes('4 月 20') || !r1975[0].end.includes('10 月 19')) fail(`regionDSTRanges(hk,1975) 异常 → ${JSON.stringify(r1975)}`);
  if (regionDSTRanges('hk', 1973).length !== 2) fail('香港 1973 应有两条区间（4/22–10/21 与 12/30–12/31）');
  const twYears = regionDSTYears('tw');
  if (twYears[0] !== 1946 || twYears[twYears.length - 1] !== 1979 || twYears.length !== 19) fail(`regionDSTYears(tw) 异常 → ${twYears.length}`);
  ok('辅助函数 isRegionDSTYear / regionDSTRanges / regionDSTYears 通过');
}

/* ── 5. 变异测试：证明比对抓得住错 ────────────────────────── */
{
  // 把 oracle 的 1975 香港起始日改早 1 天，逐日比对必须出现分歧
  let mutationCaught = 0;
  const mutated = ORACLE_HK.map(r => (r[0] === 1975 && r[1] === 4 ? [r[0], r[1], r[2] - 1, r[3], r[4]] : r));
  for (let d = 1; d <= 31; d++) {
    if (isRegionDST('hk', 1975, 4, d) !== oracleIsDST(mutated, 1975, 4, d)) mutationCaught++;
  }
  if (mutationCaught === 0) fail('变异测试未抓住起始日 ±1 天的错');
  else ok(`变异测试：起始日改早 1 天被抓住（${mutationCaught} 天分歧）`);
}

console.log(`\n港台夏令时回归：${pass} 项通过，${failCount} 项失败`);
if (failCount > 0) process.exit(1);
