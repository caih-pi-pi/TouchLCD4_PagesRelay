# TouchLCD4 的 Pages 入口

适用于当前网络能直连 `pages.dev`，但访问原 Worker 的 `workers.dev` 地址超时的情况。Pages 提供烧录网页和设备入口，MQTT 状态、密钥和素材仍由现有 Worker 和 R2 提供。Service Binding 在 Cloudflare 内部转发 `/mqtt` 和 `/api/*`。

## 从 GitHub 部署

1. 把整个 `TouchLCD4_PagesRelay` 文件夹放到原 GitHub 仓库根目录，提交到生产分支。
2. 在现有 Worker 的同一个 Cloudflare 账户里打开 **Workers 和 Pages → 创建应用**，选择 **Pages → 连接 Git**，选这个 GitHub 仓库。
3. 新 Pages 项目名称填 `touchlcd4-panel-relay`。如名称已被占用，填另一个可用名称并同步改本目录 `wrangler.jsonc` 的 `name`。
4. 生产分支选 `main` 或实际主分支。框架预设选 **无**，根目录填 `TouchLCD4_PagesRelay`，构建命令留空，输出目录填 `public`。
5. 部署后打开 `https://你的项目名.pages.dev/api/health`。看到 `{"ready":true}` 说明 Pages 已经连通 Worker。若报绑定错误，在 Pages 项目 **设置 → 绑定** 核对 `TOUCHLCD4` 指向 `touchlcd4-cloudflare-github`。
6. 用桌面 Chrome 或 Edge 打开新的 `pages.dev` 首页，连接开发板串口。在 **云端 → USB 首次配网** 写入设置。网页会使用当前 `pages.dev` 域名生成 MQTT 地址。网页的操作密钥使用原 Worker 的 `OPERATOR_KEY`。

Pages 配置自带生产 Service Binding。Worker 里的运行时 Secret 和私有 R2 供同一个后端使用。

[Pages 项目配置](https://developers.cloudflare.com/pages/functions/wrangler-configuration/) · [Service Binding](https://developers.cloudflare.com/pages/functions/bindings/#service-bindings)
