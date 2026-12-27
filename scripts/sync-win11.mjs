import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const CUSTOM_DIR = path.join(ROOT, 'public', 'custom');
const FONTS_DIR = path.join(CUSTOM_DIR, 'fonts');
const ICONS_DIR = path.join(CUSTOM_DIR, 'icons');

if (process.platform !== 'win32') {
  console.log(
    '[win-scene] sync-win11 is intended for Windows 11 machines.\n' +
      'On macOS/Linux, WinScene automatically uses open fonts (Inter) and original SVG wallpapers,\n' +
      'or you can manually drop assets into public/custom/ (see public/custom/README.md).',
  );
  process.exit(0);
}

const winDir = process.env.SystemRoot || 'C:\\Windows';

fs.mkdirSync(FONTS_DIR, { recursive: true });
fs.mkdirSync(ICONS_DIR, { recursive: true });

const tasks = [
  {
    label: 'Segoe UI Variable font',
    sources: [
      path.join(winDir, 'Fonts', 'SegUIVar.ttf'),
      path.join(winDir, 'Fonts', 'segoeui.ttf'),
    ],
    dest: path.join(FONTS_DIR, 'SegUIVar.ttf'),
  },
  {
    label: 'Windows 11 Light Bloom wallpaper',
    sources: [path.join(winDir, 'Web', 'Wallpaper', 'Windows', 'img0.jpg')],
    dest: path.join(CUSTOM_DIR, 'wallpaper-light.jpg'),
  },
  {
    label: 'Windows 11 Dark Bloom wallpaper',
    sources: [
      path.join(winDir, 'Web', 'Wallpaper', 'Windows', 'img19.jpg'),
      path.join(winDir, 'Web', 'Wallpaper', 'ThemeA', 'img20.jpg'),
    ],
    dest: path.join(CUSTOM_DIR, 'wallpaper-dark.jpg'),
  },
];

let copied = 0;

for (const task of tasks) {
  const found = task.sources.find((src) => fs.existsSync(src));
  if (!found) {
    console.log(`  [skip] ${task.label} (not found on this system)`);
    continue;
  }
  fs.copyFileSync(found, task.dest);
  copied++;
  console.log(
    `  [ok]   ${task.label} -> ${path.relative(ROOT, task.dest)}`,
  );
}

console.log(
  `\nSynced ${copied} local Windows 11 asset(s) into public/custom/ (gitignored).\n` +
    'WinScene will automatically use them in Remotion Studio and renders.',
);
