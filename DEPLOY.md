# 将 hmzz.site 部署到 GitHub Pages

网站由 GitHub 用户站点仓库 `hmzz804/hmzz804.github.io` 的 `main` 分支发布。

## 仓库配置

仓库根目录的 `CNAME` 文件内容必须为：

```text
hmzz.site
```

提交并推送到 `main` 后，GitHub Pages 会自动将自定义域名设置为 `hmzz.site`。

## 阿里云 DNS

在阿里云“云解析 DNS”中为 `hmzz.site` 配置：

| 记录类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `hmzz804.github.io` |

DNS 生效后，`hmzz.site` 与 `www.hmzz.site` 均由 GitHub Pages 接收。GitHub Pages 会将其中一个域名规范化跳转到仓库配置的主域名 `hmzz.site`。

## HTTPS

进入 GitHub 仓库的 `Settings > Pages`：

1. 确认 `Custom domain` 显示 `hmzz.site` 且 DNS 检查成功。
2. 等待 GitHub 签发证书。
3. 勾选 `Enforce HTTPS`。

证书签发通常晚于 DNS 生效。在 GitHub 显示证书可用前，不要反复删除和重新添加自定义域名。

## 旧域名

`hmzz.fun` 不应继续指向同一个 GitHub Pages 仓库，否则可能触发域名校验或证书冲突。建议保留该域名，并通过支持 HTTPS 的跳转服务将它永久重定向到 `https://hmzz.site`。

## 发布更新

```powershell
git add .
git commit -m "Update site"
git push origin main
```

推送后等待 GitHub Pages 部署完成，再检查：

- `https://hmzz.site/`
- `https://www.hmzz.site/`
- `https://hmzz.site/404.html`
