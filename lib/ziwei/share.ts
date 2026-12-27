import type { BirthFormState } from '@/components/BirthForm';
import type { BirthInfo } from './types';
import { PROVINCES } from './cities';
import { BIRTH_YEAR_MAX, BIRTH_YEAR_MIN } from './birth-year';
import { calculateTrueSolarTime, resolveZiweiDayOffset, shiftGregorianDate } from './true-solar-time';

function isValidLongitude(longitude: number): boolean {
  return longitude >= -180 && longitude <= 180;
}

/** 表单预览和提交共用：北京时间 + 经度修正 + 出生日期对应的均时差。 */
export function formToTrueSolarTime(form: Pick<BirthFormState, 'year' | 'month' | 'day' | 'clockHour' | 'clockMinute' | 'province' | 'longitude'>) {
  return calculateTrueSolarTime({
    year: parseInt(form.year) || 0,
    month: parseInt(form.month) || 0,
    day: parseInt(form.day) || 0,
    clockHour: parseInt(form.clockHour) || 0,
    clockMinute: parseInt(form.clockMinute) || 0,
    longitude: form.province ? form.longitude : undefined,
  });
}

/** BirthFormState → BirthInfo
 *
 * 子时规则（倪海厦体系/三合派标准，以下均按真太阳时）：
 * · 23:00-23:59 = 晚子时，**按次日**排盘（日期 +1）
 * · 00:00-00:59 = 早子时，按本日排盘
 * 这与「时辰支同为子(0)」并不冲突——子时分早晚两段，需要在日期上区分。
 */
export function formToBirthInfo(form: BirthFormState): BirthInfo {
  let y = parseInt(form.year) || 0;
  let m = parseInt(form.month) || 0;
  let d = parseInt(form.day) || 0;
  let hour = 0;

  // 晚子时换日按真太阳时判定，与时辰支同一口径（见 true-solar-time.ts 的 resolveZiweiDayOffset）。
  if (!form.unknownTime) {
    const solar = formToTrueSolarTime(form);
    hour = solar.branch;
    const dayOffset = resolveZiweiDayOffset(solar);
    if (dayOffset !== 0 && solar.dateValid) {
      ({ year: y, month: m, day: d } = shiftGregorianDate({ year: y, month: m, day: d }, dayOffset));
    }
  }

  return {
    year: y, month: m, day: d,
    hour,
    gender: form.gender,
    name: form.name || undefined,
    province: form.province || undefined,
    city: form.city || undefined,
    longitude: form.province ? form.longitude : undefined,
  };
}

/** 命盘 JSON 导入/导出（#114）
 *
 * 与分享链接（formToSearchParams）的区别：分享链接是短键 + 只保留非默认值，
 * 适合放进 URL；JSON 文件是给人存档、备份、手工编辑的，所以键名写全、带
 * schema 版本号，导入时逐字段校验（见 jsonToForm）。两者都只搬 BirthFormState，不含排盘结果。
 */
export const BIRTH_FORM_JSON_VERSION = 1;

export interface BirthFormJson extends Record<string, unknown> {
  $schema: 'ziwei-doushu/birth-form';
  version: number;
  name: string;
  year: string;
  month: string;
  day: string;
  unknownTime: boolean;
  clockHour: string;
  clockMinute: string;
  province: string;
  city: string;
  longitude: number;
  gender: 'male' | 'female';
}

/** BirthFormState → 可直接 JSON.stringify 的普通对象 */
export function formToJson(form: BirthFormState): BirthFormJson {
  return {
    $schema: 'ziwei-doushu/birth-form',
    version: BIRTH_FORM_JSON_VERSION,
    name: form.name ?? '',
    year: form.year ?? '',
    month: form.month ?? '',
    day: form.day ?? '',
    unknownTime: !!form.unknownTime,
    clockHour: form.clockHour ?? '8',
    clockMinute: form.clockMinute ?? '0',
    province: form.province ?? '',
    city: form.city ?? '',
    longitude: typeof form.longitude === 'number' ? form.longitude : 120,
    gender: form.gender === 'female' ? 'female' : 'male',
  };
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** 只收 "8"、8、"08" 这类 1 到 4 位的整数写法；越界或带别的字符返回 null */
function intInRange(v: unknown, min: number, max: number): number | null {
  const text = typeof v === 'number' ? String(v) : typeof v === 'string' ? v.trim() : '';
  if (!/^\d{1,4}$/.test(text)) return null;
  const n = Number(text);
  return n >= min && n <= max ? n : null;
}

/** 导入校验：返回 null 表示不是本仓库的命盘文件、版本不兼容，或出生日期不正确。
 *
 *  文件可能手工改过，坏字段不能悄悄换成别的值，否则会排出一张看着正常的错盘
 *  （原先 clockHour 写成 '99'，日期会推后四天）：
 *   · 出生日期：缺了、越界或不存在（2 月 30 日），整份不收；
 *   · 出生时间：写坏了按「时辰不详」处理，由表单提示用户重选；
 *   · 出生地：只认内置城市表，经度取表里的；对不上就留空，不作校正。 */
export function jsonToForm(raw: unknown): BirthFormState | null {
  if (!isRecord(raw)) return null;
  if (raw.$schema !== 'ziwei-doushu/birth-form') return null;
  if (raw.version !== BIRTH_FORM_JSON_VERSION) return null;

  const year = intInRange(raw.year, BIRTH_YEAR_MIN, BIRTH_YEAR_MAX);
  const month = intInRange(raw.month, 1, 12);
  const day = intInRange(raw.day, 1, 31);
  if (year === null || month === null || day === null) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;

  const hour = intInRange(raw.clockHour, 0, 23);
  const minute = intInRange(raw.clockMinute, 0, 59);
  const timeOk = hour !== null && minute !== null;

  const city = PROVINCES.find(p => p.name === raw.province)?.cities.find(c => c.name === raw.city);

  return {
    name: typeof raw.name === 'string' ? raw.name.trim().slice(0, 40) : '',
    year: String(year),
    month: String(month),
    day: String(day),
    unknownTime: raw.unknownTime === true || !timeOk,
    clockHour: timeOk ? String(hour) : '8',
    clockMinute: timeOk ? String(minute) : '0',
    province: city ? String(raw.province) : '',
    city: city ? city.name : '',
    longitude: city ? city.longitude : 120,
    gender: raw.gender === 'female' ? 'female' : 'male',
  };
}

/** BirthFormState → URLSearchParams（用于分享链接） */
export function formToSearchParams(form: BirthFormState): URLSearchParams {
  const p = new URLSearchParams();
  if (form.name) p.set('n', form.name);
  p.set('y', form.year);
  p.set('m', form.month);
  p.set('d', form.day);
  if (form.unknownTime) {
    p.set('u', '1');
  } else {
    p.set('h', form.clockHour);
    p.set('mi', form.clockMinute);
  }
  if (form.province) p.set('p', form.province);
  if (form.city) p.set('c', form.city);
  if (form.longitude !== 120 && isValidLongitude(form.longitude)) p.set('lo', String(form.longitude));
  p.set('g', form.gender === 'male' ? 'm' : 'f');
  return p;
}

/** URLSearchParams → Partial<BirthFormState>，不完整时返回 null */
export function searchParamsToForm(params: URLSearchParams): Partial<BirthFormState> | null {
  const year = params.get('y');
  const month = params.get('m');
  const day = params.get('d');
  if (!year || !month || !day) return null;
  const rawLongitude = params.get('lo')?.trim();
  const longitude = rawLongitude ? Number(rawLongitude) : 120;
  return {
    name: params.get('n') || '',
    year,
    month,
    day,
    unknownTime: params.get('u') === '1',
    clockHour: params.get('h') || '8',
    clockMinute: params.get('mi') || '0',
    province: params.get('p') || '',
    city: params.get('c') || '',
    longitude: isValidLongitude(longitude) ? longitude : 120,
    gender: params.get('g') === 'f' ? 'female' : 'male',
  };
}
