(()=>{
const {L,esc,imgs,sc,stars}=C;
const MODE={cinema:'tunnel',gallery:'wall',split:'helix',dusk:'ring',lens:'wave',prints:'sphere',swiss:'wave',luxe:'ring',journey:'sphere',cover:'helix'}[L.y]||'ring';
const LIVE=!['lens','dusk','cinema','prints'].includes(L.y);
const css=getComputedStyle(document.documentElement);
const A=(css.getPropertyValue('--a')||'#e8c07a').trim();
const fine=matchMedia('(pointer:fine)').matches;
const load=src=>new Promise((r,j)=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=j;document.head.appendChild(s)});
const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(fl);
const st=document.createElement('style');st.textContent=`
.fx-pre{position:fixed;inset:0;z-index:9999;background:#0a0a0a;color:#f2efe9;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(20px,4vw,48px);font-family:'JetBrains Mono',monospace;transition:transform 1s cubic-bezier(.8,0,.2,1)}
.fx-pre.go{transform:translateY(-100%)}
.fx-pre .n{font-size:13px;letter-spacing:.08em;opacity:.7}
.fx-pre .c{font-size:clamp(80px,16vw,240px);line-height:.8;font-weight:500;letter-spacing:-.05em;align-self:flex-end}
.fx-pre .b{height:1px;background:rgba(255,255,255,.15);position:relative}.fx-pre .b i{position:absolute;inset:0 auto 0 0;background:${A};width:0}
.fx-grain{position:fixed;inset:-50%;z-index:9990;pointer-events:none;opacity:.06;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:fxg 1s steps(4) infinite}
@keyframes fxg{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-2%,-1%)}}
.fx-cur{position:fixed;left:0;top:0;z-index:9995;pointer-events:none;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;mix-blend-mode:difference;transition:width .35s,height .35s,margin .35s;display:grid;place-items:center;font:500 11px 'JetBrains Mono',monospace;color:#000;letter-spacing:.06em}
.fx-cur.big{width:84px;height:84px;margin:-42px 0 0 -42px}
.fx-cur.link{width:44px;height:44px;margin:-22px 0 0 -22px}
.fx-dock{position:fixed;left:50%;bottom:18px;transform:translate(-50%,140%);z-index:9980;display:flex;align-items:center;gap:6px;padding:6px;border-radius:16px;background:rgba(18,18,20,.55);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border:1px solid rgba(255,255,255,.14);box-shadow:0 20px 50px -20px rgba(0,0,0,.6);font-family:'JetBrains Mono',monospace;font-size:12px;color:#fff;transition:transform .9s cubic-bezier(.2,.8,.2,1);white-space:nowrap}
.fx-dock.on{transform:translate(-50%,0)}
.fx-dock a,.fx-dock span{padding:10px 14px;border-radius:11px;letter-spacing:.04em;color:#fff;text-decoration:none}
.fx-dock a:hover{background:rgba(255,255,255,.1)}
.fx-dock .dot{width:7px;height:7px;border-radius:50%;background:#3ddc84;box-shadow:0 0 10px #3ddc84;padding:0;margin-left:10px}
.fx-dock .call{background:${A};color:#111;font-weight:500}
.fx-sp{position:relative;height:320vh;background:#08080a;color:#f2efe9}
.fx-sp .stg{position:sticky;top:0;height:100vh;overflow:hidden}
.fx-sp canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab}
.fx-sp canvas:active{cursor:grabbing}
.fx-sp .ov{position:absolute;inset:0;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,4vw,52px) clamp(22px,4vw,52px) 96px}
.fx-sp .tp{display:flex;justify-content:space-between;font:500 12px 'JetBrains Mono',monospace;letter-spacing:.06em;opacity:.75;text-transform:uppercase}
.fx-sp h2{font-family:inherit;font-size:clamp(40px,6vw,96px);line-height:.92;letter-spacing:-.03em;font-weight:600;max-width:12ch;color:#fff;mix-blend-mode:difference}
.fx-sp .bt{display:flex;justify-content:space-between;align-items:flex-end;gap:30px}
.fx-sp .q{max-width:420px;font-size:16px;line-height:1.5;opacity:.85;transition:opacity .6s}
.fx-sp .q b{display:block;color:${A};letter-spacing:3px;margin-bottom:6px}
.fx-sp .pr{font:500 12px 'JetBrains Mono',monospace;text-align:right;opacity:.75}
.fx-sp .pr i{display:block;width:160px;height:1px;background:rgba(255,255,255,.2);margin-top:10px;position:relative}.fx-sp .pr i u{position:absolute;inset:0 auto 0 0;background:${A};width:0}
.fx-live{position:absolute;display:block;pointer-events:auto}
@media(max-width:800px){.fx-dock .hide{display:none}.fx-sp{height:220vh}}
@media(prefers-reduced-motion:reduce){.fx-grain{animation:none}}
`;document.head.appendChild(st);

// preloader
const pre=document.createElement('div');pre.className='fx-pre';pre.innerHTML=`<div class="n">${esc(L.n)} — ${esc(L.c)}</div><div><div class="c">0</div><div class="b"><i></i></div></div>`;document.body.appendChild(pre);
const cEl=pre.querySelector('.c'),bEl=pre.querySelector('.b i');let t0=performance.now();
(function pl(){const k=Math.min(1,(performance.now()-t0)/1500),e=1-Math.pow(1-k,3);cEl.textContent=Math.round(e*100);bEl.style.width=e*100+'%';if(k<1)requestAnimationFrame(pl);else{pre.classList.add('go');setTimeout(()=>pre.remove(),1000)}})();
document.body.insertAdjacentHTML('beforeend','<div class="fx-grain"></div>');

// dock
const dock=document.createElement('div');dock.className='fx-dock';
dock.innerHTML=`<span class="dot"></span><span class="hide">${esc(L.n.length>24?L.n.split(' ').slice(0,2).join(' '):L.n)}</span><a href="#fx3d" class="hide">Work</a><a href="${C.sms('Hi '+L.n+', I saw your website and would like a quote.')}">Text</a><a class="call" href="tel:${L.t}">Call ${esc(L.p)}</a>`;
document.body.appendChild(dock);addEventListener('scroll',()=>dock.classList.toggle('on',scrollY>innerHeight*.6),{passive:true});

// cursor
if(fine){const cu=document.createElement('div');cu.className='fx-cur';document.body.appendChild(cu);let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;const t=e.target;const cv=t.closest&&t.closest('.fx-sp canvas');const ln=t.closest&&t.closest('a,button');cu.classList.toggle('big',!!cv);cu.classList.toggle('link',!cv&&!!ln);cu.textContent=cv?'DRAG':''});
(function cl(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;cu.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(cl)})()}

// spatial section
const sp=document.createElement('section');sp.className='fx-sp';sp.id='fx3d';
sp.innerHTML=`<div class="stg"><canvas></canvas><div class="ov"><div class="tp"><span>Recent work / ${esc(L.c)}</span><span>${fine?'Drag to explore':'Swipe to explore'}</span></div><div class="bt"><div><h2>Real jobs. Real ${esc(C.p.w)}.</h2></div><div><div class="q"><b>${stars}</b><span></span></div></div><div class="pr">${sc} / ${L.rv} reviews<i><u></u></i></div></div></div></div>`;
const anchor=document.getElementById('contact')||document.querySelector('.cta,.after,.sub,.letters,.qs')||document.querySelector('footer');
anchor?anchor.parentNode.insertBefore(sp,anchor):document.body.appendChild(sp);
const qEl=sp.querySelector('.q span');let qi=0;const nq=()=>{qEl.parentNode.style.opacity=0;setTimeout(()=>{const r=L.r[qi++%L.r.length];qEl.textContent='“'+(r.length>170?r.slice(0,170)+'…':r)+'”';qEl.parentNode.style.opacity=1},600)};nq();setInterval(nq,6500);

// live hero image (WebGL)
function live(img){
  const cv=document.createElement('canvas');cv.className='fx-live';const gl=cv.getContext('webgl',{premultipliedAlpha:false});if(!gl)return;
  const place=()=>{cv.style.left=img.offsetLeft+'px';cv.style.top=img.offsetTop+'px';cv.style.width=img.offsetWidth+'px';cv.style.height=img.offsetHeight+'px';const d=Math.min(2,devicePixelRatio);cv.width=img.offsetWidth*d;cv.height=img.offsetHeight*d;gl.viewport(0,0,cv.width,cv.height)};
  const vs='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}';
  const fs=`precision highp float;varying vec2 v;uniform sampler2D T;uniform float t,ar,ir,h;uniform vec2 m,vel;
  void main(){vec2 u=v;float s=ar/ir;vec2 sc=s>1.?vec2(1.,1./s):vec2(s,1.);u=(u-.5)*sc/(1.04+.03*sin(t*.15))+.5;
  vec2 d=v-m;d.x*=ar;float r=length(d);float rp=sin(r*38.-t*5.)*exp(-r*5.)*.014*h;
  u+=normalize(d+1e-4)*rp;u.y+=sin(u.x*9.+t*.8)*.0025;u.x+=cos(u.y*7.+t*.6)*.0025;
  float k=min(length(vel)*.012,.006)+.0006*h;vec3 c=vec3(texture2D(T,u+vec2(k,0)).r,texture2D(T,u).g,texture2D(T,u-vec2(k,0)).b);
  float vg=smoothstep(1.25,.3,length(v-.5));c*=mix(.82,1.,vg);c+=rp*2.;gl_FragColor=vec4(c,1.);}`;
  const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n);const tx=gl.createTexture();
  const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(w=>gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    img.after(cv);if(getComputedStyle(img.parentNode).position==='static')img.parentNode.style.position='relative';place();img.style.visibility='hidden';addEventListener('resize',place);
    let m=[.5,.5],tm=[.5,.5],h=0,th=0,lv=[0,0];const T0=performance.now();
    cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();tm=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];th=1});cv.addEventListener('pointerleave',()=>th=0);
    (function fr(){const t=(performance.now()-T0)/1000;if(th===0&&!fine){tm=[.5+.3*Math.sin(t*.5),.5+.25*Math.cos(t*.37)];}
      const pm=m.slice();m=[m[0]+(tm[0]-m[0])*.08,m[1]+(tm[1]-m[1])*.08];lv=[(m[0]-pm[0])*60,(m[1]-pm[1])*60];h+=((fine?th:.6)-h)*.05;
      gl.uniform1f(U('t'),t);gl.uniform1f(U('ar'),cv.width/cv.height);gl.uniform1f(U('ir'),im.width/im.height);gl.uniform1f(U('h'),h);gl.uniform2f(U('m'),m[0],m[1]);gl.uniform2f(U('vel'),lv[0],lv[1]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(fr)})()};
  im.src=img.currentSrc||img.src;
}
if(LIVE)setTimeout(()=>{let best=null,ba=0;document.querySelectorAll('img').forEach(i=>{const r=i.getBoundingClientRect();if(r.top<innerHeight*.9&&r.width>220&&!i.closest('.fx-sp')){const a=r.width*r.height;if(a>ba){ba=a;best=i}}});if(best)live(best)},60);

Promise.all([load('https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js'),load('https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js').catch(()=>0)]).then(()=>{
  if(window.Lenis&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!window.__noLenis){const le=new Lenis({lerp:.09});(function r(t){le.raf(t);requestAnimationFrame(r)})(0);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();le.scrollTo(t,{offset:a.getAttribute('href')==='#fx3d'?innerHeight*.4:0})}}))}
  space();
});

function space(){
  const T=THREE,cv=sp.querySelector('canvas');const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=T.sRGBEncoding;
  const S=new T.Scene();S.background=new T.Color('#08080a');S.fog=new T.Fog('#08080a',8,MODE==='tunnel'?34:22);
  const cam=new T.PerspectiveCamera(45,1,.1,100);const G=new T.Group();S.add(G);
  const src=L.i.map(u=>'https://lh3.googleusercontent.com/'+u+'=w1200-h900-k-no');
  const N=MODE==='wave'?15:MODE==='sphere'?18:MODE==='tunnel'?16:12;const ld=new T.TextureLoader();ld.setCrossOrigin('anonymous');
  const tex=src.map(u=>{const t=ld.load(u);t.encoding=T.sRGBEncoding;return t});
  const planes=[];
  for(let i=0;i<N;i++){const w=MODE==='sphere'?1.5:2.6,h=w*.72;let geo=new T.PlaneGeometry(w,h,24,1);
    if(MODE==='ring'||MODE==='wall'){const rad=MODE==='ring'?5.2:9;const p=geo.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),a=x/rad;p.setX(k,Math.sin(a)*rad);p.setZ(k,Math.cos(a)*rad-rad)}geo.computeVertexNormals()}
    const mat=new T.MeshBasicMaterial({map:tex[i%tex.length],side:T.DoubleSide,transparent:true,opacity:1});const m=new T.Mesh(geo,mat);
    if(MODE==='ring'){const a=i/N*Math.PI*2;m.position.set(Math.sin(a)*5.2,0,Math.cos(a)*5.2);m.rotation.y=a}
    else if(MODE==='wall'){const col=i%6,row=Math.floor(i/6);const a=(col-2.5)*.31;m.position.set(Math.sin(a)*9,(row-.5)*2.15,Math.cos(a)*9-9);m.rotation.y=a}
    else if(MODE==='helix'){const a=i*.62;m.position.set(Math.sin(a)*4.6,(i-N/2)*.62,Math.cos(a)*4.6);m.rotation.y=a}
    else if(MODE==='sphere'){const y=1-(i+.5)/N*2,r=Math.sqrt(1-y*y),a=i*2.39996;m.position.set(Math.cos(a)*r*4.2,y*4.2,Math.sin(a)*r*4.2);m.lookAt(m.position.clone().multiplyScalar(2))}
    else if(MODE==='tunnel'){const side=i%4,z=-i*2.4;const P=[[-2.3,0],[2.3,0],[0,1.7],[0,-1.7]][side];m.position.set(P[0],P[1],z);m.rotation.y=side===0?Math.PI/2.6:side===1?-Math.PI/2.6:0;m.rotation.x=side===2?Math.PI/2.6:side===3?-Math.PI/2.6:0}
    else{const col=i%5,row=Math.floor(i/5);m.position.set((col-2)*2.9,(row-1)*2.15,0);m.userData.g=[col,row]}
    m.userData.base=m.position.clone();G.add(m);planes.push(m)}
  if(MODE==='wave'){G.rotation.x=-.5;G.rotation.z=.12}
  let rot=0,vel=0,drag=false,lx=0,ly=0,tilt=0,tt=0;const ray=new T.Raycaster(),mp=new T.Vector2(9,9);
  cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);tt=mp.y*.15;if(drag){vel=(e.clientX-lx)*.004;rot+=vel;lx=e.clientX}});
  addEventListener('pointerup',()=>drag=false);cv.addEventListener('pointerleave',()=>mp.set(9,9));
  const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
  const prU=sp.querySelector('.pr u');const T0=performance.now();let hov=null;
  (function fr(){const t=(performance.now()-T0)/1000;const r=sp.getBoundingClientRect();const p=Math.min(1,Math.max(0,-r.top/(sp.offsetHeight-innerHeight)));prU.style.width=p*100+'%';
    if(!drag){vel*=.94;rot+=vel+(fine?0:.0015)}tilt+=(tt-tilt)*.05;
    if(MODE==='ring'){cam.position.set(0,2.2+tilt*3,12.5-p*2);cam.lookAt(0,.9,0);G.rotation.y=rot+p*Math.PI*1.4+t*.04}
    else if(MODE==='wall'){cam.position.set(Math.sin(rot*.5)*2,tilt*3,6-p*3);cam.lookAt(Math.sin(rot*.5)*3,0,-9)}
    else if(MODE==='helix'){cam.position.set(0,0,12);cam.lookAt(0,0,0);G.rotation.y=rot+p*Math.PI*2+t*.05;G.position.y=-(p-.5)*7;G.rotation.x=tilt}
    else if(MODE==='sphere'){cam.position.set(0,0,11-p*3);cam.lookAt(0,0,0);G.rotation.y=rot+t*.08+p*2;G.rotation.x=tilt*2+p*.6}
    else if(MODE==='tunnel'){cam.position.set(Math.sin(rot)*.8,tilt*2,4-p*(N*2.4-4));cam.lookAt(Math.sin(rot)*.4,0,cam.position.z-8)}
    else{G.position.x=-rot*2+(p-.5)*-4;cam.position.set(0,-1+tilt*2,10-p*2);cam.lookAt(0,0,0);planes.forEach(m=>{const [c,w]=m.userData.g;m.position.z=Math.sin(c*.9+w*.7+t*1.2)*.6;m.rotation.x=Math.cos(c*.9+t*1.2)*.12})}
    ray.setFromCamera(mp,cam);const hit=ray.intersectObjects(planes)[0];hov=hit?hit.object:null;
    planes.forEach(m=>{const k=m===hov?1.08:1;m.scale.lerp(new T.Vector3(k,k,k),.12)});
    R.render(S,cam);requestAnimationFrame(fr)})();
}
})();
