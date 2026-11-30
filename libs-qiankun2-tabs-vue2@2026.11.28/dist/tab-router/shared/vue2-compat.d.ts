import type { Ref } from 'vue';
export type Component = any;
export type AsyncComponentLoader<_C = any> = () => Promise<any>;
export type AsyncComponentOptions = Record<string, any>;
export type TransitionProps = Record<string, any>;
export type MaybeRefOrGetter<T> = T | Ref<T> | (() => T);
/** Vue 2 的注入 key 就是 symbol / string，没有 Vue 3 的编译期标记。 */
export type InjectionKey<_T = unknown> = string | symbol;
/** Vue 2 的 app 实例（Vue 构造函数产出的根实例）最小结构。 */
export interface App {
    provide: (key: string | symbol, value: unknown) => App;
    use: (plugin: any) => App;
    mount?: (el: Element | string) => any;
    unmount?: () => void;
    $root?: App;
    $el?: Element;
    [key: string]: any;
}
export declare function toValue<T>(source: MaybeRefOrGetter<T>): T;
/**
 * Vue 2.7 没有 this API。Vue 2 的 `inject()` 在组件外调用只会打印告警、
 * 返回 undefined，所以这里恒返回 true，由调用方按「可能拿不到」处理。
 */
export declare function hasInjectionContext(): boolean;
