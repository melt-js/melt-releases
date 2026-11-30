import type { App, Component, InjectionKey } from "../shared/vue2-compat";
import type { ITabsManagerOptions, TabViewMeta } from "../types";
import type { TabsManager } from "./tabs-manager";
export declare const TABS_MANAGER_KEY: InjectionKey<TabsManager>;
export declare function setCurrentTabsManager(tabsManager: TabsManager | undefined): void;
export declare function clearCurrentTabsManager(tabsManager: TabsManager | undefined): void;
export declare function getCurrentTabsManager(): TabsManager | undefined;
export declare class TabsSharedContext {
    private readonly options;
    private app;
    private registered;
    private componentMap;
    private viewMetaPathMap;
    constructor(options: ITabsManagerOptions);
    get modules(): Record<string, any> | Record<string, () => Promise<Component>>;
    get source(): Partial<import("../shared/vue2-compat").AsyncComponentOptions> | undefined;
    get registerTabPaths(): string[];
    get viewMeta(): TabViewMeta[];
    bindApp(app: App): this;
    registerModules(): void;
    resolveComponent(viewId: string): any;
    getViewMeta(viewUrl: string | undefined): TabViewMeta | undefined;
    getViewMetaPath(viewUrl: string | undefined): TabViewMeta[];
    private indexViewMeta;
    private transformModules;
    private createComponent;
    private appComponentExists;
}
export declare function provideTabsManager(app: App, tabsManager: TabsManager): TabsManager;
