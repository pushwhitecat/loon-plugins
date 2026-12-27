# Loon Plugins

自维护的 Loon 原生去广告插件仓库（零外部脚本转换，自动部署至 Cloudflare Pages）。

| 插件 | 文件 | 说明 |
| :--- | :--- | :--- |
| 滴滴出行去广告 | `Didi_Remove_Ads.lpx` | 16 条规则 + 24 条原生 `jq` 重写 + 19 条 MITM（零 JS、含空值与年度横幅防护） |
| 懂车帝广告域名拦截 | `Dongchedi_Ad_Rules.lpx` | 4 条纯规则（零 MITM，不拦字节通用监控） |
| 通用广告SDK补强拦截 | `General_Ad_Supplement.lpx` | 41 条纯规则（零 MITM，配合 HTTPDNS/广告平台拦截器补漏） |
