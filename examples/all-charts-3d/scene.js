import * as THREE from 'three';
import { build, cellOf, chart, toLunar, STARS, GAN, ZHI, ZODIAC, PALACES, MONTHS, DAYS, JU } from './data.js';
const Q = new URLSearchParams(location.search),
  LIVE = !Q.has('export'),
  W = +(Q.get('w') || 1920),
  H = 1440,
  SUB = +(Q.get('sub') || (LIVE ? 3 : 10));
const B = 2.4,
  DUR = 40.8; // 一小节 2.4 秒（每分钟 100 拍），共 17 小节
const cl = (x) => Math.min(1, Math.max(0, x)),
  sm = (a, b, t) => {
    const x = cl((t - a) / (b - a));
    return x * x * (3 - 2 * x);
  },
  eo = (x) => 1 - Math.pow(1 - cl(x), 4),
  mix = (a, b, k) => a + (b - a) * k;
const cv = document.getElementById('c'),
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
R.setPixelRatio(1);
R.setSize(W, H, false);
R.autoClear = false;
R.outputColorSpace = THREE.LinearSRGBColorSpace;
// —— 数据
const DATE = Q.get('date') || '1995-05-20',
  SLOT = +(Q.get('slot') ?? 6),
  FEMALE = Q.get('sex') === '女';
const t0 = performance.now(),
  { cells: bin, count } = build();
window.BUILD_MS = performance.now() - t0;
window.COUNT = count;
const tD = new THREE.DataTexture(bin, 720, 720, THREE.RGBAFormat, THREE.UnsignedByteType);
tD.needsUpdate = true;
const ME = { ...toLunar(DATE, SLOT), female: FEMALE };
if (ME.year < 1950 || ME.year > 2009) throw new Error('年份要在农历 1950 到 2009 年之间');
const { x: FX, y: FY, r: R0, c: C0, s: S0 } = cellOf(ME),
  M0 = ME.month - 1,
  D0 = ME.day - 1,
  H0 = ME.hour,
  YK = R0 * 5 + C0; // 你的那一格
const PAL = [
  '#E2B45C',
  '#4F948D',
  '#D8613C',
  '#8296A8',
  '#6FA3C4',
  '#A33A3F',
  '#C7924A',
  '#D5DAE0',
  '#7A5A90',
  '#465365',
  '#6F9E78',
  '#96945A',
  '#B24C2C',
  '#4A5F9E',
  '#30353F',
].map((h) => new THREE.Color(h));
const palV = PAL.map((c) => new THREE.Vector3(c.r, c.g, c.b));
// —— 位置：五列年份 × 十二排生肖，每块 144 × 60 格
const BX = 180,
  BZ = 74,
  bx = (c) => (c - 2) * BX,
  bz = (r) => (r - 5.5) * BZ;
const cellW = (X, Y) => {
  const c = Math.floor(X / 144),
    r = Math.floor(Y / 60),
    i = X % 144,
    j = Y % 60;
  return [bx(c) + i + Math.floor(i / 12) - 77, bz(r) + j + Math.floor(j / 30) - 30];
};
const [FWX, FWZ] = cellW(FX, FY);
// —— 时间表
const T = { dock: 2.2, row: 3 * B, dive: 5 * B, board: 17.15, out: 8.7 * B, f: [9 * B, 10 * B, 11 * B, 12 * B, 13 * B], you: 13 * B, end: 15 * B };
// —— 高度图（720×720，每个子帧算一次）
const rtH = new THREE.WebGLRenderTarget(720, 720, {
  type: THREE.FloatType,
  format: THREE.RGBAFormat,
  minFilter: THREE.NearestFilter,
  magFilter: THREE.NearestFilter,
  depthBuffer: false,
});
const quad = new THREE.PlaneGeometry(2, 2),
  vsQ = 'out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const U = {
  t: { value: 0 },
  tD: { value: tD },
  tH: { value: rtH.texture },
  F: { value: T.f },
  pal: { value: palV },
  rect: { value: new THREE.Vector4(0, 0, 720, 720) },
  dim: { value: 0 },
  mono: { value: 0 },
  L: { value: new THREE.Vector3(-0.52, 0.62, -0.42).normalize() },
  shadow: { value: 0 },
  cam: { value: new THREE.Vector3() },
  fd: { value: 1000 },
  seed: { value: 0 },
  you: { value: T.you },
  near: { value: 0 },
  star: { value: 0 },
  lite: { value: 1 },
};
const mH = new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3,
  uniforms: U,
  vertexShader: vsQ,
  depthTest: false,
  fragmentShader: `precision highp float;precision highp int;in vec2 v;out vec4 o;uniform sampler2D tD;uniform float t,F[5],you;
float eob(float x){x=clamp(x,0.,1.);float c=1.4;return 1.+(c+1.)*pow(x-1.,3.)+c*pow(x-1.,2.);}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 d=texelFetch(tD,p,0);int f=int(d.b*255.+.5);float seed=d.g;vec2 q=vec2(p)-359.5;float r=length(q);
 float h=.55+seed*.55;
 float w=t-2.25-r*.0022;h+=(w>0.?exp(-w*2.6)*sin(min(w*5.2,3.1416))*(16.+10.*seed):0.);
 int bk=(p.y/60)*5+p.x/144,mo=(p.x%144)/12,ho=p.x%12,dy=(p.y%60)%30,sx=(p.y%60)/30;float fk[5]=float[5](18.*fract(sin(float(bk)*12.9898)*43758.5453),20.*float(mo)/11.,22.*float(dy)/29.,15.*float(ho)/11.,sx==0?15.:0.);
 for(int k=0;k<5;k++){float s=4.2+.6*float(k),en=smoothstep(s,s+.20,t)*(1.-smoothstep(s+(k==4?.7:.48),s+(k==4?1.15:.80),t));h+=en*fk[k];}
 float hl=0.;float hh[4]=float[4](5.,6.5,10.,24.);
 for(int k=0;k<4;k++){float s=F[k]+r*.0011+seed*.10,e=F[k+1]-.12+r*.0004;if((f&(1<<k))!=0){float a=eob((t-s)/.55)*(1.-smoothstep(e,e+.32,t));if(t<s)a=0.;h+=a*hh[k]*(.72+.5*seed);hl=max(hl,clamp(a,0.,1.));}}
 float y=0.;if(p==ivec2(${FX},${FY})){y=t>you?1.-pow(1.-clamp((t-you-.15)/1.1,0.,1.),4.):0.;h+=y*190.;}
 o=vec4(h,hl,y,1.);}`,
});
const scH = new THREE.Scene();
scH.add(new THREE.Mesh(quad, mH));
const ocam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
// —— 公用：世界坐标 → 格子、影子
const COMMON = `uniform sampler2D tH;uniform vec3 L,cam;uniform float shadow,fd,seed,t;
bool cellAt(vec2 w,out ivec2 c){float cx=w.x/${BX}.+2.,rz=w.y/${BZ}.+5.5;int bc=int(floor(cx+.5)),br=int(floor(rz+.5));if(bc<0||bc>4||br<0||br>11)return false;
 float lx=w.x-float(bc-2)*${BX}.+77.5,lz=w.y-(float(br)-5.5)*${BZ}.+30.5;if(lx<0.||lx>=155.||lz<0.||lz>=61.)return false;
 int m=int(floor(lx/13.));float ix=lx-float(m)*13.;if(ix>=12.)return false;int s=lz<30.?0:1;float iz=s==0?lz:lz-31.;if(iz<0.||iz>=30.)return false;
 c=ivec2(bc*144+m*12+int(ix),br*60+s*30+int(iz));return true;}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float shade(vec3 p){if(shadow<=0.)return 1.;float j=hash(gl_FragCoord.xy+seed*17.),s=1.,d=.7+j*.7,st=1.1;vec3 l=normalize(L+(vec3(hash(gl_FragCoord.yx+seed),hash(gl_FragCoord.xy*1.3+seed*3.),j)-.5)*.07);
 for(int i=0;i<30;i++){vec3 q=p+l*d;if(q.y>120.)break;ivec2 c;if(cellAt(q.xz,c)){float h=texelFetch(tH,c,0).r;if(h>q.y+.02){s=0.;break;}}st*=1.13;d+=st*(.75+.5*j);}
 return mix(1.,s,shadow);}
vec3 fog(vec3 c,vec3 p){float d=distance(cam,p);float k=smoothstep(fd*1.25,fd*3.4,d);return mix(c,vec3(.0030,.0036,.0050),k);}`;
// —— 一块 = 一年：8,640 根小方柱
const box = new THREE.BoxGeometry(0.86, 1, 0.86);
box.translate(0, 0.5, 0);
const geo = new THREE.InstancedBufferGeometry();
geo.index = box.index;
for (const k of ['position', 'normal', 'uv']) geo.setAttribute(k, box.attributes[k]);
geo.instanceCount = 8640;
geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
const blocks = [];
for (let r = 0; r < 12; r++)
  for (let c = 0; c < 5; c++) {
    const m = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: { ...U, blk: { value: new THREE.Vector2(c, r) } },
      vertexShader: `precision highp int;uniform sampler2D tH;uniform vec2 blk;flat out ivec2 vc;out vec3 vp,vn;out vec3 lp;out float vh;
void main(){int c=gl_InstanceID%144,r=gl_InstanceID/144;ivec2 q=ivec2(int(blk.x)*144+c,int(blk.y)*60+r);vec4 h=texelFetch(tH,q,0);vec3 p=position;lp=position;p.xz*=1.+h.b*3.6;p.y*=h.r;vh=h.r;p.x+=float(c)+float(c/12)-77.;p.z+=float(r)+float(r/30)-30.;vc=q;vec4 w=modelMatrix*vec4(p,1.);vp=w.xyz;vn=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `precision highp float;precision highp int;flat in ivec2 vc;in vec3 vp,vn,lp;in float vh;out vec4 o;uniform sampler2D tD;uniform vec3 pal[15];uniform vec4 rect;uniform float dim,mono,near,star,lite;
${COMMON}
void main(){vec4 d=texelFetch(tD,vc,0);vec4 h=texelFetch(tH,vc,0);int s=int(d.r*255.+.5),mg=int(d.a*255.+.5);
 int bc=vc.x/144,br=vc.y/60;int y0=br>=2?1950+br-2:1960+br;int gan=(y0+bc*12-4)%10;const vec3 WX[5]=vec3[5](vec3(.045,.190,.150),vec3(.520,.060,.040),vec3(.600,.300,.080),vec3(.600,.570,.510),vec3(.040,.085,.230));
 float lum=dot(pal[s],vec3(.3,.59,.11));vec3 q0=WX[gan/2]*(.42+1.9*lum)*(gan%2==0?1.:.80)*(.86+.28*d.g);vec3 b=mix(q0,pal[s]*(.80+.32*d.g),star);float g=lum;b=mix(b,vec3(.020,.023,.030)*(.7+g)*lite,mono);
 bool top=lp.y>.999;
 if(top&&near>0.){vec2 u=(lp.xz/.86)+.5;vec2 gg=u*4.;vec2 fw=fwidth(gg);vec2 a=abs(fract(gg-.5)-.5)/max(fw,vec2(1e-4));float ln=1.-clamp(min(a.x,a.y)-.35,0.,1.);bool mid=gg.x>1.04&&gg.x<2.96&&gg.y>1.04&&gg.y<2.96;if(mid)ln=0.;float vis=near*(1.-smoothstep(.18,.5,max(fw.x,fw.y)));b=mix(b,b*.42,ln*vis);
  ivec2 pc;int z=mg;if(z==5)pc=ivec2(0,0);else if(z==6)pc=ivec2(1,0);else if(z==7)pc=ivec2(2,0);else if(z==8)pc=ivec2(3,0);else if(z==9)pc=ivec2(3,1);else if(z==10)pc=ivec2(3,2);else if(z==11)pc=ivec2(3,3);else if(z==0)pc=ivec2(2,3);else if(z==1)pc=ivec2(1,3);else if(z==2)pc=ivec2(0,3);else if(z==3)pc=ivec2(0,2);else pc=ivec2(0,1);
  if(ivec2(floor(gg))==pc)b=mix(b,b*.35+vec3(.75,.72,.66),vis*.8);}
 vec3 gold=vec3(.93,.60,.17),red=vec3(.86,.055,.045);b=mix(b,gold*(.86+.22*d.g),h.g);b=mix(b,red,h.b);
 float inr=(float(vc.x)>=rect.x&&float(vc.x)<rect.z&&float(vc.y)>=rect.y&&float(vc.y)<rect.w)?1.:0.;b*=mix(1.,.20,dim*(1.-inr));
 vec3 n=normalize(vn);float nl=max(dot(n,L),0.);float sh=nl>0.?shade(vp+n*.03):0.;
 float ao=top?1.:mix(.22,1.,clamp(lp.y*vh/max(2.2,vh*.35),0.,1.));
 vec2 e=abs(lp.xz)/.43;float edge=top?smoothstep(.86,1.,max(e.x,e.y)):0.;
 vec3 v=normalize(cam-vp),hf=normalize(v+L);float sp=pow(max(dot(n,hf),0.),40.)*.10*sh;
 vec3 c=b*(vec3(.16,.18,.23)*ao+vec3(1.55,1.45,1.28)*nl*sh)+sp+b*edge*.22*sh;
 c+=b*(h.g*.10+h.b*.55);
 o=vec4(fog(c,vp),1.);}`,
    });
    const me = new THREE.Mesh(geo, m);
    me.frustumCulled = false;
    blocks.push({ me, c, r });
  }
const sc = new THREE.Scene();
blocks.forEach((b) => sc.add(b.me));
// —— 地面
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2),
  new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: U,
    vertexShader: 'out vec3 vp;void main(){vec4 w=modelMatrix*vec4(position,1.);vp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `precision highp float;precision highp int;in vec3 vp;out vec4 o;${COMMON} void main(){float s=shade(vp+vec3(0,.02,0));vec3 c=vec3(.0062,.0070,.0092)*(.45+1.25*s);o=vec4(fog(c,vp),1.);}`,
  }),
);
ground.position.y = -0.01;
sc.add(ground);
// —— 地上的字：生肖、年份、月、日、时
const labs = [];
const label = (txt, x, z, h, { w = 600, col = '#fff', al = 'left', font = '"PingFang SC"', grp = 'year', key = null, up = 0 } = {}) => {
  const px = h > 20 ? 360 : h > 5 ? 150 : 120,
    c = document.createElement('canvas'),
    g = c.getContext('2d');
  g.font = `${w} ${px}px ${font}`;
  const tw = g.measureText(txt).width;
  c.width = Math.ceil(tw + px * 0.2);
  c.height = Math.ceil(px * 1.3);
  g.font = `${w} ${px}px ${font}`;
  g.fillStyle = col;
  g.textBaseline = 'middle';
  g.fillText(txt, px * 0.1, c.height / 2 + px * 0.03);
  const tx = new THREE.CanvasTexture(c);
  tx.anisotropy = 16;
  tx.generateMipmaps = true;
  tx.minFilter = THREE.LinearMipmapLinearFilter;
  const s = h / px,
    wd = c.width * s,
    hh = c.height * s;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(wd, hh).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 }),
  );
  m.position.set(al === 'left' ? x + wd / 2 : al === 'right' ? x - wd / 2 : x, 0.05 + up, z);
  m.renderOrder = 5;
  sc.add(m);
  labs.push({ m, grp, key });
  return m;
};
const ZOD = ZODIAC,
  MON = MONTHS,
  DAY = DAYS;
for (let r = 0; r < 12; r++) {
  label(ZOD[r], -452, bz(r), 58, { al: 'right', grp: 'zod', key: r });
  const ys = [];
  for (let y = 1950; y < 2010; y++) if ((y - 4) % 12 === r) ys.push(y);
  ys.forEach((y, c) => {
    label(String(y), bx(c), bz(r), 46, { w: 700, al: 'c', font: '"SF Pro Display","Helvetica Neue"', grp: 'big', key: r * 5 + c, up: 3 });
    label(String(y), bx(c) - 77.5, bz(r) - 38.6, 8.6, { w: 700, font: '"SF Pro Display","Helvetica Neue"', grp: 'year', key: r * 5 + c });
    label(GAN[(y - 4) % 10] + ZHI[r], bx(c) - 77.5 + 23, bz(r) - 38.5, 5.6, { w: 500, col: '#9aa1ad', grp: 'year', key: r * 5 + c });
  });
}
{
  const ox = bx(C0) - 77.5,
    oz = bz(R0) - 30.5;
  for (let m = 0; m < 12; m++) label(MON[m], ox + m * 13 + 6, oz - 1.9, m > 9 ? 2.4 : 2.7, { al: 'c', grp: 'mon', key: m });
  for (let d = 0; d < 30; d++) label(DAY[d], ox + M0 * 13 - 0.7, oz + S0 * 31 + d + 0.5, 0.62, { al: 'right', grp: 'day', key: d, up: 1.2 });
  for (let h = 0; h < 12; h++) label(ZHI[h], ox + M0 * 13 + h + 0.5, oz + S0 * 31 + D0 - 0.55, 0.42, { al: 'c', grp: 'hr', key: h, up: 1.25 });
}
// —— 你的那张盘：按算出来的主星位置现画一张简盘
function drawBoard() {
  const c = document.createElement('canvas');
  c.width = 1356;
  c.height = 1758;
  const g = c.getContext('2d'),
    k = chart(ME.year, ME.month, ME.day, ME.hour),
    F = '"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';
  g.fillStyle = '#fff';
  g.fillRect(0, 0, 1356, 1758);
  g.strokeStyle = '#b9bcc2';
  g.lineWidth = 3;
  g.textBaseline = 'top';
  const CW = 339,
    CH = 439.5,
    AT = { 5: [0, 0], 6: [1, 0], 7: [2, 0], 8: [3, 0], 9: [3, 1], 10: [3, 2], 11: [3, 3], 0: [2, 3], 1: [1, 3], 2: [0, 3], 3: [0, 2], 4: [0, 1] };
  for (let b = 0; b < 12; b++) {
    const [x, y] = AT[b],
      X = x * CW,
      Y = y * CH;
    g.strokeRect(X + 1.5, Y + 1.5, CW, CH);
    if (b === k.ming) {
      g.fillStyle = '#f6e3e1';
      g.fillRect(X + 4, Y + 4, CW - 6, CH - 6);
    }
    g.fillStyle = '#a8322b';
    g.textAlign = 'left';
    g.font = `600 76px ${F}`;
    STARS.filter((_, i) => k.pos[i] === b).forEach((n, i) => [...n].forEach((ch, q) => g.fillText(ch, X + 26 + i * 92, Y + 30 + q * 80)));
    g.font = `600 62px ${F}`;
    g.fillText(PALACES[(k.ming - b + 12) % 12], X + 26, Y + CH - 86);
    g.fillStyle = '#15171b';
    g.textAlign = 'right';
    [GAN[k.stem(b)], ZHI[b]].forEach((ch, q) => g.fillText(ch, X + CW - 26, Y + CH - 154 + q * 70));
  }
  g.textAlign = 'center';
  g.fillStyle = '#15171b';
  g.font = `600 84px ${F}`;
  g.fillText(`${ME.year} 年${MON[M0]}${DAY[D0]}`, 678, 700);
  g.font = `500 60px ${F}`;
  g.fillText(`${ZHI[H0]}时　${FEMALE ? '女' : '男'}　${JU[k.ju]}`, 678, 820);
  g.fillStyle = '#7a7f88';
  g.font = `500 44px ${F}`;
  g.fillText('只画了十四颗主星', 678, 940);
  return c;
}
const boardTex = new THREE.CanvasTexture(drawBoard());
boardTex.anisotropy = 16;
boardTex.colorSpace = THREE.SRGBColorSpace;
boardTex.generateMipmaps = true;
boardTex.minFilter = THREE.LinearMipmapLinearFilter;
const PW = 26,
  PH = (26 * 1758) / 1356,
  board = new THREE.Mesh(
    new THREE.PlaneGeometry(PW, PH).translate(0, PH / 2, 0),
    new THREE.MeshBasicMaterial({ map: boardTex, side: THREE.DoubleSide, color: new THREE.Color(0.8, 0.8, 0.8) }),
  );
board.position.set(FWX, 1, FWZ);
sc.add(board);
// —— 镜头：目标点、距离（取对数插值）、方位、俯角、视角、光圈
const K = [
  // t, tx,ty,tz, dist, az, el, fov, ap
  [0, 0, 0, 10, 1420, -40, 46, 34, 0.0],
  [1.2, 0, 0, 10, 1520, -28, 48, 34, 0.0],
  [2.4, 0, 0, 10, 1660, -18, 50, 34, 0.0],
  [4.2, 0, 0, 10, 1560, 2, 42, 34, 0.0004],
  [6.6, -20, 0, 10, 1500, 20, 38, 34, 0.0006],
  [7.7, -40, 0, 0, 1780, 3, 57, 34, 0.0003],
  [9.6, -40, 0, 4, 1740, 0, 60, 34, 0.0003],
  [10.8, bx(C0) * 0.22, 0, bz(R0) * 0.42, 900, -6, 53, 34, 0.001],
  [12.1, bx(C0) - 20, 0, bz(R0) - 5, 285, -14, 45, 34, 0.003],
  [13.6, FWX + 6, 0, FWZ + 1, 112, -8, 48, 34, 0.004],
  [15.2, FWX + 2, 0.8, FWZ, 30, 0, 52, 34, 0.006],
  [16.5, FWX, 1.0, FWZ, 14, 6, 50, 34, 0.008],
  [17.8, FWX, PH * 0.5, FWZ, 90, -10, 6, 34, 0.0015],
  [20.6, FWX, PH * 0.5, FWZ, 80, 8, 4, 34, 0.0015],
  [21.8, 50, 0, 170, 700, 18, 42, 34, 0.001],
  [22.9, 0, 0, 0, 1800, 12, 56, 34, 0.0003],
  [23.9, -20, 0, 20, 1500, 6, 46, 34, 0.0005],
  [25.1, -60, 4, 60, 520, -14, 22, 34, 0.0016],
  [26.4, 40, 4, -40, 640, -34, 27, 34, 0.0014],
  [27.6, 10, 2, 0, 1150, -26, 42, 34, 0.0006],
  [28.8, 0, 0, 0, 1680, -14, 54, 34, 0.0003],
  [30.8, 0, 0, 0, 1600, 4, 50, 34, 0.0003],
  [32.8, FWX * 0.74, 40, FWZ * 0.83, 640, -20, 20, 34, 0.0008],
  [35.3, FWX, 74, FWZ, 520, -4, 15, 34, 0.0008],
  [36.7, 40, 30, 200, 1050, 2, 38, 34, 0.0006],
  [38.4, 0, 0, 0, 1650, 6, 55, 34, 0],
  [40.8, 0, 0, 0, 1720, 10, 57, 34, 0],
];
const kv = (i, c) => (c === 4 ? Math.log(K[i][4]) : K[i][c]);
const cam = new THREE.PerspectiveCamera(34, W / H, 1, 9000),
  camAt = (t) => {
    let i = 0;
    while (i < K.length - 2 && t >= K[i + 1][0]) i++;
    const t0 = K[i][0],
      t1 = K[i + 1][0],
      dt = t1 - t0,
      x = cl((t - t0) / dt),
      o = [];
    for (let c = 1; c < 9; c++) {
      const p0 = kv(i, c),
        p1 = kv(i + 1, c);
      const sl = (a, b) => (kv(b, c) - kv(a, c)) / (K[b][0] - K[a][0]);
      const tan = (j) => {
        if (j <= 0 || j >= K.length - 1) return 0;
        const a = sl(j - 1, j),
          b = sl(j, j + 1);
        if (a * b <= 0) return 0;
        const h0 = K[j][0] - K[j - 1][0],
          h1 = K[j + 1][0] - K[j][0],
          w1 = 2 * h1 + h0,
          w2 = h1 + 2 * h0;
        return (w1 + w2) / (w1 / a + w2 / b);
      };
      const m0 = tan(i) * dt,
        m1 = tan(i + 1) * dt,
        x2 = x * x,
        x3 = x2 * x;
      o.push(p0 * (2 * x3 - 3 * x2 + 1) + m0 * (x3 - 2 * x2 + x) + p1 * (-2 * x3 + 3 * x2) + m1 * (x3 - x2));
    }
    return o;
  };
// —— 入场：六十块从四面八方飞回来
const rnd = (() => {
  let s = 20261231;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
})();
blocks.forEach((b) => {
  const a = rnd() * 6.283,
    ra = 300 + rnd() * 700;
  b.o = [Math.cos(a) * ra, 160 + rnd() * 620, Math.sin(a) * ra * 0.8 + 60];
  b.q = [(rnd() - 0.5) * 4.2, (rnd() - 0.5) * 3.4, (rnd() - 0.5) * 4.2];
  b.s = -1.0 + rnd() * 1.55;
  b.d = 1.2 + rnd() * 0.25;
});
const e = new THREE.Euler();
function pose(t) {
  blocks.forEach((b) => {
    const p = eo((t - b.s) / b.d),
      q = 1 - p;
    b.me.position.set(bx(b.c) + b.o[0] * q, b.o[1] * q, bz(b.r) + b.o[2] * q);
    e.set(b.q[0] * q, b.q[1] * q, b.q[2] * q);
    b.me.quaternion.setFromEuler(e);
  });
  U.t.value = t;
  U.shadow.value = sm(1.9, 2.6, t);
  // 先一排一排扫过十二生肖，再收到你那一年、那个月、那一天、那个时辰
  let rc = [0, 0, 720, 720],
    dim = 0;
  if (t >= 10.2) {
    dim = sm(10.2, 10.8, t);
    const bx0 = C0 * 144,
      by0 = R0 * 60,
      mx0 = bx0 + M0 * 12;
    rc =
      t < 12.6
        ? [bx0, by0, bx0 + 144, by0 + 60]
        : t < 13.8
          ? [mx0, by0, mx0 + 12, by0 + 60]
          : t < 15.0
            ? [mx0, FY, mx0 + 12, FY + 1]
            : [FX, FY, FX + 1, FY + 1];
  }
  dim *= 1 - sm(20.6, 21.4, t);
  U.rect.value.set(...rc);
  U.dim.value = dim * 0.92;
  U.mono.value = Math.max(sm(20.8, 21.7, t) * (1 - sm(35.6, 36.9, t)), 0.62 * sm(7.1, 7.6, t) * (1 - sm(10.2, 10.9, t)));
  U.lite.value = 1 + 1.3 * sm(31.2, 32, t);
  U.near.value = sm(13, 14.5, t) * (1 - sm(21, 21.8, t));
  U.star.value = sm(11, 12.6, t) * (1 - sm(34, 36, t));
  const c = camAt(t);
  const [tx, ty, tz, ld, az, el, fv, ap] = c,
    d = Math.exp(ld),
    A = (az * Math.PI) / 180,
    E = (el * Math.PI) / 180;
  return { tg: new THREE.Vector3(tx, ty, tz), d, A, E, fv, ap, rc };
}
function labels(t) {
  for (const l of labs) {
    let o = 0;
    const g = l.grp,
      k = l.key;
    if (g === 'zod') o = 0.9 * sm(7.1, 7.6, t) * (k === R0 ? 1 - sm(11.2, 11.9, t) : 1 - sm(10.2, 10.6, t));
    if (g === 'big') {
      const w = 7.25 + Math.floor(k / 5) * 0.045 + (k % 5) * 0.05;
      o = sm(w, w + 0.3, t) * (k === YK ? 1 - sm(11.0, 11.6, t) : 1 - sm(10.2, 10.6, t));
    }
    if (g === 'year')
      o =
        t < 7.2 ? 0.8 * sm(2.6, 3.4, t) * (1 - sm(6.9, 7.2, t)) : (k === YK ? sm(11.2, 11.8, t) : 0.22 * sm(11.2, 11.8, t)) * (1 - sm(14.6, 15.2, t));
    if (g === 'mon') {
      o = sm(11.6, 12.2, t) * (1 - sm(15, 15.6, t));
      if (t > 12.6) o *= k === M0 ? 1 : 0.22;
    }
    if (g === 'day') {
      o = sm(12.9, 13.5, t) * (1 - sm(16.4, 17, t));
      if (t > 13.8) o *= k === D0 ? 1 : 0.25;
    }
    if (g === 'hr') {
      o = sm(14.1, 14.7, t) * (1 - sm(16.6, 17.1, t));
      if (t > 15) o *= k === H0 ? 1 : 0.3;
    }
    l.m.material.opacity = o;
    l.m.visible = o > 0.004;
  }
}
// —— 累积：每帧 SUB 个子帧，一次拿到抗锯齿、运动模糊、景深
const mkRT = () =>
  new THREE.WebGLRenderTarget(W, H, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    depthBuffer: true,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  });
const rtA = mkRT(),
  rtB = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, format: THREE.RGBAFormat, depthBuffer: false });
const mAdd = new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3,
  uniforms: { a: { value: rtA.texture }, k: { value: 1 } },
  vertexShader: vsQ,
  fragmentShader:
    'precision highp float;in vec2 v;out vec4 o;uniform sampler2D a;uniform float k;void main(){o=vec4(min(texture(a,v).rgb,vec3(6.))*k,1.);}',
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendEquation: THREE.AddEquation,
  depthTest: false,
  depthWrite: false,
  transparent: true,
});
const mOut = new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3,
  uniforms: { a: { value: rtB.texture }, ex: { value: 1 }, sd: { value: 0 } },
  vertexShader: vsQ,
  fragmentShader: `precision highp float;in vec2 v;out vec4 o;uniform sampler2D a;uniform float ex,sd;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture(a,v).rgb*ex;vec2 q=v-.5;c*=1.-.55*smoothstep(.35,.85,length(q*vec2(1.1,1.)));c=aces(c);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+sd)-.5)/255.;o=vec4(c,1.);}`,
  depthTest: false,
});
const scA = new THREE.Scene();
scA.add(new THREE.Mesh(quad, mAdd));
const scO = new THREE.Scene();
scO.add(new THREE.Mesh(quad, mOut));
const hal = (i, b) => {
  let f = 1,
    r = 0;
  while (i > 0) {
    f /= b;
    r += f * (i % b);
    i = Math.floor(i / b);
  }
  return r;
};
R.setClearColor(0x000000, 1);
function gl(t) {
  R.setRenderTarget(rtB);
  R.setClearColor(0, 0);
  R.clear();
  for (let s = 0; s < SUB; s++) {
    const tt = Math.max(0, t + (((s + 0.5) / SUB - 0.5) * 0.5) / 30);
    const P = pose(tt);
    labels(tt, P.d);
    const bp = eo((tt - T.board) / 1.1),
      bo = 1 - sm(20.9, 21.5, tt);
    board.visible = tt > T.board && bo > 0.01;
    board.scale.set(Math.max(0.03, bp) * bo + 0.001, Math.max(0.01, bp) * bo + 0.001, 1);
    board.rotation.y = mix(1.5, 0.03, bp);
    const dir = new THREE.Vector3(Math.sin(P.A) * Math.cos(P.E), Math.sin(P.E), Math.cos(P.A) * Math.cos(P.E));
    cam.position.copy(P.tg).addScaledVector(dir, P.d);
    cam.fov = P.fv;
    cam.near = Math.max(0.3, P.d * 0.03);
    cam.far = P.d * 4 + 3500;
    cam.up.set(0, 1, 0);
    cam.lookAt(P.tg);
    const a = hal(s + 1, 2) * 6.2832,
      rr = Math.sqrt(hal(s + 1, 3)) * P.ap * P.d,
      rt = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion),
      up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    cam.position.addScaledVector(rt, Math.cos(a) * rr).addScaledVector(up, Math.sin(a) * rr);
    cam.lookAt(P.tg);
    // 画面主体往上挪，下面留给大字
    const lift = P.lift ?? liftAt(tt);
    cam.setViewOffset(W, H, hal(s + 1, 5) - 0.5, hal(s + 1, 7) - 0.5 + lift * H, W, H);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    U.cam.value.copy(cam.position);
    U.fd.value = P.d;
    U.seed.value = s + 1;
    R.setRenderTarget(rtH);
    R.clear();
    R.render(scH, ocam);
    R.setRenderTarget(rtA);
    R.setClearColor(new THREE.Color(0.003, 0.0036, 0.005), 1);
    R.clear();
    R.render(sc, cam);
    mAdd.uniforms.k.value = 1 / SUB;
    R.setRenderTarget(rtB);
    R.render(scA, ocam);
  }
  mOut.uniforms.ex.value = mix(1, 0.1, sm(36.2, 37.2, t)) * (1 - sm(40.2, 40.8, t) * 0.6);
  mOut.uniforms.sd.value = t;
  R.setRenderTarget(null);
  R.render(scO, ocam);
}
const liftAt = (t) =>
  mix(mix(mix(0.165, 0.135, sm(6.6, 7.6, t)), 0.105, sm(10.5, 12, t)), mix(mix(0.15, 0.11, sm(31, 32.6, t)), 0, sm(35.8, 37.2, t)), sm(20.8, 22, t));
// —— 大字
const ui = document.getElementById('ui'),
  fmt = (n) => Math.round(n).toLocaleString('en-US'),
  fade = (a, b, t, i = 0.28, o = 0.22) => sm(a, a + i, t) * (1 - sm(b - o, b, t));
const tx = (o, y, html) => `<div class="tx" style="opacity:${o.toFixed(3)};transform:translateY(${y.toFixed(1)}px)">${html}</div>`,
  rise = (a, t) => (1 - eo((t - a) / 0.6)) * 26;
const FEAT = [
  ['杀破狼坐命', 129600, '4 张里有 1 张'],
  ['命宫里没有主星', 85824, '约 6 张里有 1 张'],
  ['紫微坐命', 43200, '12 张里有 1 张'],
  ['阳梁昌禄', 12672, '约 41 张里有 1 张'],
];
function text(t) {
  let h = '',
    o;
  if ((o = t < 0.05 ? 1 : 1 - sm(2.05, 2.3, t)) > 0 && t < 2.3) h += tx(o, 0, '<div class="h">你的命盘，在哪一格？</div>');
  if (t >= 2.3 && t < 7.1) {
    o = fade(2.3, 7.1, t, 0.2);
    h += tx(
      o,
      rise(2.3, t),
      `<div class="n">${fmt(518400 * eo((t - 2.3) / 1.3))}<i>张命盘</i></div><div class="s fx">${['60 年', '× 12 个月', '× 30 天', '× 12 时辰', '× 男女'].map((w, i) => `<b style="opacity:${sm(4.2 + i * 0.6, 4.35 + i * 0.6, t)}">${w}</b>`).join('')}</div>`,
    );
  }
  if (t >= 7.2 && t < 11.1) {
    o = fade(7.2, 11.1, t);
    h += tx(o, rise(7.2, t), '<div class="h">找到你出生的那一年</div>');
  }
  if (t >= 11.2 && t < 16.7) {
    o = fade(11.2, 16.7, t);
    const S = [
      [11.2, ME.year + ' 年'],
      [12.6, MON[M0]],
      [13.8, DAY[D0]],
      [15.0, ZHI[H0] + '时'],
    ];
    h += tx(o, 0, `<div class="steps">${S.map(([a, s]) => `<b style="opacity:${sm(a, a + 0.25, t)}">${s}</b>`).join('')}</div>`);
  }
  if (t >= 17.2 && t < 21) {
    o = fade(17.2, 21, t);
    h += tx(o, rise(17.2, t), '<div class="h">每一格，都是一张排好的盘</div>');
  }
  FEAT.forEach(([n, v, r], i) => {
    const a = T.f[i] + 0.02,
      b = T.f[i + 1] - 0.02;
    if (t >= a && t < b) {
      o = fade(a, b, t, 0.18, 0.14);
      h += tx(o, 0, `<div class="k">${n}<em>${r}</em></div><div class="n" style="color:#F3BE55">${fmt(v * eo((t - a) / 0.75))}<i>张</i></div>`);
    }
  });
  if (t >= T.you + 0.3 && t < 35.9) {
    o = fade(T.you + 0.3, 35.9, t, 0.3, 0.3);
    h += tx(o, rise(T.you + 0.3, t), '<div class="k">你的那一张</div><div class="n" style="color:#FF5A4A">1<i>张</i></div>');
  }
  if (t >= 36.5) {
    o = sm(36.95, 37.5, t);
    h += `<div id="end" style="opacity:${o}"><div class="h" style="font-size:132px">518,400 张，全部公开</div><div class="s" style="font-size:56px;margin-top:26px;color:rgba(255,255,255,.78)">你的那一张，排出来看看</div><div style="margin-top:96px;font:700 92px SF Pro Display,Helvetica Neue,Arial">ouranic.cn</div><div class="s" style="font-size:42px;margin-top:10px">github.com/Renhuai123/ziwei-doushu</div></div>`;
  }
  ui.innerHTML = h;
  const sr = document.getElementById('scrim');
  sr.style.opacity = t < 36 ? 1 : 1 - sm(36, 36.6, t);
  sr.style.height = mix(700, 440, sm(16.4, 17.2, t) * (1 - sm(20.9, 21.6, t))) + 'px';
}
window.renderAt = (t) => {
  gl(t);
  text(t);
  return true;
};
window.DUR = DUR;
window.LIVE = LIVE;
window.ME = ME;
window.READY = true;
