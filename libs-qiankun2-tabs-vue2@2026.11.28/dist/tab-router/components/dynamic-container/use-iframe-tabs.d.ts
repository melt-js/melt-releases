import type { CreateElement } from "vue";
import type { TabsManager } from "../../tabs/tabs-manager";
import type { ITabsManagerOptions } from "../../types";
export declare function useIframeTabs(tabsManager: TabsManager, managerOptions: ITabsManagerOptions | null): {
    activeCachedIframeTabId: import("vue").ComputedRef<string | undefined>;
    cachedIframeRender: (h: CreateElement) => import("vue").VNode;
    getIframeRenderKey: (tabId: string) => string;
    hasActiveCachedIframe: import("vue").ComputedRef<boolean>;
    hasCachedIframeTabs: import("vue").ComputedRef<boolean>;
    renderIframe: (currentTab: import("../..").Tab, h: CreateElement) => import("vue").VNode;
};
