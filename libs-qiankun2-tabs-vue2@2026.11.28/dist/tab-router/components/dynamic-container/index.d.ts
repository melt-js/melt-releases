import type { CreateElement } from "vue";
/**
 * Vue 2 版动态容器。
 *
 * 与 Vue 3 版的差异：
 * - render 函数由 setup 返回，签名是 `(h) => VNode`，VNode 由 `h` 构建；
 *   `h(tag, data, children)` 的 children 是数组，组件 props 放在 `data.props`，
 *   事件放在 `data.on`。
 * - Vue 2 没有 `KeepAlive` / `Transition` 导出，用内置组件名 `'keep-alive'` / `'transition'`。
 * - viewLayer 的 DOM 引用在 mounted/updated 里从 `$el` 上查一下写回 ref。
 */
declare const _default: import("vue").DefineComponent<{}, (h: CreateElement) => import("vue").VNode, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, Readonly<import("vue").ExtractPropTypes<{}>>, {}>;
export default _default;
