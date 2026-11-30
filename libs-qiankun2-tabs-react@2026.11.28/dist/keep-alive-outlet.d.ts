import type { MicroAppCache } from '@melt-js/libs-qiankun2-tabs-core';
interface Props {
    cache: MicroAppCache;
    subscribe: (listener: () => void) => () => void;
    getRevision: () => number;
}
export declare function KeepAliveOutlet({ cache, subscribe, getRevision }: Props): import("react").JSX.Element[];
export {};
