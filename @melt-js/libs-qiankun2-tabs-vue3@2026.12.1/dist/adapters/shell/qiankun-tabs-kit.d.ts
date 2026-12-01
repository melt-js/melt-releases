import type { TabsManager } from "../../tab-router/tabs";
import type { ShellTabsKitPort } from "@melt-js/libs-shell-tabs-vue3";
/**
 * qiankun TabsManager -> 页签条口子（`ShellTabsKitPort`）。
 *
 * 契约意图覆盖不到的四件事在这里落地：detach 预览、关闭预览、全部刷新、外部打开。
 * wujie 侧不实现这个 port，于是同一套 UI 上这些入口自动消失——这就是「留口子」的意义。
 */
export declare function bindQiankunTabsKit(manager: TabsManager): ShellTabsKitPort;
