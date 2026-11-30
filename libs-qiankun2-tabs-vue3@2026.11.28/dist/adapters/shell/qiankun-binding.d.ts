import type { ShallowRef } from "vue";
import type { Tab } from "../../tab-router/tabs/tab";
import type { TabsManager } from "../../tab-router/tabs";
import type { ShellManagerPort, ShellTab } from "@melt-js/libs-shell-tabs-vue3";
/**
 * 引擎 Tab -> 契约 ShellTab 的唯一投影。
 *
 * 抽成模块级是为了让「页签条（kit）」和「页签宿主（manager port）」共用一份映射，
 * 不要再各写一份——两份映射迟早会因为 `_noClose` / `_noDrag` 这种反向字段翻车。
 */
export declare function projectQiankunTab(tab: Partial<Tab>): ShellTab;
export interface QiankunStateTicker {
    /** 变更版本号：computed 里读它建立依赖，hooks 一响就重算 */
    tick: ShallowRef<number>;
    /** 引擎不发 hook 的操作（moveTab 这类只重排数组）由调用方手动 bump */
    bump: () => void;
}
/**
 * 状态订阅必须同时满足两件事：读到「当前真值」+ 变了能通知。
 *
 * 只读 `getReactiveManager()` 不满足第二条：引擎内部用 raw 实例直接改字段
 * （`this._tabs = ...`），Vue 的 reactive 代理收不到 set 通知，于是 computed
 * 首次求值之后永远返回旧快照——表现就是壳层快照 tabs 一直 0，而引擎里明明有页签
 * （旧版被 vben 自己的 tabbar store 掩盖，换成 adapter 数据源后才暴露）。
 *
 * 所以：真值直接读 raw manager 的 getter，变更靠引擎 hooks 打版本号驱动重算。
 */
export declare function createQiankunStateTicker(manager: TabsManager): QiankunStateTicker;
/**
 * qiankun TabsManager -> 中立 ShellManagerPort。
 *
 * 薄绑定：只做引擎 Tab 的契约投影与方法名映射，不持有额外状态。
 */
export declare function bindQiankunManager(manager: TabsManager): ShellManagerPort;
