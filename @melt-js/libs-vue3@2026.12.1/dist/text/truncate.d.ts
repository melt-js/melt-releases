export interface TruncateOptions {
    /** 结果的最大字素数，含省略号 */
    maxLength: number;
    /** 省略号，默认 '…' */
    ellipsis?: string;
    /** 走 Intl.Segmenter；显式 false 时退化为码点切分，仅用于对比与降级 */
    grapheme?: boolean;
}
/**
 * 截断文本。
 * 长度按字素计算；恰好不超长时原样返回，不做无意义改写。
 */
export declare function truncateText(text: string, options: TruncateOptions | number): string;
