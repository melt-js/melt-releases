import { type ShellAdapter, type ShellAdapterOptions } from "@melt-js/libs-shell-tabs-vue3";
import type { TabsManager } from "../../tab-router/tabs";
/** qiankun 侧装配选项：manager 是引擎 TabsManager，其余与中立契约一致 */
export type QiankunShellAdapterOptions = Omit<ShellAdapterOptions, "manager"> & {
    manager: TabsManager;
};
/**
 * qiankun 版 createShellAdapter：先把引擎 manager 绑定成中立端口，
 * 再交给中立适配器，调用方用法保持不变。
 */
export declare function createShellAdapter(options: QiankunShellAdapterOptions): ShellAdapter;
