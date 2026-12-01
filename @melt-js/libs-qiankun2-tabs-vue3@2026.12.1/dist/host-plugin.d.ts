import type { App } from 'vue';
import { createTabsManager } from './tab-router/composables/use-tabs-manager';
import type { InstallTabsHostOptions } from './host';
type TabsManagerOptions = Parameters<typeof createTabsManager>[0];
export interface QiankunTabsHostOptions extends Omit<InstallTabsHostOptions, 'tabsManager'> {
    /** 页签管理器配置：视图注册表、storage、render、guards 等业务数据 */
    tabs?: TabsManagerOptions;
    /** 已创建的管理器；传入时不再重复创建，便于主应用先注册 hooks */
    manager?: ReturnType<typeof createTabsManager>;
}
/**
 * 宿主侧唯一入口：一次安装完成页签管理器、qiankun 桥接与 globalState 订阅。
 * 主应用不再各写一份 createTabsManager + installTabsHost 装配；卸载时自动注销。
 */
export declare function createQiankunTabsHost(options: QiankunTabsHostOptions): {
    readonly installed: boolean;
    install(app: App): void;
    /** 页面编排（openTab 等）需要时取管理器；未安装直接报错，避免静默拿到 undefined */
    getTabsManager(): import("./tab-router").TabsManager;
    dispose(): void;
};
export {};
