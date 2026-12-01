import type { Directive, Plugin } from 'vue';
import { type FormatTimeOptions } from './format/time';
import type { MeltDefaults, MeltDirectiveName, MeltLoadingAdapter, MeltLoadingValue } from './types';
export interface MeltAdapters {
    loading?: MeltLoadingAdapter;
}
export interface CreateMeltDirectivesOptions {
    /** 注册前缀，默认空串（直接注册 loading / limit / lazyload）；需要隔离时可传 'melt' */
    prefix?: string;
    /** 只注册这些指令；省略表示当前支持的全集 */
    include?: MeltDirectiveName[];
    /**
     * 宿主已经注册 loading 时是否用本包实现覆盖，默认 true。
     * v-loading 已按 Element Plus 的常用选项/修饰符做兼容；不想接管可传 false 保留宿主实现。
     */
    overrideLoading?: boolean;
    adapters?: MeltAdapters;
    defaults?: MeltDefaults;
    /** 诊断回调，默认 console.warn（同一句只报一次） */
    onDiagnostic?: (message: string) => void;
}
export interface MeltBehavior {
    plugin: Plugin;
    /** 未加前缀的原始指令，供局部注册或组合使用 */
    directives: Record<MeltDirectiveName, Directive>;
    /** 已合并 app 级 defaults 的格式化函数 */
    formatTime: (input: number | string | Date | null | undefined, options?: FormatTimeOptions) => string;
}
export declare function createMeltDirectives(options?: CreateMeltDirectivesOptions): MeltBehavior;
export type { MeltLoadingValue };
