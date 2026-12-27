/**
 * 中国大陆夏令时（夏时制）判定 —— 按国务院公开文件，只有 1986–1991 六年。
 *
 * 为什么这条要紧：夏令时期间钟表拨快 1 小时，而时辰是 2 小时一档 ——
 * 出生时刻落在时辰边界的人，命宫/身宫/大限会整个换掉。比经度修正（最多 17 分钟）严重得多。
 *
 * ── 数据来源 ─────────────────────────────────────────────────
 * 原来这里是一张 36 行的表，1935–1961、1974、1975、1979 年也算夏令时。其中 1950 年以后的那些年份是台湾地区实行的，
 * 没有找到大陆实行过的依据；照它提示，1955 年北京出生的人会被误劝减 1 小时。现在只认原始文件：
 *   · 中办发〔1986〕12 号《关于在全国范围内实行夏时制的通知》（1986-04-12，《浙江政报》1986 年第 8 期，
 *     https://www.zj.gov.cn/attach/zfgb/198608.pdf）：1986 年起在全国范围内实行；并写明解放前只在部分地区实行过。
 *   · 国务院办公厅《关于夏时制的公告》（1987-09-09，http://www.gov.cn/gongbao/shuju/1987/gwyb198721.pdf）：
 *     1988 年起从「4 月中旬的第一个星期日」开始 → 1988 年是 4 月 17 日（原表写 4 月 10 日，那天还在上旬）。
 *   · 国办发〔1992〕8 号《关于暂停实行夏时制的通知》（1992-03-03，
 *     http://www.gov.cn/gongbao/shuju/1992/gwyb199205.pdf）：1992 年起暂停。
 * 1950 年以后的部分另与 IANA 时区库 Asia/Shanghai 逐日核过，零差（scripts/regression/dst-cn.test.ts）。
 *
 * 1940 年代各地零散拨过钟，没有全国统一的起止日，不收进这张表。
 * 结束日当天凌晨 2 点已经拨回，这里仍按整天算作夏令时。
 * 香港、澳门、台湾见 dst-regions.ts。排盘函数不读这张表。
 *
 * ── 为什么只提示、不自动减 1 小时 ─────────────────────────────
 *   **我们无法知道用户报的是夏令时读数、还是他自己已经换算过的标准时。**
 * 默默减一小时既可能算错，又会把存量命盘悄悄改掉。所以只告知，让用户自己决定。
 */

/** 中国大陆夏时制起止（出处见文件头）：[年, 起月, 起日, 止月, 止日]，起止日**都含**。 */
const XLS_CN: readonly (readonly [number, number, number, number, number])[] = [
  [1986, 5, 4, 9, 14], [1987, 4, 12, 9, 13], [1988, 4, 17, 9, 11],
  [1989, 4, 16, 9, 17], [1990, 4, 15, 9, 16], [1991, 4, 14, 9, 15],
] as const;

/**
 * 该公历日期是否处于中国大陆夏令时期间。
 *
 * ★ **纯按日期**，不看小时。
 *   原式：
 *     if (month > m1 && month < m2) return true;
 *     if (month == m1) { if (day >= d1) return true; }
 *     else if (month == m2) { if (day <= d2) return true; }
 *   注意 `else if` —— 当 month == m1 且 day < d1 时不会再去比 m2 分支，别「顺手优化」。
 */
export function isChinaDST(year: number, month: number, day: number): boolean {
  for (const [y, m1, d1, m2, d2] of XLS_CN) {
    if (year !== y) continue;
    if (month > m1 && month < m2) return true;
    if (month === m1) {
      if (day >= d1) return true;
    } else if (month === m2) {
      if (day <= d2) return true;
    }
  }
  return false;
}

/** 该年是否在夏令时表内（用于表单在用户选年份时就提前提示，不必等排完盘）。 */
export function isChinaDSTYear(year: number): boolean {
  return XLS_CN.some(([y]) => y === year);
}

/** 该年的夏令时区间（供文案展示）。不在表内返回 null。 */
export function chinaDSTRange(year: number): { start: string; end: string } | null {
  const hit = XLS_CN.find(([y]) => y === year);
  if (!hit) return null;
  const [, m1, d1, m2, d2] = hit;
  return { start: `${m1} 月 ${d1} 日`, end: `${m2} 月 ${d2} 日` };
}

/** 该年的夏令时起止（数字，供英文等其他语言自己拼月日；起止都含）。不在表内返回 null。 */
export function chinaDSTSpan(year: number): { startMonth: number; startDay: number; endMonth: number; endDay: number } | null {
  const hit = XLS_CN.find(([y]) => y === year);
  if (!hit) return null;
  const [, startMonth, startDay, endMonth, endDay] = hit;
  return { startMonth, startDay, endMonth, endDay };
}

/** 表内覆盖的全部年份（升序），供文案与回归使用。 */
export function chinaDSTYears(): number[] {
  return XLS_CN.map(([y]) => y);
}
