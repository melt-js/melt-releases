import type { ComputedRef } from "vue";
import type { InjectionKey } from "./vue2-compat";
import { Tab } from "../tabs/tab";
export declare const STORAGE_TABS_KEY = "tabs";
export declare const INJECT_ACTIVE_TAB_KEY: InjectionKey<ComputedRef<Tab | undefined>>;
export declare const INJECT_CURRENT_TAB_KEY: InjectionKey<ComputedRef<Tab | undefined>>;
