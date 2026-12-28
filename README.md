# Loon Plugins

自维护的 Loon 原生去广告插件仓库（零外部脚本转换，托管于 GitHub + Cloudflare Workers Static Assets，`git push` 到 `main` 自动部署）。

## 插件订阅链接（Cloudflare 优先）

| 插件 | Cloudflare 链接（推荐，推送自动更新） | GitHub Raw 备用链接 | 说明 |
| :--- | :--- | :--- | :--- |
| 滴滴出行去广告 | `https://loon-plugins.xiaoxiao010815.workers.dev/Didi_Remove_Ads.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/Didi_Remove_Ads.lpx` | 16 条规则 + 24 条原生 `jq` 重写 + 19 条 MITM（零 JS、含空值与年度横幅防护） |
| 懂车帝广告域名拦截 | `https://loon-plugins.xiaoxiao010815.workers.dev/Dongchedi_Ad_Rules.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/Dongchedi_Ad_Rules.lpx` | 4 条纯规则（零 MITM，不拦字节通用监控） |
| 通用广告SDK补强拦截 | `https://loon-plugins.xiaoxiao010815.workers.dev/General_Ad_Supplement.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/General_Ad_Supplement.lpx` | 61 条纯规则（零 MITM，补漏广告域、阿里 AMDC/HTTPDNS 绕过及 MITM 核心域 QUIC 降级） |
