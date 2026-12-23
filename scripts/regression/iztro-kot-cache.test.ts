/**
 * iztro kot() 缓存：排盘入口 lib/ziwei/algorithm.ts 必须自己接上缓存，并且对所有翻译文字都与原函数返回同样的键。
 * iztro 升级后如果改了 kot 的调用方式，或 algorithm.ts 丢了缓存的 import，这里会失败。
 */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const i18n = require('iztro/lib/i18n') as {
  kot: (value: unknown, k?: string) => unknown;
  default: { store: { data: Record<string, { translation: Record<string, string> }> } };
};

// 在加载排盘入口之前给 kot 装计数器，之后缓存包在它外面；没命中缓存才会走到这里
const realKot = i18n.kot;
let misses = 0;
i18n.kot = (value, k) => {
  misses++;
  return realKot(value, k);
};

async function main() {
  // 只加载排盘入口，不直接 import 缓存模块
  const { generateChart } = await import('../../lib/ziwei/algorithm');
  const info = { year: 2000, month: 1, day: 1, hour: 0, gender: 'male' } as const;

  misses = 0;
  generateChart(info);
  assert.ok(misses > 0, 'the counter sees the first chart\'s lookups');
  misses = 0;
  generateChart(info);
  assert.equal(misses, 0, 'lib/ziwei/algorithm.ts must install the kot cache');

  // 所有语言的全部翻译文字，配上 iztro 实际用到的几种 k，结果与原函数逐一相同（第二次走缓存也一样）
  const values = new Set<unknown>(['男', '女', 'male', 'female', '不存在的文字', 'undefined', undefined]);
  for (const { translation } of Object.values(i18n.default.store.data)) {
    for (const v of Object.values(translation)) if (typeof v === 'string') values.add(v);
  }
  const ks = [undefined, 'Heavenly', 'Earthly', 'Palace', 'Maj', 'Min'];
  let checked = 0;
  for (const v of values) {
    for (const k of ks) {
      const expected = realKot(v, k);
      assert.deepEqual(i18n.kot(v, k), expected, `kot(${String(v)}, ${k})`);
      assert.deepEqual(i18n.kot(v, k), expected, `kot(${String(v)}, ${k}) from cache`);
      checked++;
    }
  }

  console.log(`iztro kot cache passed (${checked} lookups match the original)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
