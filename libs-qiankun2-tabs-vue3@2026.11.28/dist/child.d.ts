import type { App } from 'vue';
import { createMicroAppActions } from '@melt-js/libs-qiankun2-tabs-core';
import type { MicroAppCache, MicroAppMenuRoute, MicroChildProps, MicroChildRouter } from '@melt-js/libs-qiankun2-tabs-core';
import type { MicroPageRoute } from '@melt-js/libs-qiankun2-tabs-core/page-cache';
export type { MicroAppActions, MicroAppCache, MicroChildProps, MicroChildRoute, MicroChildRouter } from '@melt-js/libs-qiankun2-tabs-core';
export { createMicroAppActions };
export declare function createMicroAppCache(routes: readonly MicroPageRoute[]): MicroAppCache;
export declare function useMicroAppCache(): MicroAppCache;
export interface MicroAppLifecyclesOptions {
    appName: string;
    routes: readonly MicroPageRoute[];
    root?: string;
    createRouter: () => MicroChildRouter;
    /** Return a configured Vue app; router/cache are installed by this adapter. */
    createApp: (props: MicroChildProps) => App;
    cache?: MicroAppCache;
    actions?: ReturnType<typeof createMicroAppActions>;
    menu?: readonly MicroAppMenuRoute[];
    emptyPath?: string;
}
/**
 * Vue 3 薄壳：只负责建路由与应用实例，路由上报、缓存与 update 分支由 core 的控制器统一实现。
 */
export declare function createMicroAppLifecycles(options: MicroAppLifecyclesOptions): {
    bootstrap: () => Promise<void>;
    mount: (props?: MicroChildProps) => Promise<void>;
    update: (props: MicroChildProps) => Promise<void>;
    unmount: () => Promise<void>;
    cache: MicroAppCache;
    actions: {
        setActions(actions?: import("@melt-js/libs-qiankun2-tabs-core").MicroAppActions): void;
        setGlobalState(state: Record<string, unknown>): unknown;
        onGlobalStateChange(...args: unknown[]): unknown;
    };
};
