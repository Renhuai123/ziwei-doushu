import type { BirthFormState } from '@/components/BirthForm';
import type { BirthInfo } from './types';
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
 * schema 版本号，导入时逐字段校验。两者都只搬 BirthFormState，不含排盘结果。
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

function asString(v: unknown, fallback: string): string {
  return typeof v === 'string' ? v : fallback;
}

/** 导入校验：返回 null 表示不是本仓库的命盘文件或版本不兼容。
 *  字段级问题不整体拒绝，而是回退到默认值——这样手工编辑过、缺了一两个字段
 *  的文件仍能导入，由 BirthForm 自身的日期校验兜底。 */
export function jsonToForm(raw: unknown): Partial<BirthFormState> | null {
  if (!isRecord(raw)) return null;
  if (raw.$schema !== 'ziwei-doushu/birth-form') return null;
  if (raw.version !== BIRTH_FORM_JSON_VERSION) return null;
  const gender = raw.gender === 'female' ? 'female' : 'male';
  const longitude = typeof raw.longitude === 'number' && isValidLongitude(raw.longitude) ? raw.longitude : 120;
  return {
    name: asString(raw.name, ''),
    year: asString(raw.year, ''),
    month: asString(raw.month, '1'),
    day: asString(raw.day, '1'),
    unknownTime: raw.unknownTime === true,
    clockHour: asString(raw.clockHour, '8'),
    clockMinute: asString(raw.clockMinute, '0'),
    province: asString(raw.province, ''),
    city: asString(raw.city, ''),
    longitude,
    gender,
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
