/** 本包当前提供的指令名（插件按这个清单注册） */
export type MeltDirectiveName = 'loading' | 'limit' | 'lazyload';
export interface MeltLoadingState {
    /** 是否处于加载中；对象里省略时按 Element Plus 语义视为 true，显式 false 才关闭 */
    pending?: boolean;
    /** 文案，空串表示只显示 spinner；默认空，和 Element Plus 一致 */
    text?: string;
    /** true/省略显示内置 spinner，false 隐藏；字符串表示自定义 spinner 的 class（兼容 Element Plus） */
    spinner?: boolean | string;
    /** 遮罩底色；不传则交给 Element 主题或本包默认底色 */
    background?: string;
    /** 前景色（spinner 与文案），本包增强项 */
    color?: string;
    /** 无障碍名称，默认取 text，再退回“加载中” */
    ariaLabel?: string;
    /** 全屏遮罩，等价于 v-loading.fullscreen */
    fullscreen?: boolean;
    /** 挂到 body 上覆盖目标元素，等价于 v-loading.body */
    body?: boolean;
    /** 全屏时锁定页面滚动，等价于 v-loading.lock */
    lock?: boolean;
    /** 覆盖目标，兼容 Element Plus 的 target 选项 */
    target?: HTMLElement | string;
    /** 追加到遮罩上的自定义 class，兼容 element-loading-custom-class */
    customClass?: string;
    /** 自定义 SVG 内容，兼容 Element Plus 的 svg 选项 */
    svg?: string;
    /** 自定义 SVG viewBox，兼容 Element Plus 的 svgViewBox 选项 */
    svgViewBox?: string;
}
export type MeltLoadingValue = boolean | MeltLoadingState | null | undefined;
/** 归一化后的状态：默认实现与 adapter 共用同一份，避免两边各写一套默认值 */
export interface NormalizedLoadingState {
    pending: boolean;
    text: string;
    spinner: boolean;
    /** 自定义 spinner class；为空表示使用内置 spinner */
    spinnerClass: string;
    /** 自定义 SVG 内容；为空表示使用内置图标 */
    svg: string;
    svgViewBox: string;
    background: string;
    color: string;
    ariaLabel: string;
    fullscreen: boolean;
    body: boolean;
    lock: boolean;
    customClass: string;
    target: HTMLElement | string | null;
}
export interface MeltLoadingHandle {
    update?: (state: NormalizedLoadingState) => void;
    dispose: () => void;
}
/**
 * loading 的表现层适配器：只负责视觉。
 * `aria-busy`、容器定位与卸载清理仍由指令统一管理，避免宿主 adapter 漏掉无障碍属性。
 */
export type MeltLoadingAdapter = (element: HTMLElement, state: NormalizedLoadingState) => MeltLoadingHandle;
export interface MeltLimitOptions {
    /** 行数；1 走单行省略，大于 1 走 line-clamp */
    lines?: number;
    /** 文本容器最大宽度，例如 '12ch' / '100%'；只在需要时传 */
    maxWidth?: string;
}
export type MeltLimitValue = number | MeltLimitOptions | null | undefined;
export interface MeltLazyloadOptions {
    /** 真实图片地址；进入视口前不会写进 src */
    src: string;
    srcset?: string;
    sizes?: string;
    /** 自定义滚动根，默认 document */
    root?: Element | Document | null;
    rootMargin?: string;
    threshold?: number | number[];
    /** 占位图地址（通常是 dataURL）；只设置一次，不触发真实请求 */
    placeholder?: string;
    /** 加载失败后的兜底地址；只尝试一次，避免失败循环 */
    fallback?: string;
    onLoad?: (element: HTMLImageElement) => void;
    onError?: (element: HTMLImageElement, event?: Event) => void;
}
export type MeltLazyloadValue = string | MeltLazyloadOptions | null | undefined;
/** app 级默认值：目前只有格式化需要，后续能力沿用同一份 */
export interface MeltDefaults {
    locale?: string | string[];
    timeZone?: string;
}
