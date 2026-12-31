import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const BIN = path.join(ROOT, 'bin', 'front-skill.mjs')
const run = (args, cwd) => spawnSync(process.execPath, [BIN, ...args], { cwd, encoding: 'utf8' })
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'front-skill-test-'))

test('--version prints 0.0.1', () => {
  const r = run(['--version'], ROOT)
  assert.equal(r.status, 0)
  assert.equal(r.stdout.trim(), '0.0.1')
})

test('default project install writes .agents/skills/front', () => {
  const dir = tmp()
  try {
    const r = run(['install'], dir)
    assert.equal(r.status, 0, r.stderr)
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/front/SKILL.md')))
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/front/reference/FIELD-WEIGHTS.md')))
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir, '.agents/skills/front/.front-skill.json'), 'utf8')).version, '0.0.1')
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})

test('Anthropic client ids are not offered as install targets', () => {
  const dir = tmp()
  try {
    const r = run(['install', '--agent', 'claude-code'], dir)
    assert.equal(r.status, 1)
    assert.match(r.stderr, /unknown agent/)
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})

test('--target accepts a skills directory and appends front', () => {
  const dir = tmp()
  try {
    const target = path.join(dir, 'my-skills')
    const r = run(['install', '--target', target], dir)
    assert.equal(r.status, 0, r.stderr)
    assert.ok(fs.existsSync(path.join(target, 'front/SKILL.md')))
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})

test('dry-run writes nothing; existing install requires --force', () => {
  const dir = tmp()
  try {
    let r = run(['install', '--dry-run'], dir)
    assert.equal(r.status, 0, r.stderr)
    assert.ok(!fs.existsSync(path.join(dir, '.agents/skills/front')))
    r = run(['install'], dir)
    assert.equal(r.status, 0, r.stderr)
    r = run(['install'], dir)
    assert.equal(r.status, 1)
    assert.match(r.stderr, /--force/)
    r = run(['install', '--force'], dir)
    assert.equal(r.status, 0, r.stderr)
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})

test('unknown agent fails clearly', () => {
  const dir = tmp()
  try {
    const r = run(['install', '--agent', 'not-real'], dir)
    assert.equal(r.status, 1)
    assert.match(r.stderr, /unknown agent/)
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})
