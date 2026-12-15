# IterxAI for DeepSeek Harness
DSH Web + Cordis + MCP stdio。硬件操作归独立安装的 iterx CLI。

- package.json 声明插件名称、版本范围、发布文件和 DSH 配置入口。
- cordis.patch.yml 通过 DSH 内置服务启动 iterx mcp。660 秒超时给长任务留出通信时间。
- plugin.test.mjs 验证服务注册和 npm 文件清单。运行 npm test。
- README.md 说明安装、登录、验证、权限和卸载。
- LICENSE 定义 Apache-2.0 授权。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
