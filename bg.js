// Live per-site WebGL backgrounds. Exposes window.FXBG(id, colors, photoUrl)
(()=>{
const LIB=`precision highp float;uniform float t,sy;uniform vec2 R,M;uniform vec3 c1,c2,c3;uniform sampler2D P;varying vec2 v;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
float vor(vec2 p){vec2 i=floor(p),f=fract(p);float d=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=h2(i+g);o=.5+.5*sin(t*.6+6.28*o);d=min(d,length(g+o-f));}return d;}
vec3 ph(vec2 u){return texture2D(P,clamp(u,0.,1.)).rgb;}
`;
const S={
aurora:`vec3 F(vec2 p){float y=p.y+.25*fb(vec2(p.x*1.5+t*.08,t*.05))-.1;vec3 c=c1;
for(int i=0;i<3;i++){float fi=float(i);float b=exp(-pow((y-.2*fi+.15)*6.,2.))*(.6+.4*sin(p.x*3.+t*.4+fi*2.));c+=mix(c2,c3,fi/2.)*b*.55;}
return c+fb(p*40.+t)*.02;}`,
caustic:`vec3 F(vec2 p){vec2 q=p*5.+vec2(t*.12,t*.07);vec2 i=q;float c=1.;for(int k=0;k<5;k++){float tt=t*.35*(1.-3.5/float(k+1));i=q+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(q.x/(sin(i.x+tt)/.005),q.y/(cos(i.y+tt)/.005)));}
c/=5.;c=1.17-pow(c,1.4);float k=clamp(pow(clamp(c,0.,1.),7.),0.,1.);return mix(c1,c3,.16+.1*p.y)+mix(c2,c3,.6)*k*1.1;}`,
silk:`vec3 F(vec2 p){vec2 q=p;q.x+=.3*sin(q.y*2.+t*.3);float w=sin(q.x*4.+fb(q*1.5+t*.1)*4.+t*.4);float d=sin(q.x*4.+.02+fb((q+.01)*1.5+t*.1)*4.+t*.4)-w;
float l=.5+.5*w;float s=pow(clamp(d*30.+.5,0.,1.),3.);return mix(c1,mix(c1,c3,.6),l)+c2*s*.35;}`,
topo:`vec3 F(vec2 p){float e=fb(p*2.2+vec2(t*.03,0))+.15*length(p-M*vec2(R.x/R.y,1.));float l=abs(fract(e*14.)-.5);float line=smoothstep(.06,0.,l*fwidthx(e));
return mix(c1,c3,e*.5)+c2*line*.45;}`,
ink:`vec3 F(vec2 p){vec2 q=vec2(fb(p*1.6+t*.04),fb(p*1.6+vec2(5.2,1.3)-t*.03));vec2 r=vec2(fb(p*1.6+4.*q+vec2(1.7,9.2)+t*.05),fb(p*1.6+4.*q+vec2(8.3,2.8)));float f=fb(p*1.6+4.*r);
vec3 c=mix(c1,c3,clamp(f*f*2.,0.,1.));c=mix(c,c2,clamp(length(q)*.5-.25,0.,.6));return c;}`,
photoflow:`vec3 F(vec2 p){vec2 u=v;u+=.04*vec2(fb(u*3.+t*.1)-.5,fb(u*3.+7.-t*.1)-.5);vec3 c=ph(u*.9+.05);c=mix(c1,c,.55);return c*(.8+.2*fb(u*2.+t*.2));}`,
grid:`vec3 F(vec2 p){vec3 c=c1;float hz=-.05;if(p.y<hz){float z=.35/(hz-p.y);vec2 g=vec2(p.x*z,z+t*.6);vec2 f=abs(fract(g)-.5);float ln=smoothstep(.03*z,0.,min(f.x,f.y));c+=c2*ln*clamp(1.-z*.08,0.,1.)*.8;}
c+=c2*exp(-abs(p.y-hz)*18.)*.5+c3*exp(-length(p-vec2(0.,.25))*3.)*.4;return c;}`,
dust:`vec3 F(vec2 p){vec3 c=mix(c1,c3,.15+.15*p.y);float b=exp(-pow((p.x-p.y*.6-.2+.08*sin(t*.2)),2.)*8.);c+=c2*b*.15;
for(int k=0;k<3;k++){float s=6.+float(k)*7.;vec2 g=p*s+vec2(t*.05*float(k+1),-t*.08);vec2 i=floor(g);vec2 o=h2(i);float d=length(fract(g)-o);c+=c2*smoothstep(.07,0.,d)*(.3+.7*b)*(.4+.6*h(i));}return c;}`,
rain:`vec3 F(vec2 p){vec2 u=v;vec2 g=u*vec2(28.,14.);vec2 i=floor(g);float sp=h(vec2(i.x,0.))*.6+.4;g.y+=t*sp*1.5;i=floor(g);vec2 f=fract(g)-.5;float r=h(i);vec2 dr=vec2(0.);
if(r>.75){float d=length(f*vec2(1.,.6));dr=f*smoothstep(.25,0.,d)*.06;}vec3 c=ph(u*.85+.075+dr);c=mix(c,c1,.45);return c+smoothstep(.02,0.,length(dr))*0.+length(dr)*3.;}`,
marble:`vec3 F(vec2 p){float f=fb(p*2.+t*.03);float m=abs(sin(p.x*3.+p.y*2.+f*9.));float vein=smoothstep(.08,0.,m);return mix(c1,c3,f*.35)+c2*vein*.35-vec3(m*.03);}`,
dapple:`vec3 F(vec2 p){vec2 q=p*1.8+vec2(sin(t*.3)*.15,cos(t*.25)*.1);float d=vor(q);float d2=vor(q*1.7+3.);float l=smoothstep(.0,.5,d)*smoothstep(.0,.45,d2);
return mix(c1,c3,.15)+mix(c2,vec3(1.,.95,.75),.4)*pow(l,1.5)*.28;}`,
storm:`vec3 F(vec2 p){float cl=fb(p*2.+vec2(t*.06,0.))*fb(p*1.2-vec2(t*.03,.0));float fl=step(.985,h(vec2(floor(t*3.),1.)))*exp(-fract(t*3.)*4.);
vec3 c=mix(c1,c3,cl);c+=c2*fl*(.3+cl);float r=fract((p.x*.25+p.y)*30.+t*8.+h(vec2(floor(p.x*80.),2.))*10.);c+=vec3(.05)*step(.97,r);return c;}`,
frost:`vec3 F(vec2 p){float d=vor(p*5.);float e=vor(p*11.+2.);float cr=smoothstep(.04,0.,abs(d-.35))+smoothstep(.03,0.,abs(e-.3))*.6;
vec3 c=mix(c1,c3,.2+p.y*.2);return c+c2*cr*.35*(.6+.4*sin(t+p.x*3.));}`,
halftone:`vec3 F(vec2 p){vec2 g=p*38.;vec2 f=fract(g)-.5;float v0=fb(floor(g)/38.*2.+t*.08);float r=v0*.55;float dt=smoothstep(r,r-.06,length(f));return mix(c1,c2,dt*.55);}`,
rays:`vec3 F(vec2 p){vec2 o=vec2(.55*R.x/R.y,.75);vec2 d=p-o;float a=atan(d.y,d.x);float r=fb(vec2(a*6.,t*.15))*fb(vec2(a*13.,t*.1+3.));float fall=exp(-length(d)*1.2);
return mix(c1,c3,.2)+c2*r*fall*.9+c2*exp(-length(d)*6.)*.4;}`,
plasma:`vec3 F(vec2 p){float s=sin(p.x*3.+t*.5)+sin(p.y*4.-t*.4)+sin((p.x+p.y)*3.+t*.3)+sin(length(p*4.)-t*.6);s*=.25;return mix(mix(c1,c3,.5+.5*s),c2,smoothstep(.7,1.,s)*.6);}`,
chrome:`vec3 F(vec2 p){float e=fb(p*2.5+t*.05);float ex=fb(p*2.5+vec2(.01,0)+t*.05)-e,ey=fb(p*2.5+vec2(0,.01)+t*.05)-e;vec3 N=normalize(vec3(-ex*60.,-ey*60.,1.));
float sp=pow(max(0.,dot(N,normalize(vec3(.4,.5,1.)))),24.);float rim=N.y*.5+.5;return mix(c1,c3,rim*.6)+c2*sp*.7;}`,
lines:`vec3 F(vec2 p){vec2 m=M*vec2(R.x/R.y,1.);float w=.15*exp(-length(p-m)*3.);float y=p.y+w*sin(p.x*10.-t)+.03*sin(p.x*3.+t*.5);float l=abs(fract(y*28.)-.5);
return mix(c1,c3,.15)+c2*smoothstep(.12,.02,l)*.35;}`,
bokeh:`vec3 F(vec2 p){vec3 c=mix(c1,c3,.3*v.y);for(int k=0;k<14;k++){float fk=float(k);vec2 o=vec2(h(vec2(fk,1.))*R.x/R.y,fract(h(vec2(fk,2.))+t*.015*(1.+h(vec2(fk,3.)))));float r=.04+.1*h(vec2(fk,4.));
c+=mix(c2,c3,h(vec2(fk,5.)))*smoothstep(r,r*.85,length(p-o))*.18;}return c;}`,
heat:`vec3 F(vec2 p){vec2 q=p;q.x+=.01*sin(q.y*40.+t*3.)*smoothstep(.6,0.,q.y);vec3 sky=mix(c2,c3,smoothstep(0.,1.,q.y));float sun=exp(-length(q-vec2(.65*R.x/R.y,.55))*7.);
vec3 c=mix(c1,sky,.55)+vec3(1.,.8,.5)*sun*.7;float dune=.25+.05*sin(q.x*3.+1.)+.03*fb(q*4.);c=mix(c,c1,smoothstep(dune+.005,dune-.005,q.y));return c;}`
};
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}';
const hex=h=>{h=h.trim();if(h.startsWith('rgb')){const m=h.match(/[\d.]+/g).map(Number);return [m[0]/255,m[1]/255,m[2]/255]}h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
window.FXBG=(id,cols,photo)=>{
  const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none';document.body.prepend(cv);
  const gl=cv.getContext('webgl',{antialias:false,premultipliedAlpha:false});if(!gl){cv.remove();return}
  gl.getExtension('OES_standard_derivatives');
  let src=LIB+S[id]+'void main(){vec2 p=v;p.x*=R.x/R.y;p.y+=sy*.08;vec3 c=F(p);gl_FragColor=vec4(c,1.);}';
  src=src.replace('fwidthx(e)','1.');
  const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,src));gl.linkProgram(pr);gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n);
  const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([40,40,40]));
  if(photo){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(w=>gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE))};im.src=photo}
  const sc=.6;const size=()=>{cv.width=innerWidth*sc;cv.height=innerHeight*sc;gl.viewport(0,0,cv.width,cv.height)};size();addEventListener('resize',size);
  let m=[.5,.5],tm=[.5,.5];addEventListener('pointermove',e=>tm=[e.clientX/innerWidth,1-e.clientY/innerHeight]);
  const [a,b2,c]=cols.map(hex);const T0=performance.now();
  (function fr(){m=[m[0]+(tm[0]-m[0])*.04,m[1]+(tm[1]-m[1])*.04];gl.uniform1f(U('t'),(performance.now()-T0)/1000);gl.uniform1f(U('sy'),scrollY/innerHeight);gl.uniform2f(U('R'),cv.width,cv.height);gl.uniform2f(U('M'),m[0],m[1]);
    gl.uniform3f(U('c1'),...a);gl.uniform3f(U('c2'),...b2);gl.uniform3f(U('c3'),...c);gl.uniform1i(U('P'),0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(fr)})();
};
})();
