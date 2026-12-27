/**
 * 命盘信息 JSON 导入 / 导出回归（#114）
 *
 * 导出：formToJson 输出带 $schema / version 的普通对象，字段与 BirthFormState 一一对应；
 * 导入：jsonToForm 逐字段校验，非本站文件或版本不兼容返回 null，坏字段回退默认值。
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
  assert.deepEqual(formToBirthInfo(back as BirthFormState), formToBirthInfo(src), `${label}：导入后起盘结果应与导出前一致`);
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

// ── 4) 导入：坏字段回退默认值，不整体拒绝 ───────────────────────
const lenient = jsonToForm({
  $schema: 'ziwei-doushu/birth-form', version: 1,
  year: 1990, month: '13', day: 'x', longitude: 9999, gender: 'unknown', clockHour: null,
});
assert.ok(lenient, '字段级问题不应整体拒绝');
assert.equal(lenient!.year, '', '非字符串年份回退为空（交给 BirthForm 日期校验兜底）');
assert.equal(lenient!.longitude, 120, '越界经度回退 120');
assert.equal(lenient!.gender, 'male', '未知性别回退 male');
assert.equal(lenient!.clockHour, '8', 'null 时钟回退 8');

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

console.log('Birth form JSON import/export regression passed');
