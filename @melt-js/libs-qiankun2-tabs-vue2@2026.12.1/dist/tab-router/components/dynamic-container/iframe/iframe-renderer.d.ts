import type { CreateElement } from "vue";
import type { Tab } from "../../../tabs/tab";
import type { TabsManager } from "../../../tabs/tabs-manager";
import type { ITabsManagerOptions } from "../../../types";
import type { IframeMessageDispatcher } from "./iframe-message-dispatcher";
import type { IframeTabRegistry } from "./iframe-tab-registry";
import type { IframeControllerStyleManager } from "./iframe-controller-style";
/**
 * Vue 2 版 iframe 渲染器：renderer 不再返回 VNode（Vue 2 的 h 只能由组件 render 提供），
 * 而是返回一个「拿着 h 才能构建 VNode」的函数，由 dynamic-container 在 render 时传入 h。
 */
export declare function createIframeRenderer(tabsManager: TabsManager, managerOptions: ITabsManagerOptions | null, iframeRegistry: IframeTabRegistry, iframeDispatcher: IframeMessageDispatcher, styleManager: IframeControllerStyleManager): {
    renderCachedIframeLayer: (cachedIframeTabs: Tab[], activeCachedIframeTabId: string | undefined, h: CreateElement) => import("vue").VNode;
    renderIframe: (currentTab: Tab, h: CreateElement) => import("vue").VNode;
};
