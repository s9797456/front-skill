#!/usr/bin/env node
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
const SOURCE = path.join(ROOT, 'skills', 'front')
const AGENT_DIRS = {
  'codex': '.agents/skills',
  'gemini-cli': '.agents/skills',
  'github-copilot': '.agents/skills',
  'cursor': '.agents/skills',
  'windsurf': '.agents/skills',
  'opencode': '.agents/skills',
  'cline': '.agents/skills',
  'roo': '.agents/skills',
  'zed': '.agents/skills',
  'goose': '.agents/skills',
  'amp': '.agents/skills',
  'qwen-code': '.agents/skills',
  'kiro-cli': '.agents/skills',
  'universal': '.agents/skills',
}

function help() {
  console.log('front-skill ' + pkg.version)
  console.log('')
  console.log('Install the front Agent Skill into a supported coding agent.')
  console.log('')
  console.log('Usage:')
  console.log('  front-skill install [options]')
  console.log('  front-skill agents')
  console.log('  front-skill --version')
  console.log('')
  console.log('Options:')
  console.log('  -a, --agent <id>    Agent id (default: universal)')
  console.log('  -g, --global        Install in the home directory instead of this project')
  console.log('  -p, --project       Install in the current project (default)')
  console.log('  -t, --target <dir>  Explicit skills directory (a front/ folder is appended)')
  console.log('  -f, --force         Replace an existing front skill')
  console.log('      --dry-run       Print the destination without writing')
  console.log('  -h, --help          Show this help')
  console.log('      --list-agents   List supported agent ids')
  console.log('')
  console.log('Examples:')
  console.log('  npx front-skill install --agent codex')
  console.log('  npx front-skill install --agent codex --global')
  console.log('  npx front-skill install --target .agents/skills')
  console.log('')
  console.log('After installing, start a new agent session and ask:')
  console.log('  "Use the front skill to redesign this dashboard."')
}

function fail(message) {
  console.error('front-skill: ' + message)
  process.exitCode = 1
}

function listAgents() {
  for (const id of Object.keys(AGENT_DIRS)) console.log(id.padEnd(18) + AGENT_DIRS[id])
}

const argv = process.argv.slice(2)
const command = argv.shift()

if (!command || command === 'help' || command === '-h' || command === '--help') {
  help()
} else if (command === '--version' || command === '-v' || command === 'version') {
  console.log(pkg.version)
} else if (command === 'agents' || command === '--list-agents') {
  listAgents()
} else if (command !== 'install') {
  fail('unknown command "' + command + '". Run "front-skill --help".')
} else {
  const opts = { agent: 'universal', global: false, target: null, force: false, dryRun: false }
  let bad = false
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--agent' || arg === '-a' || arg.startsWith('--agent=')) {
      const value = arg.includes('=') ? arg.slice(arg.indexOf('=') + 1) : argv[++i]
      if (!value) { fail('--agent needs an id'); bad = true; break }
      opts.agent = value
    } else if (arg === '--target' || arg === '-t' || arg.startsWith('--target=')) {
      const value = arg.includes('=') ? arg.slice(arg.indexOf('=') + 1) : argv[++i]
      if (!value) { fail('--target needs a directory'); bad = true; break }
      opts.target = value
    } else if (arg === '--global' || arg === '-g') {
      opts.global = true
    } else if (arg === '--project' || arg === '-p') {
      opts.global = false
    } else if (arg === '--force' || arg === '-f') {
      opts.force = true
    } else if (arg === '--dry-run') {
      opts.dryRun = true
    } else if (arg === '--help' || arg === '-h') {
      help()
      process.exit(0)
    } else if (arg === '--list-agents' || arg === 'agents') {
      listAgents()
      process.exit(0)
    } else {
      fail('unknown option "' + arg + '". Run "front-skill --help".')
      bad = true
      break
    }
  }
  if (!bad && !(opts.agent in AGENT_DIRS)) {
    fail('unknown agent "' + opts.agent + '". Run "front-skill agents" or use --target.')
    bad = true
  }
  if (!bad && opts.target && opts.global) {
    fail('use either --target or --global, not both')
    bad = true
  }
  if (!bad) {
    const home = os.homedir()
    const rootDir = opts.target
      ? path.resolve(process.cwd(), opts.target)
      : opts.global
        ? path.join(home, AGENT_DIRS[opts.agent])
        : path.resolve(process.cwd(), AGENT_DIRS[opts.agent])
    const dest = path.basename(rootDir) === 'front' ? rootDir : path.join(rootDir, 'front')
    const exists = fs.existsSync(dest)
    if (exists && !opts.force) {
      fail('front already exists at ' + dest + '. Re-run with --force to replace it.')
    } else if (opts.dryRun) {
      console.log('would install front ' + pkg.version + ' -> ' + dest)
    } else {
      if (exists) fs.rmSync(dest, { recursive: true, force: true })
      fs.mkdirSync(path.dirname(dest), { recursive: true })
      fs.cpSync(SOURCE, dest, { recursive: true })
      fs.writeFileSync(path.join(dest, '.front-skill.json'), JSON.stringify({ name: 'front', version: pkg.version }, null, 2) + '\n')
      console.log('installed front ' + pkg.version + ' -> ' + dest)
      console.log('Start a new agent session, then try: "Use the front skill to redesign this dashboard."')
    }
  }
}
