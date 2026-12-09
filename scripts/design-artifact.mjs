// Keeps design-artifact/ (the source of the design system page on claude.ai) in step
// with the site's stylesheets. No dependency. See docs/claude-project.md.
//
//   node scripts/design-artifact.mjs                    rewrite the values of tokens.json from the CSS
//   node scripts/design-artifact.mjs --check            say what is behind, change nothing (exit 1 if anything)
//   node scripts/design-artifact.mjs --synced <version> record a publish in synced.json

import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const at = (...parts) => join(root, ...parts)
const read = path => readFileSync(at(path), 'utf8')

const TOKENS_CSS = 'src/index.css'
const TERMINAL_CSS = 'src/components/Home/CliPrompt/CliPrompt.module.css'
const PROJECT = 'design-artifact/project'
const TOKENS_JSON = `${PROJECT}/tokens.json`
const SYNCED_JSON = 'design-artifact/synced.json'
const FONTS = 'public/fonts/Instrument_Sans'

// Files of the site published as they are, by the path they have on the page.
const copied = () => Object.fromEntries(
  readdirSync(at(FONTS)).filter(name => name.endsWith('.woff2')).map(name => [`project/fonts/${name}`, `${FONTS}/${name}`]),
)

// Declarations of the first block that opens with `selector {`, comments removed.
function declarations(css, selector) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const start = clean.indexOf(`${selector} {`)
  if (start === -1) return {}
  const block = clean.slice(start, clean.indexOf('\n}', start))
  const found = {}
  for (const [, name, value] of block.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) found[name] = value.replace(/\s+/g, ' ').trim()
  return found
}

const indexCss = read(TOKENS_CSS)
const terminalCss = read(TERMINAL_CSS)
const light = { ...declarations(indexCss, ':root'), ...declarations(terminalCss, '.terminal') }
const dark = declarations(indexCss, ':root[data-theme="dark"]')

// Every { name, value } entry of tokens.json, wherever its group is.
function entries(node, found = []) {
  if (Array.isArray(node)) node.forEach(child => entries(child, found))
  else if (node && typeof node === 'object') {
    if (typeof node.name === 'string' && 'value' in node) found.push(node)
    else Object.values(node).forEach(child => entries(child, found))
  }
  return found
}

// A value the page can show as it is: one that depends on another token cannot be copied.
const literal = value => value !== undefined && !value.includes('var(')
const same = (a, b) => a.replace(/\s+/g, '').toLowerCase() === b.replace(/\s+/g, '').toLowerCase()

function syncTokens(tokens) {
  const notes = []
  for (const entry of entries(tokens)) {
    const css = light[entry.name]
    if (css === undefined) { notes.push(`${entry.name}: on the page, no longer declared in the CSS`); continue }
    if (!literal(css)) continue
    const themed = typeof entry.value === 'object'
    const night = dark[entry.name]
    if (!themed && night !== undefined && !same(night, css)) {
      notes.push(`${entry.name}: has a dark value in the CSS, one value on the page`)
    }
    const next = themed ? { light: css, dark: literal(night) ? night : css } : css
    const before = JSON.stringify(entry.value)
    const changed = themed
      ? !same(entry.value.light, next.light) || !same(entry.value.dark, next.dark)
      : !same(String(entry.value), next)
    if (changed) {
      entry.value = next
      notes.push(`${entry.name}: ${before} becomes ${JSON.stringify(next)}`)
    }
  }
  return notes
}

function lastCommit(paths) {
  try {
    return execFileSync('git', ['log', '-1', '--format=%h', '--', ...paths], { cwd: root, encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}

function walk(dir) {
  return readdirSync(at(dir)).flatMap(name => {
    const path = `${dir}/${name}`
    return statSync(at(path)).isDirectory() ? walk(path) : [path]
  })
}

const sha = path => createHash('sha256').update(readFileSync(at(path))).digest('hex')

// Published path -> local file, for everything the page holds.
function published() {
  const files = Object.fromEntries(walk(PROJECT).map(path => [relative('design-artifact', path), path]))
  return { ...files, ...copied() }
}

// The stylesheets the hand-written previews were drawn from: a change there is a reason to look at them.
function sources(tokens) {
  const named = Object.values(tokens.meta?.components ?? {})
  return [...new Set([TOKENS_CSS, TERMINAL_CSS, ...named, 'public/logo.svg', 'public/favicon.svg'])]
}

// A token cited in a preview, a guideline or the bundle that the CSS no longer declares.
function deadCitations() {
  const declared = new Set([...Object.keys(light), ...Object.keys(dark)])
  const prefixes = /^(clr|surface|border|text|space|radius|shadow|font-size|leading|tracking|weight|duration|term|ring|z|control|icon-tile|ease)-[a-z0-9-]+$/
  // CSS properties a guideline may name, which only look like tokens.
  const properties = /^(border-(top|bottom|left|right|radius|color|width)|text-(align|decoration|transform|wrap))/
  const dead = []
  for (const path of walk(PROJECT)) {
    if (!/\.(md|html|css)$/.test(path)) continue
    const text = read(path)
    const own = new Set([...text.matchAll(/(?:^|[\s{;])--([\w-]+)\s*:/g)].map(match => match[1]))
    const cited = [
      ...[...text.matchAll(/var\(--([\w-]+)/g)].map(match => match[1]),
      ...(path.endsWith('.md') ? [...text.matchAll(/`([a-z0-9-]+)`/g)].map(match => match[1]).filter(name => prefixes.test(name) && !properties.test(name)) : []),
    ]
    for (const name of new Set(cited)) {
      if (!declared.has(name) && !own.has(name)) dead.push(`${path}: cites ${name}, which the CSS does not declare`)
    }
  }
  return dead
}

const args = process.argv.slice(2)
const tokens = JSON.parse(read(TOKENS_JSON))
const tokenNotes = syncTokens(tokens)
tokens.meta.ref = `main@${lastCommit([TOKENS_CSS, TERMINAL_CSS])}`
const built = `${JSON.stringify(tokens, null, 1)}\n`

if (args[0] === '--synced') {
  const version = args[1]
  if (!version) { console.error('Give the version the publish returned: --synced <version>'); process.exit(1) }
  if (built !== read(TOKENS_JSON)) { console.error('tokens.json is behind the CSS: build and publish it first.'); process.exit(1) }
  const record = {
    version,
    at: new Date().toISOString().slice(0, 10),
    files: Object.fromEntries(Object.entries(published()).sort().map(([as, path]) => [as, sha(path)])),
    sources: Object.fromEntries(sources(tokens).map(path => [path, sha(path)])),
  }
  writeFileSync(at(SYNCED_JSON), `${JSON.stringify(record, null, 2)}\n`)
  console.log(`synced.json: version ${version}, ${Object.keys(record.files).length} files.`)
} else if (args[0] === '--check') {
  const found = [...tokenNotes.map(note => `tokens.json is behind the CSS. ${note}`), ...deadCitations()]
  const synced = existsSync(at(SYNCED_JSON)) ? JSON.parse(read(SYNCED_JSON)) : { files: {}, sources: {} }
  const now = published()
  for (const [as, path] of Object.entries(now)) {
    if (as === 'project/tokens.json' && tokenNotes.length) continue
    if (!synced.files[as]) found.push(`${path}: not on the page yet (publish it as ${as})`)
    else if (synced.files[as] !== sha(path)) found.push(`${path}: changed since the last publish (${as})`)
  }
  for (const as of Object.keys(synced.files)) if (!now[as]) found.push(`${as}: on the page, no longer here (remove it there)`)
  for (const [path, hash] of Object.entries(synced.sources)) {
    if (!existsSync(at(path))) found.push(`${path}: gone since the last publish; a preview was drawn from it`)
    else if (hash !== sha(path)) found.push(`${path}: changed since the last publish; reread the previews and guidelines drawn from it`)
  }
  if (found.length) {
    console.log(`The design system page is behind (${found.length}):`)
    found.forEach(line => console.log(`- ${line}`))
    process.exit(1)
  }
  console.log(`The design system page is up to date (version ${synced.version}, ${synced.at}).`)
} else {
  if (built === read(TOKENS_JSON)) console.log('tokens.json already matches the CSS.')
  else {
    writeFileSync(at(TOKENS_JSON), built)
    console.log(`tokens.json rewritten${tokenNotes.length ? ':' : ' (its ref only).'}`)
  }
  tokenNotes.forEach(note => console.log(`- ${note}`))
}
