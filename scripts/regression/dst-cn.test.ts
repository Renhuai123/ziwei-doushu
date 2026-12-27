/**
 * 回归：中国大陆夏令时判定必须与国务院公开文件逐日一致。
 *
 * 方法是「神谕差分」：把夏令时表与判定函数**独立誊写一遍**作为 oracle，对 1930-01-01 ~ 1995-12-31 逐日穷举比对；
 * 再拿 IANA 时区库（Node 自带）的 Asia/Shanghai 核一遍 1950–1995 年，两份来源都要对得上。
 *
 * 原来誊的是一张 36 行的表（1935–1961、1974、1975、1979 也算），那些年份没有大陆实行过的依据，
 * 1955 年北京出生的人会被误劝减 1 小时。现在只认文件，六年：
 *   中办发〔1986〕12 号（1986 年起在全国范围内实行，https://www.zj.gov.cn/attach/zfgb/198608.pdf）、
 *   国务院办公厅 1987-09-09《关于夏时制的公告》（1988 年起从「4 月中旬的第一个星期日」开始，即 1988 年 4 月 17 日，
 *   http://www.gov.cn/gongbao/shuju/1987/gwyb198721.pdf）、
 *   国办发〔1992〕8 号（1992 年起暂停，http://www.gov.cn/gongbao/shuju/1992/gwyb199205.pdf）。
 *
 * 为什么值得这么较真：夏令时差 1 小时，而时辰是 2 小时一档 ——
 * 出生时刻落在时辰边界的人，命宫/身宫/大限会整个换掉。
 */
import { isChinaDST, isChinaDSTYear, chinaDSTRange, chinaDSTYears } from '../../lib/ziwei/dst-cn';

/* ── oracle：按上面三份文件独立整理，不引用被测实现 ────────────────── */
const ORACLE_XLS_CN: number[][] = [
  [1986, 5, 4, 9, 14], [1987, 4, 12, 9, 13], [1988, 4, 17, 9, 11],
  [1989, 4, 16, 9, 17], [1990, 4, 15, 9, 16], [1991, 4, 14, 9, 15],
];

/** 判定原式，含那个关键的 else if —— 誊写时不许「顺手优化」。 */
function oracleIsDST(year: number, month: number, day: number): boolean {
  let i = 0;
  while (i < ORACLE_XLS_CN.length) {
    if (year === ORACLE_XLS_CN[i][0]) {
      if (month > ORACLE_XLS_CN[i][1] && month < ORACLE_XLS_CN[i][3]) return true;
      if (month === ORACLE_XLS_CN[i][1]) {
        if (day >= ORACLE_XLS_CN[i][2]) return true;
      } else if (month === ORACLE_XLS_CN[i][3]) {
        if (day <= ORACLE_XLS_CN[i][4]) return true;
      }
    }
    i++;
  }
  return false;
}

let bad = 0;
const fail = (m: string) => { bad++; console.log(`  ❌ ${m}`); };

/* ── ① 逐日穷举差分 ───────────────────────────────────────────── */
{
  let checked = 0; let hits = 0; const mismatches: string[] = [];
  for (let y = 1930; y <= 1995; y++) {
    for (let m = 1; m <= 12; m++) {
      const dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
      for (let d = 1; d <= dim; d++) {
        checked++;
        const got = isChinaDST(y, m, d);
        const want = oracleIsDST(y, m, d);
        if (got !== want) mismatches.push(`${y}-${m}-${d} 实得 ${got} 应为 ${want}`);
        if (want) hits++;
      }
    }
  }
  if (mismatches.length) {
    fail(`逐日差分：${mismatches.length} 天与文件不符，前 5 条 → ${mismatches.slice(0, 5).join('; ')}`);
  } else {
    console.log(`  ✅ 1930-1995 逐日差分全一致（比对 ${checked} 天，其中 ${hits} 天属夏令时）`);
  }
}

/* ── ② 边界日：起止两端各测「前一天 / 当天」──────────────────────── */
{
  let edgeBad = 0;
  for (const [y, m1, d1, m2, d2] of ORACLE_XLS_CN) {
    // 起始日当天必须命中
    if (!isChinaDST(y, m1, d1)) { edgeBad++; fail(`${y}-${m1}-${d1} 起始日当天应命中`); }
    // 起始日前一天必须不命中（同月内才好构造；d1>1 时才测）
    if (d1 > 1 && isChinaDST(y, m1, d1 - 1)) { edgeBad++; fail(`${y}-${m1}-${d1 - 1} 起始日前一天不应命中`); }
    // 结束日当天必须命中（整个转换日算作夏令时）
    if (!isChinaDST(y, m2, d2)) { edgeBad++; fail(`${y}-${m2}-${d2} 结束日当天应命中`); }
    // 结束日次日必须不命中
    const dim = new Date(Date.UTC(y, m2, 0)).getUTCDate();
    const [nm, nd] = d2 < dim ? [m2, d2 + 1] : [m2 + 1, 1];
    if (nm <= 12 && isChinaDST(y, nm, nd)) { edgeBad++; fail(`${y}-${nm}-${nd} 结束日次日不应命中`); }
  }
  if (!edgeBad) console.log(`  ✅ ${ORACLE_XLS_CN.length} 组区间的四个边界日全部正确`);
}

/* ── ③ 表外年份必须一律不命中（防止把无夏令时的年份误判）────────────── */
{
  const inTable = new Set(ORACLE_XLS_CN.map(r => r[0]));
  const outside = [1934, 1935, 1937, 1940, 1945, 1949, 1950, 1952, 1955, 1961, 1974, 1975, 1979, 1962, 1970, 1973, 1976, 1980, 1985, 1992, 1993, 2000, 2026];
  let outBad = 0;
  for (const y of outside) {
    if (inTable.has(y)) continue;
    for (const [m, d] of [[1, 1], [5, 15], [7, 1], [9, 1], [12, 31]]) {
      if (isChinaDST(y, m, d)) { outBad++; fail(`${y}-${m}-${d} 不在表内却命中`); }
    }
  }
  if (!outBad) console.log('  ✅ 表外年份（含用户问到的 1992）一律不命中');
}

/* ── ④ 辅助函数与表内容一致 ──────────────────────────────────── */
{
  const years = chinaDSTYears();
  if (years.length !== ORACLE_XLS_CN.length) fail(`年份数 ${years.length} ≠ 文件 ${ORACLE_XLS_CN.length}`);
  if (!years.every((y, i) => y === ORACLE_XLS_CN[i][0])) fail('年份序列与文件不一致');
  if (!isChinaDSTYear(1988) || isChinaDSTYear(1992)) fail('isChinaDSTYear 判断错误');
  const r = chinaDSTRange(1990);
  if (!r || !r.start.includes('4 月 15') || !r.end.includes('9 月 16')) fail(`chinaDSTRange(1990) 异常 → ${JSON.stringify(r)}`);
  if (chinaDSTRange(1992) !== null) fail('chinaDSTRange(1992) 应为 null');
  console.log('  ✅ 辅助函数（年份表 / 区间文案）与文件表一致');
}

/* ── ⑤ 用户原问题的直接答案，钉死在测试里 ─────────────────────── */
{
  // 用户问的是「1986 至 1992」，实际 1991 年就停了 —— 1992 不该命中
  const cases: [number, number, number, boolean, string][] = [
    [1986, 5, 3, false, '1986 夏令时前一天'],
    [1986, 5, 4, true, '1986 夏令时首日'],
    [1988, 4, 10, false, '1988-04-10 还没开始（公告写「4 月中旬的第一个星期日」，10 日还在上旬）'],
    [1988, 4, 16, false, '1988 起始日前一天'],
    [1988, 4, 17, true, '★1988 起始日：4 月中旬的第一个星期日'],
    [1937, 7, 1, false, '1937 没有全国实行的依据'],
    [1955, 7, 1, false, '★1955 大陆没有实行过'],
    [1974, 7, 1, false, '1974 大陆没有实行过'],
    [1979, 8, 1, false, '1979 大陆没有实行过'],
    [1991, 9, 15, true, '1991 末代夏令时最后一天'],
    [1991, 9, 16, false, '1991 夏令时结束次日'],
    [1992, 7, 1, false, '★1992 已无夏令时（用户问的区间上界，实际 1991 年止）'],
  ];
  for (const [y, m, d, want, name] of cases) {
    const got = isChinaDST(y, m, d);
    if (got !== want) fail(`${name} → 实得 ${got} 应为 ${want}`);
    else console.log(`  ✅ ${name}`);
  }
}

/* ── ⑥ 独立来源：IANA 时区库 Asia/Shanghai，1950–1995 逐日 ─────────────
   1949 年以前时区库记的是上海一地的零散拨钟，不是全国规定，不拿来比。 */
{
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', timeZoneName: 'longOffset' });
  const ahead = (t: number) => fmt.formatToParts(t).some(p => p.type === 'timeZoneName' && p.value === 'GMT+09:00');
  const diffs: string[] = []; let hits = 0;
  for (let t = Date.UTC(1950, 0, 1); t < Date.UTC(1996, 0, 1); t += 86400e3) {
    // 按拨快后的钟表看，这一天的 00:05 或 23:55 是不是快 1 小时
    const want = ahead(t + 5 * 60e3 - 9 * 3600e3) || ahead(t + 1435 * 60e3 - 9 * 3600e3);
    const day = new Date(t);
    if (want) hits++;
    if (isChinaDST(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate()) !== want) diffs.push(day.toISOString().slice(0, 10));
  }
  if (!hits) fail('这份 Node 的时区库里查不到大陆夏令时，没法核对');
  else if (diffs.length) fail(`与时区库有 ${diffs.length} 天不符：${diffs.slice(0, 5).join('、')}`);
  else console.log(`  ✅ 与 IANA 时区库 1950–1995 逐日一致（${hits} 天属夏令时）`);
}

if (bad) {
  console.error(`\n❌ ${bad} 项不符 —— 夏令时判定与文件不一致，会导致时辰误判、命宫身宫大限全错。`);
  process.exit(1);
}
console.log('\n✅ 全部通过：与文件逐日一致，边界与表外年份均正确。');
