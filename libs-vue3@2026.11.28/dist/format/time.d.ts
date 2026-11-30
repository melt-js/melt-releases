import type { MeltDefaults } from '../types';
export type DateTimeStyle = 'full' | 'long' | 'medium' | 'short';
export type NumericStyle = 'numeric' | '2-digit';
export interface FormatTimeOptions {
    locale?: string | string[];
    timeZone?: string;
    /** 数字输入的单位的解释，默认 'ms' */
    unit?: 'ms' | 's';
    dateStyle?: DateTimeStyle;
    timeStyle?: DateTimeStyle;
    year?: NumericStyle;
    month?: NumericStyle;
    day?: NumericStyle;
    hour?: NumericStyle;
    minute?: NumericStyle;
    second?: NumericStyle;
    hour12?: boolean;
    /** 非法输入时的返回值，默认 '—' */
    fallback?: string;
    onInvalid?: (input: unknown, reason: 'empty' | 'unparsable' | 'invalid-date') => void;
}
/**
 * 格式化时间为本地化文本。
 * 纯函数：不读写 DOM、不缓存业务状态，同一个输入在任何运行时都得到同一结果（取决于 ICU）。
 */
export declare function formatTime(input: number | string | Date | null | undefined, options?: FormatTimeOptions & MeltDefaults): string;
