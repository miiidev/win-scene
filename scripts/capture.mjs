#!/usr/bin/env node
/**
 * Zero-dependency CLI screenshot capture utility for win-scene.
 *
 * Usage:
 *   node scripts/capture.mjs <url> [name] [--width=1440] [--height=2400]
 *   npm run capture -- https://example.com my-site
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'custom', 'pages');

function parseArgs(argv) {
  const positional = [];
  let width = Number(process.env.CAPTURE_WIDTH) || 1440;
  let height = Number(process.env.CAPTURE_HEIGHT) || 2400;

  for (const arg of argv) {
    if (arg === '-h' || arg === '--help') {
      return { help: true };
    }
    if (arg.startsWith('--width=')) {
      const v = Number(arg.slice('--width='.length));
      if (Number.isFinite(v) && v > 0) width = Math.round(v);
      continue;
    }
    if (arg.startsWith('--height=')) {
      const v = Number(arg.slice('--height='.length));
      if (Number.isFinite(v) && v > 0) height = Math.round(v);
      continue;
    }
    positional.push(arg);
  }

  return {
    help: false,
    rawUrl: positional[0],
    rawName: positional[1],
    width,
    height,
  };
}

function normalizeUrl(raw) {
  if (/^(https?|file):\/\//i.test(raw)) {
    return raw;
  }
  return `https://${raw}`;
}

function sanitizeName(name) {
  return name
    .replace(/\.png$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'captured-page';
}

function deriveNameFromUrl(urlStr) {
  try {
    const parsed = new URL(urlStr);
    const host = parsed.hostname.replace(/^www\./i, '');
    const pathname = parsed.pathname.replace(/^\/|\/$/g, '');
    const combined = pathname ? `${host}-${pathname}` : host;
    return sanitizeName(combined);
  } catch {
    return 'captured-page';
  }
}

function findExecutableInDir(dir, targetNames, maxDepth = 5) {
  if (maxDepth < 0 || !fs.existsSync(dir)) return null;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return null;
  }
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isFile() && targetNames.includes(entry.name.toLowerCase())) {
      return fullPath;
    }
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const found = findExecutableInDir(
        path.join(dir, entry.name),
        targetNames,
        maxDepth - 1,
      );
      if (found) return found;
    }
  }
  return null;
}

function findBrowserExecutable() {
  // 1. Explicit CHROME_PATH override
  if (process.env.CHROME_PATH) {
    const envPath = process.env.CHROME_PATH.trim().replace(/^"|"$/g, '');
    if (envPath && fs.existsSync(envPath)) {
      return envPath;
    }
  }

  const platform = process.platform;
  const candidates = [];

  if (platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || '';
    candidates.push(
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      ...(localAppData
        ? [
            path.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
            path.join(localAppData, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
          ]
        : []),
    );
  } else if (platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/usr/bin/microsoft-edge',
      '/snap/bin/chromium',
    );
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  // 2. Fallback to Remotion's bundled headless shell in node_modules/.remotion
  const remotionDir = path.join(ROOT_DIR, 'node_modules', '.remotion');
  const remotionBinaries =
    platform === 'win32'
      ? ['chrome-headless-shell.exe', 'chrome.exe', 'headless_shell.exe']
      : ['chrome-headless-shell', 'chrome', 'headless_shell'];
  const remotionFound = findExecutableInDir(remotionDir, remotionBinaries, 6);
  if (remotionFound) {
    return remotionFound;
  }

  return null;
}

function tryCapture(executable, headlessFlag, { url, dest, width, height }) {
  const args = [
    headlessFlag,
    '--disable-gpu',
    `--window-size=${width},${height}`,
    `--screenshot=${dest}`,
    '--hide-scrollbars',
    url,
  ];

  execFileSync(executable, args, {
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 60_000,
    windowsHide: true,
  });

  return fs.existsSync(dest) && fs.statSync(dest).size > 0;
}

function printUsage() {
  console.log(`
Usage:
  node scripts/capture.mjs <url> [name] [--width=1440] [--height=2400]
  npm run capture -- https://example.com my-site

Options:
  --width=<px>    Viewport width in pixels (default: 1440)
  --height=<px>   Viewport height in pixels (default: 2400)

Environment:
  CHROME_PATH     Optional path to Chrome / Edge / Chromium executable
`);
}

function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (parsed.help || !parsed.rawUrl) {
    printUsage();
    process.exit(parsed.help ? 0 : 1);
  }

  const url = normalizeUrl(parsed.rawUrl);
  const name = parsed.rawName ? sanitizeName(parsed.rawName) : deriveNameFromUrl(url);
  const { width, height } = parsed;

  const browser = findBrowserExecutable();
  if (!browser) {
    console.error(
      'Error: Could not find Chrome, Edge, Chromium, or Remotion headless shell.\n' +
        'Set the CHROME_PATH environment variable to your browser executable and try again.',
    );
    process.exit(1);
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const dest = path.join(OUTPUT_DIR, `${name}.png`);
  if (fs.existsSync(dest)) {
    fs.unlinkSync(dest);
  }

  console.log(`Capturing ${url}`);
  console.log(`Browser:  ${browser}`);
  console.log(`Viewport: ${width}x${height}`);

  let captured = false;
  let lastError = null;

  for (const headlessFlag of ['--headless=new', '--headless']) {
    try {
      captured = tryCapture(browser, headlessFlag, { url, dest, width, height });
      if (captured) break;
    } catch (err) {
      lastError = err;
    }
  }

  if (!captured) {
    console.error('Error: Failed to capture screenshot.');
    if (lastError) {
      console.error(lastError.stderr?.toString() || lastError.message);
    }
    process.exit(1);
  }

  const sizeKb = (fs.statSync(dest).size / 1024).toFixed(1);
  const publicRelPath = `custom/pages/${name}.png`;

  console.log(`\nSaved screenshot (${sizeKb} KB): ${dest}`);
  console.log('\nUse it in your scene with <BrowserApp />:\n');
  console.log(`  <BrowserApp`);
  console.log(`    capturedPage={{ src: '${publicRelPath}', scrollY }}`);
  console.log(`  />`);
  console.log('');
}

main();
