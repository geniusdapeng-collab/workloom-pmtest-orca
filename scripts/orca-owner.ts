/** Initialize the first source worktree using the locally configured database owner. */
import { closeAllPools } from "../packages/db/src/client.js";
import { DesktopSetupUnavailableError, provisionSourceWorkspace } from "../apps/server/src/industry/ai-pm/desktop-provision.js";

const [workspaceSlug, email, workspaceName] = process.argv.slice(2);
const password = process.env.WORKLOOM_ORCA_OWNER_PASSWORD;
if (
  process.argv.length !== 5
  || !/^[a-z0-9][a-z0-9-]{2,39}$/.test(workspaceSlug ?? "")
  || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  || !workspaceName?.trim() || workspaceName.trim().length > 100
  || !password || password.length < 12 || password.length > 128 || !process.env.DATABASE_URL
) {
  console.error("用法：pnpm orca:owner <工作区识别码> <管理员邮箱> <工作区名称>。请设置 DATABASE_URL 和 WORKLOOM_ORCA_OWNER_PASSWORD（12–128 字符）。");
  process.exit(1);
}
try {
  const result = await provisionSourceWorkspace({
    email: email.toLowerCase(),
    displayName: workspaceName.trim().slice(0, 50),
    tenantName: workspaceName.trim(),
    workspaceName: workspaceName.trim(),
    password,
  }, workspaceSlug);
  console.log(`工作区 ${result.workspaceSlug} 已初始化。请使用管理员邮箱登录。`);
} catch (error) {
  if (error instanceof DesktopSetupUnavailableError) console.error(error.message);
  else console.error("初始化失败，请核对数据库迁移及当前连接的管理权限。");
  process.exitCode = 1;
} finally {
  await closeAllPools();
}
