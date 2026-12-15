/**
 * [INPUT]: 使用 Node.js 读取 DSH 组合包清单、配置和 npm 发布清单。
 * [OUTPUT]: 校验安装包内唯一的 Iterx MCP 服务及其启动参数。
 * [POS]: 发布前的离线测试，不启动外部服务。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const pkg = read('./package.json');
const patch = pkg.dsh.bundle.patch;

test('DSH 注册一个本地 Iterx MCP 进程', () => {
  const layers = read(patch);
  assert.equal(layers.length, 1);
  assert.equal(layers[0].insert.length, 1);
  const [server] = layers[0].insert;
  assert.equal(server.name, '@deepseek-ai/dsh-mcp-manager/server');
  assert.deepEqual(server.config, {
    serverName: 'iterx', transport: 'stdio', command: 'iterx',
    args: ['mcp'], toolCallTimeoutMs: 660000,
  });
});

test('npm 包仅携带插件配置、清单、说明和许可证', () => {
  const [pack] = JSON.parse(execFileSync(process.execPath, [
    process.env.npm_execpath, 'pack', '--dry-run', '--ignore-scripts', '--json',
  ], { encoding: 'utf8' }));
  assert.deepEqual(pack.files.map(f => f.path).sort(),
    ['LICENSE', 'README.md', 'package.json', patch.slice(2)].sort());
});
