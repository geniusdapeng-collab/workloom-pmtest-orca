# WorkLoom PMtest ORCA

面向产品和研发团队的桌面工作区。AI 产品经理根据真实目标拆分岗位任务。研发执行使用现有 DeepSeek Harness Desktop profile，任务文件写入受隔离的目录，工作台保存任务、用量和产物验证记录。

[改造方案](docs/ORCA.md) · [源码基线](https://github.com/geniusdapeng-collab/WorkLoom-PMtest/tree/2234d51f221fcfe67a881672adeaf9151fd2d4cd) · [Apache-2.0](LICENSE)

## 启动

1. 使用 `package.json` 锁定的工具链版本，运行 `pnpm install --frozen-lockfile`。从 `.env.example` 配置独立 PostgreSQL，或运行 `docker compose up -d postgres` 启动本机数据库。
2. 源码模式执行 `pnpm db:migrate`。向终端注入 `WORKLOOM_ORCA_OWNER_PASSWORD`，执行 `pnpm orca:owner <工作区识别码> <管理员邮箱> <工作区名称>`。完成后清除初始密码变量。
3. 运行 `pnpm app:dev`，从研发工作区开始。独立桌面安装包首次打开时，通过内置引导创建管理员并核验行业包。浏览器验收可运行 `pnpm preview:all`，使用 PC（4490）、移动（4491）及买家前台（4492）。

首次开通提供空业务工作区。模型、钥匙、外部连接和公开发布依据实际部署配置和权限决定。Assistant 使用独立签发目标 `workloom-pmtest-orca`。客户签名入口默认站点键为 `pmtest-orca`。

## 回归与 Orca

Orca 工作树安装锁定依赖。运行 `pnpm typecheck`、`pnpm -r --if-present build`、`pnpm test`、`pnpm product:verify`、`pnpm runtime:deps:verify` 和 `pnpm app --smoke`。合成夹具需要显式启用，同时指向隔离的回环 PostgreSQL 库 `workloom_pmtest_orca_test_*`。

[Desktop Harness 接入](docs/DSH-CLIENT-MIGRATION.md) · [任务交付](docs/PM-DELIVERY.md) · [Assistant 工作台](docs/ASSISTANT-WORKBENCH.md)
