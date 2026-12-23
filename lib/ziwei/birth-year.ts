/**
 * 出生年份的上下限：表单的下拉与校验共用这一处，别再各写字面量。
 *
 * 上限固定 2050，与 `lunar-solar.ts` 的受理区间同一个数（由 birth-year-range.test.tsx 钉住）。
 * 原先表单里写死 2026，2027-01-01 起，当年出生的孩子就选不到年份。
 * 用固定常量而不是「今年」：服务端渲染与浏览器算出来的一定一样，不会水合报错。
 */
export const BIRTH_YEAR_MIN = 1900;
export const BIRTH_YEAR_MAX = 2050;

/** 年份下拉的选项：从上限往回排到下限 */
export function birthYearOptions(): number[] {
  return Array.from({ length: BIRTH_YEAR_MAX - BIRTH_YEAR_MIN + 1 }, (_, i) => BIRTH_YEAR_MAX - i);
}

/** 年份在不在可选范围内 */
export function isBirthYearInRange(year: number): boolean {
  return Number.isInteger(year) && year >= BIRTH_YEAR_MIN && year <= BIRTH_YEAR_MAX;
}
