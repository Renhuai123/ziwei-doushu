/**
 * 出生年份范围回归：表单能选到 1900–2050，且这些年份真的排得出盘。
 *
 * 背景：BirthForm 的下拉与校验曾把上限写死成 2026，2027-01-01 起当年出生的孩子选不到年份。
 */
import assert from 'node:assert/strict';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import BirthForm, { type BirthFormState } from '../../components/BirthForm';
import { generateChart } from '../../lib/ziwei/algorithm';
import { BIRTH_YEAR_MAX, BIRTH_YEAR_MIN, birthYearOptions, isBirthYearInRange } from '../../lib/ziwei/birth-year';
import { LUNAR_YEAR_MAX, LUNAR_YEAR_MIN } from '../../lib/ziwei/lunar-solar';
import { formToBirthInfo } from '../../lib/ziwei/share';

// 与 palace-minor-stars.test.tsx 一致，兼容 tsx 独立运行时的 classic JSX transform。
Object.assign(globalThis, { React });

const form = (overrides: Partial<BirthFormState>): BirthFormState => ({
  name: '', year: '2027', month: '3', day: '1', clockHour: '10', clockMinute: '30', unknownTime: false,
  province: '测试', city: '测试', longitude: 120, gender: 'male', ...overrides,
});

// ── 1) 范围只有一个数，与农历换算的受理区间一致 ─────────────────
assert.equal(BIRTH_YEAR_MIN, LUNAR_YEAR_MIN);
assert.equal(BIRTH_YEAR_MAX, LUNAR_YEAR_MAX);
assert.ok([1900, 2026, 2027, 2050].every(isBirthYearInRange));
assert.ok(![1899, 2051, 2027.5, NaN].some(isBirthYearInRange));

// ── 2) 表单里真的选得到，选了不报错 ─────────────────────────────
const html = renderToStaticMarkup(
  React.createElement(BirthForm, { initialData: form({ year: '2027' }), onSubmit: () => {} }),
);
const inSelect = [...html.matchAll(/<option value="(\d{4})"/g)].map((m) => Number(m[1]));
assert.deepEqual(inSelect, birthYearOptions(), '年份下拉应与 birthYearOptions() 逐项一致');
assert.ok(inSelect.includes(2027), '下拉里必须有 2027');
assert.match(html, /2027年3月1日/, '选 2027 年后应显示填写摘要，说明校验放行');

// ── 3) 2027–2050 每年抽 4 天，都排得出完整的盘 ───────────────────
let charts = 0;
for (let y = 2027; y <= BIRTH_YEAR_MAX; y++) {
  for (const [m, d] of [[1, 1], [3, 10], [6, 15], [12, 31]]) {
    const chart = generateChart(formToBirthInfo(form({ year: String(y), month: String(m), day: String(d) })));
    const majors = chart.palaces.reduce((n, p) => n + p.stars.filter((s) => s.type === 'major').length, 0);
    assert.equal(chart.palaces.length, 12, `${y}-${m}-${d} 应有 12 宫`);
    assert.equal(majors, 14, `${y}-${m}-${d} 应有 14 主星`);
    assert.equal(chart.daXians.length, 12, `${y}-${m}-${d} 应有 12 步大限`);
    charts++;
  }
}

console.log(`[birth-year-range] ${BIRTH_YEAR_MIN}–${BIRTH_YEAR_MAX} 可选，2027 年以后 ${charts} 张盘全部排出`);
