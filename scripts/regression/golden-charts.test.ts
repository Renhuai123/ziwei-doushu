/**
 * 回归测试：标准盘自动对照
 *
 * 其余排盘测试查的是规律（十二宫齐不齐、天机天梁只会同在辰戌……），有一颗星悄悄挪了宫、
 * 或者亮度变了，不一定查得出来。这里把当前排盘结果整份存下来，每次提交逐宫逐星对一遍：
 * 改代码也好、升级 iztro 也好，只要盘变了就报错，并指出变在哪张盘、哪一宫。
 *
 *   golden-charts.json
 *     charts   20 张完整的盘，可以直接读：每颗星在每个宫位、十天干的四化都出现过，
 *              闰月、立春到春节之间、农历三十、子时也都有
 *     digests  1901–2050 年每年二十几张盘合成一个校验值，管覆盖面
 *
 * 它只回答「变没变」，不回答「对不对」。确实要改排盘口径时：
 *   1. 先看报出来的差别是不是都在意料之中；
 *   2. 跑 npm run golden:update 重写标准盘；
 *   3. 在提交说明里写清为什么变、依据是什么（见 CONTRIBUTING.md）。
 *
 * 生辰都是按规则取的日期，不是真人资料。随当天日期变的内容（当前年龄、当前大限）不存。
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { generateChart } from '../../lib/ziwei/algorithm';
import type { BirthInfo, ZiweiChart } from '../../lib/ziwei/types';

const FILE = join(__dirname, 'golden-charts.json');
const STEMS = '甲乙丙丁戊己庚辛壬癸';
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';

type Snapshot = Record<string, string>;
interface Golden { charts: Record<string, Snapshot>; digests: Record<string, string> }

/** 一张盘写成能直接读的几行字；星按名字排序，只换先后次序不算变 */
function snapshot(chart: ZiweiChart): Snapshot {
  const lunar = chart.lunarInfo;
  const out: Snapshot = {
    农历: `${STEMS[lunar.yearStem]}${BRANCHES[lunar.yearBranch]}年 ${lunar.lunarYear}/${lunar.isLeapMonth ? '闰' : ''}${Math.abs(lunar.lunarMonth)}/${lunar.lunarDay}`,
    四柱: `${lunar.fourPillars?.join(' ')}；按农历月 ${lunar.fourPillarsLunar?.join(' ')}`,
    命盘: `${chart.wuxingJuName} ${chart.yinYangGender} 命主${chart.mingZhu} 身主${chart.shenZhu} 命宫在${BRANCHES[chart.mingGongBranch]} 身宫在${BRANCHES[chart.shenGongBranch]} 紫微在${BRANCHES[chart.ziweiPos]}`,
    大限: chart.daXians.map((d) => `${BRANCHES[d.palaceBranch]}${d.startAge}-${d.endAge}`).join(' '),
  };
  for (const palace of [...chart.palaces].sort((a, b) => a.branch - b.branch)) {
    const stars = palace.stars
      .map((s) => `${s.name}${s.brightnessRaw ?? ''}${s.siHua ? `化${s.siHua}` : ''}`)
      .sort()
      .join(' ');
    out[`${STEMS[palace.stem]}${BRANCHES[palace.branch]}`] = `${palace.name}｜${stars}`;
  }
  return out;
}

const label = (b: BirthInfo) =>
  `${b.year}-${String(b.month).padStart(2, '0')}-${String(b.day).padStart(2, '0')} ${BRANCHES[b.hour]}时 ${b.gender === 'male' ? '男' : '女'}`;

// ── 完整存下来的 20 张 ───────────────────────────────────────
// 合起来：每颗星在它会到的每个宫位至少出现一次，十天干的四化、五种五行局、十二个时辰都有。
const full: BirthInfo[] = ([
  // 立春过了、春节没到：年柱最容易算错的一段
  [1985, 2, 10, 4, 'male'],
  [1996, 2, 12, 9, 'female'],
  [2007, 2, 6, 2, 'male'],
  [2026, 2, 9, 7, 'female'],
  // 闰月：前半月、后半月、闰月三十
  [1987, 8, 1, 5, 'female'],
  [1987, 8, 15, 5, 'female'],
  [2017, 8, 21, 10, 'male'],
  [2025, 8, 3, 1, 'male'],
  // 子时：年末、闰日
  [1999, 12, 31, 0, 'female'],
  [2000, 2, 29, 0, 'male'],
  // 收录范围的两头
  [1901, 3, 2, 6, 'male'],
  [2050, 11, 27, 11, 'female'],
  // 补齐上面没轮到的星曜宫位
  [1938, 5, 24, 9, 'male'],
  [1943, 9, 18, 8, 'male'],
  [1949, 4, 24, 5, 'female'],
  [1956, 6, 18, 0, 'female'],
  [1964, 2, 21, 5, 'male'],
  [1978, 10, 14, 6, 'female'],
  [1981, 3, 10, 8, 'male'],
  [1992, 7, 30, 3, 'male'],
] as const).map(([year, month, day, hour, gender]) => ({ year, month, day, hour, gender }));

// ── 每年合成一个校验值 ───────────────────────────────────────
function sampleYear(year: number): BirthInfo[] {
  const out: BirthInfo[] = [];
  // 1 月 20 日到 2 月 22 日每 4 天取一张，各年错开，覆盖立春到春节
  for (let i = year % 4; i < 34; i += 4) {
    const d = new Date(Date.UTC(year, 0, 20 + i));
    out.push({ year, month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: (year + i * 5) % 12, gender: (year + (i >> 2)) % 2 ? 'male' : 'female' });
  }
  // 每个月取一张，日子逐年错开；单月再加一张月末子时
  for (let month = 1; month <= 12; month++) {
    const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const day = 1 + ((year * 7 + month * 11) % days);
    out.push({ year, month, day, hour: (year + month * 5) % 12, gender: (year + month) % 2 ? 'male' : 'female' });
    if (month % 2) out.push({ year, month, day: days, hour: 0, gender: month % 4 === 1 ? 'male' : 'female' });
  }
  return out;
}

let total = 0;
const now: Golden = { charts: {}, digests: {} };
for (const birth of full) now.charts[label(birth)] = snapshot(generateChart(birth));
for (let year = 1901; year <= 2050; year++) {
  const hash = createHash('sha256');
  for (const birth of sampleYear(year)) {
    hash.update(`${label(birth)}\n${JSON.stringify(snapshot(generateChart(birth)))}\n`);
    total++;
  }
  now.digests[year] = hash.digest('hex').slice(0, 16);
}

if (process.argv.includes('--update')) {
  writeFileSync(FILE, `${JSON.stringify(now, null, 1)}\n`);
  console.log(`[golden-charts] 已重写标准盘：${full.length} 张完整盘，${total} 张合成逐年校验值。提交时请写明为什么变。`);
  process.exit(0);
}

// ── 对照 ───────────────────────────────────────────────────
const golden = JSON.parse(readFileSync(FILE, 'utf8')) as Golden;
const problems: string[] = [];

for (const key of new Set([...Object.keys(golden.charts), ...Object.keys(now.charts)])) {
  const was = golden.charts[key];
  const is = now.charts[key];
  if (!was || !is) { problems.push(`${key}：${was ? '取样里没有这张了' : '标准盘里没有这张'}`); continue; }
  for (const row of new Set([...Object.keys(was), ...Object.keys(is)])) {
    if (was[row] === is[row]) continue;
    const a = (was[row] ?? '').split(/[｜ ]/);
    const b = (is[row] ?? '').split(/[｜ ]/);
    const gone = a.filter((x) => !b.includes(x)).join(' ') || '无';
    const come = b.filter((x) => !a.includes(x)).join(' ') || '无';
    problems.push(`${key}　${row}：原来 ${gone} → 现在 ${come}`);
  }
}
const years = Object.keys({ ...golden.digests, ...now.digests }).filter((y) => golden.digests[y] !== now.digests[y]);

if (problems.length || years.length) {
  console.error('✗ 排出来的盘和标准盘不一样了：');
  for (const line of problems.slice(0, 40)) console.error(`  ${line}`);
  if (problems.length > 40) console.error(`  ……另有 ${problems.length - 40} 处`);
  if (years.length) console.error(`  逐年校验值对不上的有 ${years.length} 年：${years.slice(0, 12).join('、')}${years.length > 12 ? '……' : ''}`);
  console.error('\n没打算改排盘，就是改坏了；确实要改，先核对依据，再跑 npm run golden:update，并在提交说明里写清原因。');
  process.exit(1);
}
console.log(`[golden-charts] ${full.length} 张标准盘逐宫逐星一致，另有 ${total} 张的逐年校验值一致`);
