import { createMicroAppActions } from '@melt-js/libs-qiankun2-tabs-core';
import type { MicroAppActions, MicroAppCache, MicroAppMenuRoute, MicroChildProps, MicroChildRouter } from '@melt-js/libs-qiankun2-tabs-core';
import type { MicroPageRoute } from '@melt-js/libs-qiankun2-tabs-core/page-cache';
export type { MicroAppActions, MicroAppCache, MicroChildProps, MicroChildRouter, MicroChildRoute } from '@melt-js/libs-qiankun2-tabs-core';
export { createMicroAppActions };
/**
 * Vue 2 里没有 `createApp()` 返回的「应用实例」，最常见的宿主是 Vue 构造函数或根组件实例。
 * 这里定义 vue2 适配器必须提供的形状：`use` / `mount` / `config.globalProperties`。
 * 卸载优先用 `unmount`（Vue 3 风格适配器），没有就走 `$destroy`（Vue 2 根实例）。
 */
export interface MicroChildApp {
    config: {
        globalProperties: Record<string, any>;
    };
    provide?: (key: string | symbol, value: unknown) => unknown;
    use: (plugin: any) => unknown;
    mount: (el: Element | string) => unknown;
    unmount?: () => void;
    $destroy?: () => void;
}
export declare function createMicroAppCache(routes: readonly MicroPageRoute[]): MicroAppCache;
export declare function useMicroAppCache(): MicroAppCache;
export interface MicroAppLifecyclesOptions {
    appName: string;
    routes: readonly MicroPageRoute[];
    root?: string;
    createRouter: () => MicroChildRouter;
    /** Return a configured Vue app; router/cache are installed by this adapter. */
    createApp: (props: MicroChildProps) => MicroChildApp;
    cache?: MicroAppCache;
    actions?: ReturnType<typeof createMicroAppActions>;
    menu?: readonly MicroAppMenuRoute[];
    emptyPath?: string;
}
export interface Vue2MicroAppOptions {
    /** 微应用名，同时作为页签与注册表的身份 */
    appName: string;
    /** Vue 2 构造函数 */
    Vue: any;
    /** vue-router 3 构造函数 */
    VueRouter: any;
    /** 根组件，原模板里通常叫 App */
    App: any;
    routes: readonly MicroPageRoute[];
    root?: string;
    menu?: readonly MicroAppMenuRoute[];
    emptyPath?: string;
    cache?: MicroAppCache;
    actions?: ReturnType<typeof createMicroAppActions>;
    /** 托管时用 abstract，独立运行时用 hash；默认按 window.__POWERED_BY_QIANKUN__ 判断 */
    mode?: 'auto' | 'hash' | 'abstract';
}
/**
 * Vue 2 子应用的完整接入：把 vue-router 3 适配、Vue 2 实例壳、路由上报与页面缓存
 * 全部收敛在库里，模板只需传 Vue / VueRouter / App / routes。
 * 返回值与 Vue 3 版同形，直接导出为 qiankun 生命周期即可。
 */
export declare function createVue2MicroApp(options: Vue2MicroAppOptions): {
    bootstrap: () => Promise<void>;
    mount: (props?: MicroChildProps) => Promise<void>;
    update: (props: MicroChildProps) => Promise<void>;
    unmount: () => Promise<void>;
    cache: MicroAppCache;
    actions: {
        setActions(actions?: MicroAppActions): void;
        setGlobalState(state: Record<string, unknown>): unknown;
        onGlobalStateChange(...args: unknown[]): unknown;
    };
};
/**
 * Vue 2 薄壳：只负责建路由与应用实例，路由上报、缓存与 update 分支由 core 的控制器统一实现。
 */
export declare function createMicroAppLifecycles(options: MicroAppLifecyclesOptions): {
    bootstrap: () => Promise<void>;
    mount: (props?: MicroChildProps) => Promise<void>;
    update: (props: MicroChildProps) => Promise<void>;
    unmount: () => Promise<void>;
    cache: MicroAppCache;
    actions: {
        setActions(actions?: MicroAppActions): void;
        setGlobalState(state: Record<string, unknown>): unknown;
        onGlobalStateChange(...args: unknown[]): unknown;
    };
};
