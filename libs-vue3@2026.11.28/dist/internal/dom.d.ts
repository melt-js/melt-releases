/** 一条内联样式的原始值（空串表示原本没有设置） */
export type StyleSnapshot = Map<string, string>;
/** 记录属性原始值；恢复时据此判断是否仍然是本能力写入的值 */
export declare function snapshotStyles(el: HTMLElement, props: readonly string[]): StyleSnapshot;
/**
 * 还原内联样式。
 *
 * `applied` 是本能力最后一次写入的值：宿主在此期间改过同一个属性就不还原，
 * 否则会把别人的新设置覆盖回旧值。
 */
export declare function restoreStyles(el: HTMLElement, snapshot: StyleSnapshot, applied: StyleSnapshot): void;
/** 写内联样式并登记写入值 */
export declare function applyStyles(el: HTMLElement, styles: Record<string, string>, applied: StyleSnapshot): void;
/**
 * 注入一份共享样式（目前只有 spinner 的 keyframes）。
 * 全程只在客户端调用；SSR 里 document 不存在时直接跳过。
 */
export declare function ensureStyleSheet(id: string, css: string): void;
/** 只在开发期需要看的一次性提示；不抛错，不影响业务渲染 */
export declare function warnOnce(message: string, onWarn?: (message: string) => void): void;
