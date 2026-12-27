/**
 * 港澳台夏令时判定 —— 与 dst-cn.ts（中国大陆）配对，覆盖同一时区（UTC+8）内其他地区。
 *
 * 起因：Issue #121（2026-12-24，lksfc）指出本站只处理中国大陆夏令时，
 * 遗漏了台湾地区（1974/1975/1979）与中国香港（1975/1979）的夏令时记录。
 *
 * ── 数据来源 ─────────────────────────────────────────────
 * 台湾：交通部中央氣象局《台灣的日光節約時及夏令時》及各年度行政院公報，
 *        维基百科「國家標準時間」条目汇总（逐条附公報引用）。
 * 香港：香港天文台《香港自 1941 年實施夏令時間的記錄》，
 *        维基百科「香港時間」条目汇总。
 * 以上均为公开可查的官方/准官方记录，起止日**都含**。
 *
 * ── 与 dst-cn.ts 的关系 ───────────────────────────────────
 *   · 判定逻辑完全一致：**纯按日期**，不看小时；起止日都算夏令时。
 *   · 用法：先按出生地省份名路由到对应表（dstRegionForProvince），
 *     大陆表仍走 isChinaDST，本文件只负责港台。
 *
 * ── 为什么只提示、不自动减 1 小时 ───────────────────────
 * 同 dst-cn.ts 文件头：我们无法知道用户报的是夏令时读数还是已换算过的标准时，
 * 默默减一小时既可能算错，又会改掉存量命盘。所以只告知，由用户自己决定。
 */

type DstRange = readonly [number, number, number, number, number];

/**
 * 台湾地区夏令时（日光节约时间），[年, 起月, 起日, 止月, 止日]，起止日**都含**。
 * 1945 年仅在中国大陆实施，未在台湾实施，故不收录。
 */
const XLS_TW: readonly DstRange[] = [
  [1946, 5, 15, 9, 30], [1947, 4, 15, 10, 31], [1948, 5, 1, 9, 30], [1949, 5, 1, 9, 30],
  [1950, 5, 1, 9, 30], [1951, 5, 1, 9, 30], [1952, 3, 1, 10, 31], [1953, 4, 1, 10, 31],
  [1954, 4, 1, 10, 31], [1955, 4, 1, 9, 30], [1956, 4, 1, 9, 30], [1957, 4, 1, 9, 30],
  [1958, 4, 1, 9, 30], [1959, 4, 1, 9, 30], [1960, 6, 1, 9, 30], [1961, 6, 1, 9, 30],
  [1974, 4, 1, 9, 30], [1975, 4, 1, 9, 30], [1979, 7, 1, 9, 30],
] as const;

/**
 * 中国香港夏令时，[年, 起月, 起日, 止月, 止日]，起止日**都含**。
 * 1942–1945 日佔时期全年采用 GMT+9（与日本标准时同步），按整年记；
 * 1945 年 11 月 18 日起恢复 GMT+8，故 1945 年止于 11 月 17 日。
 */
const XLS_HK: readonly DstRange[] = [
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
] as const;

export type DstRegion = 'tw' | 'hk';

/** 省份名（与 lib/ziwei/cities.ts 一致）→ 夏令时地区。不在港台范围返回 null。 */
export function dstRegionForProvince(province: string | undefined): DstRegion | null {
  if (!province) return null;
  if (province.includes('台湾')) return 'tw';
  if (province.includes('香港')) return 'hk';
  return null;
}

function tableFor(region: DstRegion): readonly DstRange[] {
  return region === 'tw' ? XLS_TW : XLS_HK;
}

/**
 * 该公历日期在该地区是否处于夏令时期间。
 * 判定逻辑与 dst-cn.ts 的 isChinaDST 逐字一致：**纯按日期**，不看小时；
 * 注意 `else if` —— 当 month == m1 且 day < d1 时不再比 m2 分支，别「顺手优化」。
 */
export function isRegionDST(region: DstRegion, year: number, month: number, day: number): boolean {
  for (const [y, m1, d1, m2, d2] of tableFor(region)) {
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

/** 该年在该地区是否有夏令时记录（供表单在用户选年份时提前提示）。 */
export function isRegionDSTYear(region: DstRegion, year: number): boolean {
  return tableFor(region).some(([y]) => y === year);
}

/** 该年在该地区的夏令时区间（起止都含）。跨年记录（如香港 1973-12-30 起）会返回多条。 */
export function regionDSTRanges(region: DstRegion, year: number): { start: string; end: string }[] {
  return tableFor(region)
    .filter(([y]) => y === year)
    .map(([, m1, d1, m2, d2]) => ({ start: `${m1} 月 ${d1} 日`, end: `${m2} 月 ${d2} 日` }));
}

/** 该地区表内覆盖的全部年份（升序去重，供文案与回归使用）。 */
export function regionDSTYears(region: DstRegion): number[] {
  return [...new Set(tableFor(region).map(([y]) => y))].sort((a, b) => a - b);
}

export const DST_REGION_LABEL: Record<DstRegion, string> = { tw: '台湾地区', hk: '中国香港' };
