import type { Directive } from 'vue';
import type { MeltLoadingAdapter, MeltLoadingValue } from '../types';
/**
 * 创建 loading 指令。
 * 每个 app 通过 createMeltDirectives 拿到的实例各自持有 adapter，不共享全局单例。
 */
export declare function createLoadingDirective(options?: {
    adapter?: MeltLoadingAdapter;
    onWarn?: (message: string) => void;
    /** auto 默认跟随页面上的 Element 主题；测试或特殊宿主可显式指定 */
    skin?: 'auto' | 'element' | 'melt';
}): Directive<HTMLElement, MeltLoadingValue>;
/** 默认实现：宿主没有自定义 adapter 时使用 */
export declare const meltLoading: Directive<HTMLElement, MeltLoadingValue>;
