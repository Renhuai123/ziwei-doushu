// 518,400 张盘，打开页面的时候现算，不用下载数据。
// 每一格 = 一张盘：60 年 × 12 个月 × 30 天 × 12 个时辰 × 男女
// 排法：横 720 格 = 5 个年份 × 12 个月 × 12 个时辰；竖 720 格 = 12 个生肖 ×（男 30 天 + 女 30 天）

export const STARS = ['紫微', '天机', '太阳', '武曲', '天同', '廉贞', '天府', '太阴', '贪狼', '巨门', '天相', '天梁', '七杀', '破军'];
export const GAN = [...'甲乙丙丁戊己庚辛壬癸'];
export const ZHI = [...'子丑寅卯辰巳午未申酉戌亥'];
export const ZODIAC = [...'鼠牛虎兔龙蛇马羊猴鸡狗猪'];
export const PALACES = ['命宫', '兄弟', '夫妻', '子女', '财帛', '疾厄', '迁移', '交友', '官禄', '田宅', '福德', '父母'];
export const MONTHS = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
export const DAYS = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十', '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];
export const JU = { 2: '水二局', 3: '木三局', 4: '金四局', 5: '土五局', 6: '火六局' };

const mod = (a, n) => ((a % n) + n) % n;
// 六十甲子纳音，两个一组，写成五行局的数
const NAYIN = [4, 6, 3, 5, 4, 6, 2, 5, 4, 3, 2, 5, 6, 3, 2, 4, 6, 3, 5, 4, 6, 2, 5, 4, 3, 2, 5, 6, 3, 2];
const ju = (gan, zhi) => { for (let i = 0; i < 60; i++) if (i % 10 === gan && i % 12 === zhi) return NAYIN[i >> 1]; };
// 紫微在哪一宫：生日除以局数，除不尽就补，补奇数往回退、补偶数往前进
const ziwei = (j, day) => { const q = Math.ceil(day / j), r = q * j - day, p = 1 + q; return mod(r % 2 ? p - r : p + r, 12); };
const FROM_ZIWEI = [0, -1, -3, -4, -5, -8];           // 紫微、天机、太阳、武曲、天同、廉贞
const FROM_TIANFU = [0, 1, 2, 3, 4, 5, 6, 10];        // 天府、太阴、贪狼、巨门、天相、天梁、七杀、破军
const LUCUN = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];        // 禄存：按年干

// year 是农历年；month 1–12；day 1–30；hour 0–11（0 = 子时）
export function chart(year, month, day, hour) {
  const gan = mod(year - 4, 10), yin = ((gan % 5) * 2 + 2) % 10;
  const ming = mod(1 + month - hour, 12), stem = (b) => (yin + mod(b - 2, 12)) % 10;
  const j = ju(stem(ming), ming), z = ziwei(j, day), f = mod(4 - z, 12);
  const pos = [...FROM_ZIWEI.map((o) => mod(z + o, 12)), ...FROM_TIANFU.map((o) => mod(f + o, 12))];
  return { ming, ju: j, pos, stem, lucun: LUCUN[gan], wenchang: mod(10 - hour, 12) };
}

export const firstYear = (zodiac) => (zodiac >= 2 ? 1948 + zodiac : 1960 + zodiac); // 1950–2009 里这个生肖的头一年

export function cellOf({ year, month, day, hour, female }) {
  const r = mod(year - 4, 12), c = (year - firstYear(r)) / 12, s = female ? 1 : 0;
  return { r, c, s, x: c * 144 + (month - 1) * 12 + hour, y: r * 60 + s * 30 + day - 1 };
}

// 一格 4 个字节：命宫主星编号（14 = 没有主星）、随机数（只管高低错落）、四种格子的标记、命宫地支
export function build() {
  const out = new Uint8Array(720 * 720 * 4), count = { 杀破狼坐命: 0, 命宫无主星: 0, 紫微坐命: 0, 阳梁昌禄: 0 };
  let seed = 7;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) >>> 24;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 5; c++) for (let m = 0; m < 12; m++) for (let h = 0; h < 12; h++) for (let d = 0; d < 30; d++) {
    const k = chart(firstYear(r) + c * 12, m + 1, d + 1, h), main = k.pos.indexOf(k.ming);
    const sanfang = [0, 4, 6, 8].map((o) => (k.ming + o) % 12), inSf = (b) => sanfang.includes(b);
    const here = (i) => k.pos[i] === k.ming;
    let f = 0;
    if (here(8) || here(12) || here(13)) { f |= 1; count.杀破狼坐命 += 2; }
    if (main < 0) { f |= 2; count.命宫无主星 += 2; }
    if (here(0)) { f |= 4; count.紫微坐命 += 2; }
    if (inSf(k.pos[2]) && inSf(k.pos[11]) && inSf(k.wenchang) && inSf(k.lucun)) { f |= 8; count.阳梁昌禄 += 2; }
    for (let s = 0; s < 2; s++) {
      const i = ((r * 60 + s * 30 + d) * 720 + c * 144 + m * 12 + h) * 4;
      out[i] = main < 0 ? 14 : main; out[i + 1] = rnd(); out[i + 2] = f; out[i + 3] = k.ming;
    }
  }
  return { cells: out, count };
}

// 公历换农历，1950 年 2 月 17 日（庚寅年正月初一）到 2010 年 2 月 13 日。
// 没有用浏览器自带的农历：对过，1955、1958、1987、1999 这些年份它会差一天，或者把闰月放错。
// 一年一个数：低 13 位从头到尾是每个月大（30 天）还是小（29 天），除以 8192 是闰几月（0 = 没有闰月）
const LUNAR = [
  1334, 2733, 46506, 1458, 3493, 32074, 3402, 68245, 2711, 1366,
  51893, 2773, 1746, 36517, 3749, 1610, 27799, 2715, 62810, 1386,
  2921, 46930, 2898, 2853, 38475, 2635, 70827, 685, 1389, 52073,
  3497, 3474, 40229, 3365, 88653, 2646, 694, 50613, 1749, 3753,
  48786, 3730, 3366, 27222, 2647, 70870, 858, 1749, 46793, 1865,
  1683, 38187, 1323, 2651, 21850, 1386, 64341, 2980, 2889, 47763,
];

// slot 0–11 是子时到亥时，12 是晚上 11 点以后（算第二天的子时）。闰月：十五以前算这个月，十六以后算下个月
export function toLunar(date, slot) {
  const [y, m, d] = date.split('-').map(Number);
  let left = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(1950, 1, 17)) / 864e5) + (slot === 12 ? 1 : 0);
  if (left < 0) throw new Error('生日要在 1950 年 2 月 17 日到 2010 年 2 月 13 日之间');
  for (let i = 0; i < 60; i++) {
    const leapOf = LUNAR[i] >> 13;
    for (let k = 0; k < (leapOf ? 13 : 12); k++) {
      const size = (LUNAR[i] >> k) & 1 ? 30 : 29;
      if (left >= size) { left -= size; continue; }
      const leap = leapOf > 0 && k === leapOf, month = leapOf && k >= leapOf ? k : k + 1, day = left + 1;
      return { year: 1950 + i, month: leap && day > 15 ? month + 1 : month, day, hour: slot % 12, leap };
    }
  }
  throw new Error('生日要在 1950 年 2 月 17 日到 2010 年 2 月 13 日之间');
}
