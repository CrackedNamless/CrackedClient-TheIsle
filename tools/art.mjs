// Renders logo, icon sizes and background in headless Chromium. Usage: node art.mjs <outdir>
import fs from "node:fs"; import path from "node:path";
const out = process.argv[2];
const list = await (await fetch("http://127.0.0.1:9445/json")).json();
const ws = new WebSocket(list.find((t) => t.type === "page").webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const p = new Map(); ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); p.get(m.id)?.(m); });
const ev = (x) => new Promise((r) => { p.set(++id, r); ws.send(JSON.stringify({ id, method: "Runtime.evaluate", params: { expression: x, awaitPromise: true, returnByValue: true } })); }).then((m) => { if (m.result.exceptionDetails) throw new Error(JSON.stringify(m.result.exceptionDetails)); return m.result.result.value; });
const icon = (small) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/></linearGradient><radialGradient id="b" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#1f1638"/><stop offset="1" stop-color="#0b0912"/></radialGradient></defs><rect x="8" y="8" width="496" height="496" rx="112" fill="url(#b)" stroke="#8b5cf6" stroke-opacity=".45" stroke-width="8"/><path d="M392 178 L256 100 L120 178 L120 334 L256 412 L392 334" fill="none" stroke="url(#g)" stroke-width="${small ? 78 : 66}" stroke-linejoin="round" stroke-linecap="round"/><path d="M70 214 L150 236 L132 268 L214 262 L190 306 L300 268 L236 270 L262 226 L176 230 L196 196 Z" fill="#0b0912" stroke="#0b0912" stroke-width="${small ? 10 : 18}"/><path d="M70 214 L150 236 L132 268 L214 262 L190 306 L300 268 L236 270 L262 226 L176 230 L196 196 Z" fill="#4cc9e0"/></svg>`;
const png = async (size) => Buffer.from((await ev(`(async()=>{const i=new Image();i.src='data:image/svg+xml;base64,${Buffer.from(icon(size <= 48)).toString("base64")}';await i.decode();const c=document.createElement('canvas');c.width=c.height=${size};const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,${size},${size});return c.toDataURL('image/png')})()`)).split(",")[1], "base64");
fs.writeFileSync(path.join(out, "icon.png"), await png(512));
const sizes = [16, 20, 24, 32, 40, 48, 64, 128, 256], imgs = []; for (const s of sizes) imgs.push(await png(s));
const head = Buffer.alloc(6 + 16 * sizes.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length; sizes.forEach((s, i) => { const o = 6 + 16 * i; head[o] = s % 256; head[o + 1] = s % 256; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(imgs[i].length, o + 8); head.writeUInt32LE(off, o + 12); off += imgs[i].length; });
fs.writeFileSync(path.join(out, "icon.ico"), Buffer.concat([head, ...imgs]));
// background: cracked dark glass with light coming through the fractures
const bg = await ev(`(async()=>{const W=1920,H=1080;let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
const P=[],ex=1330,ey=430;for(let i=0;i<150;i++){const a=R()*6.283,d=Math.pow(R(),.75)*1500;P.push([ex+Math.cos(a)*d,ey+Math.sin(a)*d*.8])}
const g=[];for(let i=0;i<4096;i++)g.push(R());const n=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,h=y-Y,u=f*f*(3-2*f),v=h*h*(3-2*h),q=(a,b)=>g[((a&63)+(b&63)*64)];return (q(X,Y)*(1-u)+q(X+1,Y)*u)*(1-v)+(q(X,Y+1)*(1-u)+q(X+1,Y+1)*u)*v};
const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H),D=im.data;
for(let y=0;y<H;y++)for(let X=0;X<W;X++){const wx=X+(n(X/38,y/38)-.5)*26+(n(X/9,y/9)-.5)*6,wy=y+(n(X/38+20,y/38+9)-.5)*26+(n(X/9+7,y/9+3)-.5)*6;let a=1e9,b=1e9,k=0;for(let i=0;i<150;i++){const dx=P[i][0]-wx,dy=P[i][1]-wy,d=dx*dx+dy*dy;if(d<a){b=a;a=d;k=i}else if(d<b)b=d}
const e=Math.sqrt(b)-Math.sqrt(a),r=Math.hypot(X-ex,(y-ey)*1.25)/1150,m=Math.max(0,1-r),core=Math.exp(-e/2.2)*m*m*1.5,halo=Math.exp(-e/26)*m*m*.55,amb=m*m*m*.22,sh=(g[k*7%4096]-.5)*10*(.4+m),t=n(X/210+3,y/210),cy=t>.62?Math.min(1,(t-.62)*5):0,j=(y*W+X)*4,nz=(R()-.5)*3;
D[j]=11+sh+nz+(139-90*cy)*(halo+amb)+(214-90*cy)*core;D[j+1]=9+sh*.9+nz+(92+90*cy)*(halo+amb)+(196+50*cy)*core;D[j+2]=18+sh*1.5+nz+246*(halo+amb)+255*core;D[j+3]=255}
x.putImageData(im,0,0);return c.toDataURL('image/webp',.86)})()`);
fs.writeFileSync(path.join(out, "bg.webp"), Buffer.from(bg.split(",")[1], "base64")); console.log("art ok"); ws.close();
