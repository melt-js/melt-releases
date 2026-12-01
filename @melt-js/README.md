# Melt portable releases — 2026-12

本目录保存已构建的远程组件与浏览器库。每个子目录固定一个包版本（npm 全名加版本，如 @melt-js/comps-vue3@2026.12.1），校验信息见同目录 manifest.json。

1. 下载本分支 ZIP 并解压。
2. 将解压得到的 `@melt-js/` 目录整体复制到项目 public/ 根目录，即形成 public/@melt-js/包名@版本/...；不要把外层 melt-releases-2026-12/ 复制进去。README.md 与 manifest.json 只是说明和校验清单，一并带入 public/ 不影响运行。跨包依赖也需一起复制，推荐初次使用完整复制全部 56 个版本目录。
3. 启动项目 HTTP 服务，HEL 元数据使用同源根路径，例如 /@melt-js/comps-vue3@2026.12.1/hel_dist/hel-meta.json。ESM/UMD 用法见各产物目录 cdn/example-esm.html 和 example-umd.html（存在时）。

目录名与 npm 全名一致（@scope/包名@版本），构建按站点根路径内 /@melt-js/<包>@<版本> 生成。额外部署前缀需要重建；不支持直接 file:// 打开。Vue 2、Vue 3、React 等框架由宿主按各包协议提供；示例会访问固定版本第三方 CDN，需要联网。业务 API、在线地图、AI 服务等外部服务仍需按具体组件配置。这不是全部第三方依赖的离线镜像。

Pro 系列按当前已有能力发布，部分组件尚未完善。此批次不要求 Pro 占位完整性验收，不代表所有 Pro 功能已完成。

每个版本目录附 LICENSE 与 THIRD-PARTY-NOTICES.md，请遵守对应许可。仓库只分发运行产物，不包含组件实现源码、source map 或本地环境配置。
