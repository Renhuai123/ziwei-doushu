/**
 * 回归：闰月归属 policy 的运行时校验与四口径互异性。
 *
 * `generateChart` / `resolveEffectiveLunarDate` 可从运行时 JavaScript 与 JSON API 直接调用，
 * `LunarMonthPolicy` 的字面量联合类型形同虚设。拼错的 policy 原本会落进 if/else 链尾部、
 * 静默按「归本月」排盘，且错误值随 `chart.birthInfo.leapMonthPolicy` 序列化传播——
 * 与 gender 校验（#38）同族：类型在运行时不设防。
 *
 * 口径神谕表（独立誊写自 README/注释里的四口径定义，不引用被测实现的分支）：
 * 对闰月内的某日（rawLunarDay 记 d）：
 *   origin-month → 真闰本月（isLeapMonth=true，月份不变）
 *   prev-month   → 归本月（isLeapMonth=false，月份不变）
 *   split        → d ≤ 15 归本月，d > 15 归下月（isLeapMonth=false）
 *   next-month   → 归下月（月份 +1，isLeapMonth=false）
 *
 * 为什么值得这么较真：闰月归属差一个月，命宫/身宫/四化整盘皆错，而拼错 policy
 * 原本没有任何报错。
 */
import { generateChart, resolveEffectiveLunarDate } from '../../lib/ziwei/algorithm';

const POLICIES = ['split', 'next-month', 'prev-month', 'origin-month'] as const;

/** 2025 年闰六月（公历 2025-07-25 ~ 2025-08-22），取上半月与下半月各一天。 */
const LEAP_MONTH_DATES: Array<[number, number, number]> = [
  [2025, 8, 10], // 闰六月初十（上半月）
  [2025, 8, 18], // 闰六月下旬（下半月）
];

let bad = 0;
const fail = (m: string) => { bad++; console.log(`  ❌ ${m}`); };

/* ── ① 无效 policy 必须当场 RangeError ──────────────────────────── */
{
  console.log('① 无效 policy 当场拒绝');
  const invalid: unknown[] = ['nextmonth', 'next-monthh', '', 'NEXT-MONTH', null, 42, true];
  for (const p of invalid) {
    try {
      resolveEffectiveLunarDate(2025, 8, 10, p as never);
      fail(`policy=${JSON.stringify(p)} 未被拒绝（静默按归本月排盘）`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (!(e instanceof RangeError) || !msg.includes('leapMonth policy')) {
        fail(`policy=${JSON.stringify(p)} 抛错类型/信息不对：${msg}`);
      }
    }
  }
  if (!bad) console.log('  ✅ 7 个无效值全部 RangeError 且信息点名 leapMonth policy');
}

/* ── ② 显式 undefined = 走默认值，不得报错 ──────────────────────── */
{
  console.log('② 显式 undefined 走默认 prev-month');
  try {
    const r = resolveEffectiveLunarDate(2025, 8, 10);
    console.log('  ✅ 默认口径可用');
    void r;
  } catch (e) {
    fail(`默认调用被误拒：${e instanceof Error ? e.message : String(e)}`);
  }
}

/* ── ③ 四口径在闰月内互异，且与神谕表逐项一致 ────────────────────── */
{
  console.log('③ 四口径与神谕表逐项一致（闰六月上/下半月各一天）');
  for (const [y, m, d] of LEAP_MONTH_DATES) {
    for (const policy of POLICIES) {
      const r = resolveEffectiveLunarDate(y, m, d, policy);
      if (r.rawLunarMonth !== -6) {
        fail(`${y}-${m}-${d} 不是闰六月（rawLunarMonth=${r.rawLunarMonth}），神谕表基准失效`);
        continue;
      }
      const day = r.rawLunarDay;
      // 神谕表：按四口径定义独立誊写
      const want =
        policy === 'origin-month' ? { month: 6, leap: true }
        : policy === 'prev-month' ? { month: 6, leap: false }
        : policy === 'next-month' ? { month: 7, leap: false }
        : (day > 15 ? { month: 7, leap: false } : { month: 6, leap: false });
      if (r.lunarMonth !== want.month || r.isLeapMonth !== want.leap) {
        fail(`${policy} @ 闰六月${day}日 → 实得 (月${r.lunarMonth}, 闰=${r.isLeapMonth})，应为 (月${want.month}, 闰=${want.leap})`);
      }
    }
  }
  if (!bad) console.log('  ✅ 四口径 × 两日期全部与神谕表一致');
}

/* ── ④ generateChart 端到端：合法 policy 正常排盘并回写 ──────────── */
{
  console.log('④ generateChart 端到端（合法 policy 排盘并回写 leapMonthPolicy）');
  for (const policy of POLICIES) {
    try {
      const chart = generateChart(
        { year: 2025, month: 8, day: 10, hour: 5, gender: 'female' },
        { leapMonth: policy },
      );
      const echoed = (chart.birthInfo as { leapMonthPolicy?: string }).leapMonthPolicy;
      if (echoed !== policy) fail(`policy=${policy} 回写不符：${String(echoed)}`);
      if (!chart.palaces || chart.palaces.length !== 12) fail(`policy=${policy} 排盘结果异常`);
    } catch (e) {
      fail(`policy=${policy} 排盘抛错：${e instanceof Error ? e.message : String(e)}`);
    }
  }
  if (!bad) console.log('  ✅ 四口径端到端排盘正常，leapMonthPolicy 回写一致');
}

/* ── ⑤ 闰月三十日、归属月只有 29 天：不截成二十九日（#112） ──────── */
{
  console.log('⑤ 闰月三十日在 prev-month / next-month 下保留三十日');
  const BRANCH_NAMES = '子丑寅卯辰巳午未申酉戌亥';
  const majorLayout = (chart: ReturnType<typeof generateChart>) =>
    chart.palaces
      .map((p) => [p.branch, p.stars.filter((s) => s.type === 'major').map((s) => s.name).join('')] as const)
      .filter(([, names]) => names)
      .sort(([a], [b]) => ((a + 10) % 12) - ((b + 10) % 12)) // 寅起
      .map(([branch, names]) => `${BRANCH_NAMES[branch]}:${names}`)
      .join(' ');

  // 农历 1944 年闰四月三十（公历 1944-06-20），四月、五月都只有 29 天；时辰 6，女。
  // 神谕：issue #112 给出的 iztro 原盘（保留三十日），独立誊写，不经被测实现。
  const want: Record<'prev-month' | 'next-month', { month: number; layout: string }> = {
    'prev-month': { month: 4, layout: '寅:武曲天相 卯:太阳天梁 辰:七杀 巳:天机 午:紫微 申:破军 戌:廉贞天府 亥:太阴 子:贪狼 丑:天同巨门' },
    'next-month': { month: 5, layout: '寅:贪狼 卯:天机巨门 辰:紫微天相 巳:天梁 午:七杀 申:廉贞 戌:破军 亥:天同 子:武曲天府 丑:太阳太阴' },
  };
  for (const policy of ['prev-month', 'next-month'] as const) {
    const chart = generateChart({ year: 1944, month: 6, day: 20, hour: 6, gender: 'female' }, { leapMonth: policy });
    const { lunarMonth, lunarDay } = chart.lunarInfo;
    if (lunarMonth !== want[policy].month || lunarDay !== 30) {
      fail(`${policy} @ 1944 闰四月三十 → 农历 ${lunarMonth}月${lunarDay}日，应为 ${want[policy].month}月30日`);
    }
    const got = majorLayout(chart);
    if (got !== want[policy].layout) fail(`${policy} @ 1944 闰四月三十 主星错位：\n     实得 ${got}\n     应为 ${want[policy].layout}`);
  }

  // issue 里的其余三十日实例：与 resolveEffectiveLunarDate 一致保留三十日，不得抛错。
  for (const [y, m, d] of [[1936, 5, 20], [1955, 5, 21], [1938, 9, 23]] as Array<[number, number, number]>) {
    for (const policy of ['prev-month', 'next-month'] as const) {
      try {
        const chart = generateChart({ year: y, month: m, day: d, hour: 0, gender: 'male' }, { leapMonth: policy });
        if (chart.lunarInfo.lunarDay !== 30) fail(`${policy} @ ${y}-${m}-${d} 农历日 = ${chart.lunarInfo.lunarDay}，应为 30`);
      } catch (e) {
        fail(`${policy} @ ${y}-${m}-${d} 排盘抛错：${e instanceof Error ? e.message : String(e)}`);
      }
    }
  }
  if (!bad) console.log('  ✅ 闰月三十日保留三十日，1944 闰四月三十两种口径主星与 iztro 原盘一致');
}

/* ── ⑥ 保持闰月：闰月 30 天、本月 29 天时，三十日也要排得出盘 ──────── */
{
  console.log('⑥ 闰月三十日在 origin-month 下排得出盘');
  // 1900–2050 年里「闰月 30 天、同名本月 29 天」的全部 14 个生日
  const days: Array<[number, number, number]> = [
    [1906, 6, 21], [1914, 7, 22], [1919, 9, 23], [1925, 6, 20], [1936, 5, 20], [1938, 9, 23], [1941, 8, 22],
    [1944, 6, 20], [1952, 7, 21], [1955, 5, 21], [2017, 8, 21], [2036, 8, 21], [2047, 7, 22], [2050, 5, 20],
  ];
  for (const [y, m, d] of days) {
    const birth = { year: y, month: m, day: d, hour: 6, gender: 'female' } as const;
    try {
      const chart = generateChart(birth, { leapMonth: 'origin-month' });
      const { lunarDay } = chart.lunarInfo;
      if (lunarDay !== 30) fail(`origin-month @ ${y}-${m}-${d} 农历日 = ${lunarDay}，应为 30`);
      // 整个闰月归本月与保持闰月，安星月份相同，主星应逐宫一致
      const stars = (c: ReturnType<typeof generateChart>) =>
        c.palaces.map((p) => `${p.branch}:${p.stars.filter((s) => s.type === 'major').map((s) => s.name).sort().join('')}`).sort().join(' ');
      if (stars(chart) !== stars(generateChart(birth, { leapMonth: 'prev-month' }))) fail(`origin-month @ ${y}-${m}-${d} 主星与 prev-month 不一致`);
    } catch (e) {
      fail(`origin-month @ ${y}-${m}-${d} 排盘抛错：${e instanceof Error ? e.message : String(e)}`);
    }
  }
  if (!bad) console.log(`  ✅ ${days.length} 个生日全部排出，农历日为三十`);
}

if (bad) {
  console.error(`\n❌ ${bad} 项不符 —— 闰月归属 policy 校验或口径与定义不一致，会导致整盘错位。`);
  process.exit(1);
}
console.log('\n✅ 全部通过：无效 policy 当场拒绝，四口径互异且与定义一致。');
