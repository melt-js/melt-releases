import type { TabsVirtualOptions } from "../../types";
import type { ShellAdapter } from "@melt-js/libs-shell-tabs-vue3";
type TabsType = "text" | "line" | "card" | "rounded" | "capsule";
type __VLS_Props = {
    /** 外层已经建过 adapter 就传进来，省一次 hooks 订阅；不传这里自建一个 */
    adapter?: ShellAdapter;
    type?: TabsType;
    showIcon?: boolean;
    defaultIcon?: string;
    /** 标签标题最大显示长度 */
    titleMaxLength?: number;
    /** 是否启用拖拽排序 */
    draggable?: boolean;
    /** 内置标签栏虚拟滚动配置 */
    virtual?: TabsVirtualOptions;
    /** 隐藏首页标签（预览模式下使用） */
    hideFirst?: boolean;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    type: TabsType;
    draggable: boolean;
    showIcon: boolean;
    virtual: TabsVirtualOptions;
    hideFirst: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
