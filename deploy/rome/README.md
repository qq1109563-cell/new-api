# New API + 罗马界面：安装与更新

基于 [QuantumNous/new-api](https://github.com/QuantumNous/new-api)（AGPL-3.0，附加条款见根目录 `NOTICE`），只改了网页界面。图片授权限制见 [`web/public/rome/README.md`](../../web/public/rome/README.md)。

## 安装

镜像 `ghcr.io/qq1109563-cell/new-api-rome` 只有 x86-64（amd64）版。在新服务器的空目录里执行：

```bash
curl -fsSLO https://raw.githubusercontent.com/qq1109563-cell/new-api/main/deploy/rome/docker-compose.yml
(umask 077; echo "SESSION_SECRET=$(openssl rand -hex 32)" > .env)
docker compose up -d
```

默认只监听本机 3000 端口。**先建好管理员再对外开放**，否则别人可能抢先注册成管理员。之后用 nginx 或 Caddy 反向代理到 `127.0.0.1:3000`，并在 `.env` 里加上：

```
SESSION_COOKIE_SECURE=true
SESSION_COOKIE_TRUSTED_URL=https://你的域名
```

## 更新

先停掉并备份 `data` 目录，再执行 `docker compose pull && docker compose up -d`。要退回，把镜像的 `latest` 改成旧版本号，并恢复备份。

## 怎么跟进官方更新

`.github/workflows/rome-image.yml` 每天检查官方新版本，把 `feat/ui` 分支的界面合进去，自动打包、测试、发布。冲突或测试没过就不发布，并开 issue 提醒。每次发布的 Release 附有对应的完整源码。

改界面请改 `feat/ui` 分支，推送后会自动重新打包。
