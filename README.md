# Loon Plugins

自维护的 Loon 原生去广告插件仓库（零外部脚本转换，托管于 GitHub + Cloudflare Workers Static Assets，`git push` 到 `main` 自动部署）。

## 插件订阅链接（Cloudflare 优先）

| 插件 | Cloudflare 链接（推荐，推送自动更新） | GitHub Raw 备用链接 | 说明 |
| :--- | :--- | :--- | :--- |
| 滴滴出行去广告 | `https://loon-plugins.xiaoxiao010815.workers.dev/Didi_Remove_Ads.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/Didi_Remove_Ads.lpx` | 16 条规则 + 24 条原生 `jq` 重写 + 19 条 MITM（零 JS、含空值与年度横幅防护） |
| 懂车帝广告域名拦截 | `https://loon-plugins.xiaoxiao010815.workers.dev/Dongchedi_Ad_Rules.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/Dongchedi_Ad_Rules.lpx` | 6 条纯规则（实测 4 域 + 合并奶思 2 域，零 MITM，不拦字节通用监控） |
| 通用广告SDK补强拦截 | `https://loon-plugins.xiaoxiao010815.workers.dev/General_Ad_Supplement.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/General_Ad_Supplement.lpx` | 61 条纯规则（零 MITM，补漏广告域、阿里 AMDC/HTTPDNS 绕过及 MITM 核心域 QUIC 降级） |
| 携程去广告 | `https://loon-plugins.xiaoxiao010815.workers.dev/Ctrip_Remove_Ads.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/Ctrip_Remove_Ads.lpx` | 携程广告域纯规则拦截（零 MITM，规避新版 8.47+ 图片加载异常） |
| 中国移动去广告 | `https://loon-plugins.xiaoxiao010815.workers.dev/CMCC_Remove_Ads.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/CMCC_Remove_Ads.lpx` | 转换自 Tag36 v1.3.4 纯净化版（不含签到），内置 App 净化设置页 |
| 中国电信去广告 | `https://loon-plugins.xiaoxiao010815.workers.dev/ChinaTelecom_Remove_Ads.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/ChinaTelecom_Remove_Ads.lpx` | 转换自奶思中国电信模块，拦截 21cn 广告域/IP 与开屏动画 |
| 中国联通去广告 | `https://loon-plugins.xiaoxiao010815.workers.dev/ChinaUnicom_Remove_Ads.lpx` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/ChinaUnicom_Remove_Ads.lpx` | 转换自 Tag36 v1.3.2 纯净化版（不含签到），内置 App 净化设置页 |

## Surge 原生模块

| 模块 | Cloudflare 链接（推荐，推送自动更新） | GitHub Raw 备用链接 | 说明 |
| :--- | :--- | :--- | :--- |
| 滴滴出行去广告 | `https://loon-plugins.xiaoxiao010815.workers.dev/Didi_Remove_Ads.sgmodule` | `https://raw.githubusercontent.com/pushwhitecat/loon-plugins/main/Didi_Remove_Ads.sgmodule` | 与 Loon 版 1:1 等价：16 条规则 + 8 条 Map Local + 7 组 JS 响应净化（对应 16 路接口）+ 19 条 MITM |
