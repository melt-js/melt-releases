import type { ReactNode } from 'react';
import type { RouteObject } from 'react-router-dom';
import type { MicroAppActionsBridge, MicroAppCache, MicroAppMenuRoute, MicroChildProps } from '@melt-js/libs-qiankun2-tabs-core';
import type { MicroPageRoute } from '@melt-js/libs-qiankun2-tabs-core/page-cache';
export interface ReactMicroAppContextValue {
    props: MicroChildProps;
    cache: MicroAppCache;
    actions: MicroAppActionsBridge;
}
/** 页面内读取宿主传来的 props 与当前页缓存。 */
export declare function useMicroAppContext(): ReactMicroAppContextValue;
export interface ReactMicroAppOptions {
    /** 微应用名，必须与主应用注册的 appName 一致 */
    appName: string;
    /** 路由身份与菜单来源；name 必须与 reactRoutes 的 route.id 对应 */
    routes: readonly MicroPageRoute[];
    /** 渲染用路由表；叶子路由请显式写 id，与 routes 的 name 一致 */
    reactRoutes: RouteObject[];
    root?: string;
    menu?: readonly MicroAppMenuRoute[];
    emptyPath?: string;
    /** 测试或自定义渲染器可替换 createRoot */
    createRoot?: (el: Element) => {
        render: (node: ReactNode) => void;
        unmount: () => void;
    };
}
/**
 * React 薄壳：react-router 6 没有 beforeEach/afterEach，这里用 router.subscribe
 * 把「状态变更 → 路由守卫」补齐，其余生命周期全部交给 core 控制器。
 */
export declare function createReactMicroApp(options: ReactMicroAppOptions): {
    update(props: MicroChildProps): Promise<void>;
    bootstrap: () => Promise<void>;
    mount: (props?: MicroChildProps) => Promise<void>;
    unmount: () => Promise<void>;
    cache: MicroAppCache;
    actions: {
        setActions(actions?: import("@melt-js/libs-qiankun2-tabs-core").MicroAppActions): void;
        setGlobalState(state: Record<string, unknown>): unknown;
        onGlobalStateChange(...args: unknown[]): unknown;
    };
};
