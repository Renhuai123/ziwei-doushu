/**
 * 命盘信息 JSON 导入 / 导出回归（#114）
 *
 * 导出：formToJson 输出带 $schema / version 的普通对象，字段与 BirthFormState 一一对应；
 * 导入：jsonToForm 逐字段校验。非本站文件、版本不兼容、出生日期不正确，整份不收；
 *      出生时间写坏按「时辰不详」处理；出生地以内置城市表为准。坏文件不能排出一张看着正常的错盘。
 * 往返：导出再导入必须还原同一份表单，且与分享链接（formToSearchParams）互不干扰。
 *
 * UI 层（文件选择、下载）走源码解析，与 birthform-birthinfo-consistency.test.ts 同一做法。
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { formToJson, jsonToForm, formToBirthInfo, formToSearchParams, searchParamsToForm, BIRTH_FORM_JSON_VERSION } from '../../lib/ziwei/share';
import type { BirthFormState } from '../../components/BirthForm';

const full: BirthFormState = {
  name: '张三', year: '1990', month: '6', day: '15',
  clockHour: '4', clockMinute: '30', unknownTime: false,
  province: '四川省', city: '成都', longitude: 104.1, gender: 'male',
};
const unknown: BirthFormState = {
  ...full, name: '', unknownTime: true, province: '', city: '', longitude: 120, gender: 'female',
};

// ── 1) 导出：schema 标识 + 字段齐全 ─────────────────────────────
const exported = formToJson(full);
assert.equal(exported.$schema, 'ziwei-doushu/birth-form');
assert.equal(exported.version, BIRTH_FORM_JSON_VERSION);
for (const key of ['name', 'year', 'month', 'day', 'unknownTime', 'clockHour', 'clockMinute', 'province', 'city', 'longitude', 'gender'] as const) {
  assert.equal(exported[key], full[key], `导出字段 ${key} 应与表单一致`);
}
assert.deepEqual(JSON.parse(JSON.stringify(exported)), exported, '导出对象必须可 JSON 往返');

// ── 2) 导入：往返一致，且与起盘结果一致 ─────────────────────────
for (const [label, src] of [['完整', full], ['时辰不详', unknown]] as const) {
  const back = jsonToForm(JSON.parse(JSON.stringify(formToJson(src))));
  assert.ok(back, `${label}：导出的文件应能导入`);
  assert.deepEqual(back, src, `${label}：导入应还原同一份表单`);
  assert.deepEqual(formToBirthInfo(back), formToBirthInfo(src), `${label}：导入后起盘结果应与导出前一致`);
}

// ── 3) 导入：拒绝非本站文件 / 版本不兼容 ────────────────────────
for (const [label, raw] of [
  ['null', null],
  ['数组', []],
  ['缺 $schema', { version: 1 }],
  ['$schema 错误', { $schema: 'other/app', version: 1 }],
  ['version 缺失', { $schema: 'ziwei-doushu/birth-form' }],
  ['version 不兼容', { $schema: 'ziwei-doushu/birth-form', version: 999 }],
] as const) {
  assert.equal(jsonToForm(raw), null, `${label}：应拒绝`);
}

// ── 4) 导入：坏字段不能悄悄换成别的值 ───────────────────────────
const file = (over: Record<string, unknown>) => ({ ...formToJson(full), ...over });

// 4a) 出生日期缺了、越界或不存在：整份不收，不替用户猜一个
for (const [label, over] of [
  ['缺月日', { month: undefined, day: undefined }],
  ['月份 13', { month: '13' }],
  ['日期不是数字', { day: 'x' }],
  ['日期带尾巴', { day: '5abc' }],
  ['年份带尾巴', { year: '1990abc' }],
  ['年份早于下限', { year: '1899' }],
  ['年份晚于上限', { year: '2051' }],
  ['2 月 30 日', { month: '2', day: '30' }],
  ['平年 2 月 29 日', { year: '1990', month: '2', day: '29' }],
  ['小数月份', { month: 6.5 }],
  ['负数日期', { day: -1 }],
] as const) {
  assert.equal(jsonToForm(file(over)), null, `${label}：应拒绝`);
}
assert.equal(jsonToForm(file({ year: '2000', month: '2', day: '29' }))?.day, '29', '闰年 2 月 29 日应能导入');

// 4b) 数字和补零写法照收，统一成表单用的写法（下拉的选项值不带前导零）
assert.deepEqual(
  jsonToForm(file({ year: 1990, month: '06', day: 15, clockHour: 4, clockMinute: '05' })),
  { ...full, clockMinute: '5' },
  '数字、补零写法应统一成 "6"、"5" 这种',
);

// 4c) 出生时间写坏：按时辰不详，日期不动（原先 clockHour '99' 会把 6 月 15 日排成 6 月 19 日）
for (const over of [
  { clockHour: '99', clockMinute: '-5' }, { clockHour: 'abc' }, { clockHour: null }, { clockMinute: '60' }, { clockHour: '24' },
]) {
  const got = jsonToForm(file(over));
  assert.ok(got, `${JSON.stringify(over)}：时间写坏不应整份拒绝`);
  assert.equal(got.unknownTime, true, `${JSON.stringify(over)}：应按时辰不详处理`);
  const info = formToBirthInfo(got);
  assert.deepEqual([info.year, info.month, info.day, info.hour], [1990, 6, 15, 0], `${JSON.stringify(over)}：日期不能变`);
}

// 4d) 出生地以内置城市表为准：对不上就留空，经度不采信文件里的数字
for (const over of [{ city: '哈尔滨', longitude: 0 }, { province: '不存在省' }, { province: null }, { city: ['成都'] }]) {
  const got = jsonToForm(file(over));
  assert.deepEqual([got?.province, got?.city, got?.longitude], ['', '', 120], `${JSON.stringify(over)}：省市应留空、经度 120`);
}
assert.equal(jsonToForm(file({ longitude: 9999 }))?.longitude, 104.1, '经度应取城市表里的');

// 4e) 其余字段
assert.equal(jsonToForm(file({ gender: 'unknown' }))?.gender, 'male', '未知性别回退 male');
assert.equal(jsonToForm(file({ name: ` ${'长'.repeat(1000)}` }))?.name, '长'.repeat(40), '姓名去空格、最多 40 字');
assert.equal(jsonToForm(file({ name: 123 }))?.name, '', '姓名不是文字时留空');

// ── 5) 与分享链接互不干扰 ───────────────────────────────────────
const params = formToSearchParams(full);
assert.deepEqual(jsonToForm(formToJson(full)), searchParamsToForm(params), 'JSON 与分享链接应还原同一份表单');

// ── 6) UI：BirthForm 必须接入 formToJson / jsonToForm ────────────
const src = readFileSync(new URL('../../components/BirthForm.tsx', import.meta.url), 'utf8');
assert.match(src, /import\s*\{[^}]*\bformToJson\b[^}]*\}\s*from\s*'@\/lib\/ziwei\/share'/, 'BirthForm 必须引入 formToJson');
assert.match(src, /import\s*\{[^}]*\bjsonToForm\b[^}]*\}\s*from\s*'@\/lib\/ziwei\/share'/, 'BirthForm 必须引入 jsonToForm');
assert.match(src, /导出命盘/, 'BirthForm 必须有导出入口');
assert.match(src, /导入命盘/, 'BirthForm 必须有导入入口');
assert.match(src, /type="file"[^>]*accept="\.json,application\/json"/, '导入必须限定 .json 文件');
assert.match(src, /file\.size > 100 \* 1024/, '读文件前必须先看大小');
assert.match(src, /setForm\(prev => \(\{ \.\.\.prev, \.\.\.parsed \}\)\)/, '回填必须以最新的表单为底');

console.log('Birth form JSON import/export regression passed');
