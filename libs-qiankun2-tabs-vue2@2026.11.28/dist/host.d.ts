import type { MicroAppRegistry, MicroAppRuntime, RouteQuery } from '@melt-js/libs-qiankun2-tabs-core';
import type { MicroTabController } from './controller';
import type { TabsManager } from './tab-router';
export interface MicroTabsBridgeOptions {
    tabsManager: TabsManager;
    controller: MicroTabController;
    runtime?: MicroAppRuntime;
    registry?: MicroAppRegistry;
    onRoutes?: (appName: string, routes: unknown) => void;
    logger?: (event: string, payload?: unknown) => void;
}
export interface MicroChildMessage {
    type: string;
    appName: string;
    title?: string;
    path?: string;
    routes?: unknown;
    to?: {
        path?: string;
        fullPath?: string;
        query?: RouteQuery;
        meta?: {
            title?: string;
        };
    };
}
/** Connect tab lifecycle and child messages without choosing a transport. */
export declare function installMicroTabsBridge(options: MicroTabsBridgeOptions): {
    handleMessage: (payload: MicroChildMessage) => Promise<void>;
    handleState(state: Record<string, unknown>): void;
    dispose(): void;
};
export interface TabsHostActions {
    onGlobalStateChange?: (handler: (state: Record<string, unknown>) => void, fireImmediately?: boolean) => unknown;
    offGlobalStateChange?: () => unknown;
}
export interface InstallTabsHostOptions extends MicroTabsBridgeOptions {
    /** 完全接管子应用 props 构造；默认合并 routerEvent、actions、parentRouter 与 extraProps */
    buildExtraProps?: (appName: string, route: unknown) => Record<string, unknown>;
    /** qiankun initGlobalState() 的返回值 */
    actions: TabsHostActions;
    /** 注入 qiankun loadMicroApp，主应用可在此附加 excludeAssetFilter 等参数 */
    loadApp: (app: any) => any;
    /** 下发给子应用的宿主路由 */
    parentRouter?: {
        push: (path: string) => unknown;
    };
    /** 额外的子应用 props，函数形式按应用/路由动态生成 */
    extraProps?: Record<string, unknown> | ((appName: string, route: unknown) => Record<string, unknown>);
    /** 是否接管 guard 拒绝的 unhandledrejection，默认 true */
    guardRejection?: boolean;
    window?: (Window & typeof globalThis) | undefined;
}
/**
 * 宿主侧一次性装配：保活运行时配置、页签桥接、globalState 订阅与 guard 拒绝兜底。
 * 返回注销函数；页签 UI 配置、标题推导与菜单联动仍留在主应用。
 */
export declare function installTabsHost(options: InstallTabsHostOptions): () => void;
