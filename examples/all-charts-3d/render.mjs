// 导出成片：node render.mjs 1995-05-20 6 男
// 三个参数：公历生日、时辰编号（0 子时 … 6 午时 … 11 亥时，12 是夜里 11 点以后）、男或女
// 要装好谷歌浏览器和 ffmpeg。先跑过 python3 music.py 就会带上配乐。
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { serve } from './serve.mjs';

const [date = '1995-05-20', slot = '6', sex = '男'] = process.argv.slice(2);
const FPS = 30, WORKERS = +(process.env.WORKERS || 4), SUB = process.env.SUB || 10, WIDTH = +(process.env.WIDTH || 1920);
const began = Date.now(), server = await serve();
const url = `http://127.0.0.1:${server.address().port}/?${new URLSearchParams({ export: 1, date, slot, sex, sub: SUB, w: WIDTH })}`;
const args = ['--enable-gpu', '--ignore-gpu-blocklist', '--force-color-profile=srgb'];
if (process.platform === 'darwin') args.push('--use-angle=metal');
const browser = await chromium.launch({ channel: 'chrome', args });

const open = async () => {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: 1440 } });
  page.on('pageerror', (e) => { console.error(String(e)); process.exit(1); });
  await page.goto(url);
  await page.waitForFunction('window.READY', null, { timeout: 60000 });
  return page;
};

fs.rmSync('frames', { recursive: true, force: true });
fs.mkdirSync('frames');
const total = Math.round(+(process.env.SECONDS || 40.8) * FPS);
let done = 0;
await Promise.all(Array.from({ length: WORKERS }, async (_, w) => {
  const page = await open();
  for (let i = w; i < total; i += WORKERS) {
    await page.evaluate((t) => window.renderAt(t), i / FPS);
    await page.screenshot({ path: `frames/f_${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 96 });
    if (++done % 150 === 0) console.log(`${done} / ${total} 帧，${((Date.now() - began) / 1000).toFixed(0)} 秒`);
  }
}));
await browser.close();
server.close();

const music = fs.existsSync('music.wav') ? ['-i', 'music.wav', '-c:a', 'aac', '-b:a', '256k', '-shortest'] : [];
execFileSync('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-framerate', String(FPS), '-i', 'frames/f_%05d.jpg', ...music, '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'out.mp4']);
console.log(`好了：out.mp4，一共 ${((Date.now() - began) / 1000).toFixed(0)} 秒`);
