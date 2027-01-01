// 网页上的播放条：填生日、暂停、拖进度。导出成片的时候（?export）不显示。
const $ = (s) => document.querySelector(s), q = new URLSearchParams(location.search), exporting = q.has('export');
const W = +(q.get('w') || 1920), stage = $('#stage'), bar = $('#bar'), seek = $('#seek'), play = $('#play');
stage.style.width = W + 'px';

const SLOT = ['子时 0–1 点', '丑时 1–3 点', '寅时 3–5 点', '卯时 5–7 点', '辰时 7–9 点', '巳时 9–11 点', '午时 11–13 点', '未时 13–15 点', '申时 15–17 点', '酉时 17–19 点', '戌时 19–21 点', '亥时 21–23 点', '夜里 23–24 点'];
bar.slot.innerHTML = SLOT.map((s, i) => `<option value="${i}">${s}</option>`).join('');
bar.date.value = q.get('date') || '1995-05-20';
bar.slot.value = q.get('slot') ?? '6';
bar.sex.value = q.get('sex') || '男';

const fit = () => {
  if (exporting) return;
  const k = Math.min(innerWidth / W, (innerHeight - 60) / 1440);
  stage.style.transform = `translate(${(innerWidth - W * k) / 2}px, ${(innerHeight - 60 - 1440 * k) / 2}px) scale(${k})`;
};
if (exporting) bar.remove();
addEventListener('resize', fit);
fit();

await new Promise((r) => setTimeout(r, 30)); // 先让「正在算」显示出来
try {
  await import('./scene.js');
  $('#msg').remove();
} catch (e) {
  $('#msg').textContent = e.message;
  throw e;
}

if (!exporting) {
  let t = +(q.get('t') || 0), on = !q.has('t'), last = performance.now();
  play.textContent = on ? '暂停' : '播放';
  play.onclick = () => { on = !on; if (on && t >= window.DUR - 0.02) t = 0; play.textContent = on ? '暂停' : '播放'; };
  seek.oninput = () => { t = +seek.value; on = false; play.textContent = '播放'; window.renderAt(t); };
  const tick = (now) => {
    if (on) {
      t = Math.min(window.DUR - 0.01, t + Math.min(0.1, (now - last) / 1000));
      window.renderAt(t);
      seek.value = t;
      if (t >= window.DUR - 0.02) { on = false; play.textContent = '重播'; }
    }
    last = now;
    requestAnimationFrame(tick);
  };
  window.renderAt(t);
  requestAnimationFrame(tick);
}
