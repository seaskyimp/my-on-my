import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { test } from 'node:test';

const entry = join(import.meta.dirname, '../src/index.js');

function run(...args) {
  return execFileSync(process.execPath, [entry, ...args], { encoding: 'utf8' });
}

test('无参数时输出默认问候语', () => {
  assert.equal(run(), '你好，世界！\n');
});

test('用空格连接多段姓名', () => {
  assert.equal(run('Ada', 'Lovelace'), '你好，Ada Lovelace！\n');
});

test('去掉姓名两端的空白', () => {
  assert.equal(run('  小明  '), '你好，小明！\n');
});

test('只有空白时使用默认问候语', () => {
  assert.equal(run('   '), '你好，世界！\n');
});
