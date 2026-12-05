/* shared core for bespoke previews: expects window.L */
(()=>{const L=window.L;
const T={
pool:{w:'pools',s:[['Custom pool builds','Designed around your yard and how you live'],['Remodels and resurfacing','New plaster, tile and coping'],['Outdoor living','Kitchens, fire features and shade'],['Equipment upgrades','Quieter pumps, smarter controls'],['Spas and water features','The finishing touches']],cta:'Get a free design consult',sub:'Custom pools and outdoor living across {c}, built by a local team your neighbors already trust.',end:'Ready for the best backyard on the street?'},
land:{w:'landscapes',s:[['Landscape design','Planned around how you use your yard'],['Hardscapes and patios','Pavers, stone and walls built to last'],['Planting','The right plants for {c} weather'],['Outdoor lighting','Your yard, after dark'],['Lawn and maintenance','Kept sharp all year']],cta:'Book a design visit',sub:'Landscape design and build across {c}, from first sketch to the last plant.',end:'Let’s build the yard you keep putting off.'},
roof:{w:'roofs',s:[['Roof replacement','Tear-off to final nail, cleaned up daily'],['Roof repair','Leaks found and fixed fast'],['Storm damage','Insurance claims handled with you'],['Inspections','Know before it leaks'],['Gutters','Water off the roof, away from the house']],cta:'Get a free roof inspection',sub:'Roof replacement, repair and storm restoration across {c}, done right the first time.',end:'Your next roof, done right once.'},
hvac:{w:'comfort',s:[['AC repair','Fast help when it’s hot'],['Heating repair','Warm again, quickly'],['New systems','Sized right, installed right'],['Maintenance plans','Fewer surprise breakdowns'],['Indoor air quality','Cleaner air at home']],cta:'Book a service call',sub:'Heating and cooling repair, maintenance and installs across {c}. Honest prices, no upselling.',end:'Too hot or too cold? Let’s fix it today.'},
spa:{w:'skin',s:[['Injectables','Subtle, natural-looking results'],['Facials and peels','Skin that glows for weeks'],['Laser treatments','Precise, gentle, effective'],['Body contouring','Shape without surgery'],['Consultations','Honest advice before anything else']],cta:'Book a consultation',sub:'Medical aesthetics in {c} with real expertise, honest advice and results that look like you.',end:'Your best skin starts with a conversation.'},
psvc:{w:'pools',s:[['Weekly pool service','Same tech, same day, every week'],['Green-to-clean recovery','Swamp back to swimmable, fast'],['Equipment repair','Pumps, filters, heaters and salt cells'],['Acid washes and drains','A fresh start for tired water'],['Honest inspections','Only what you actually need']],cta:'Get a free pool check',sub:'Weekly pool service and repairs across {c}, from a local team that tells you the truth.',end:'Never worry about your pool again.'},
roofc:{w:'roofs',s:[['TPO roof replacement','Installed while your business stays open'],['Roof coatings','Extend the roof you have, for less'],['Leak detection and repair','Found at the source, fixed for good'],['Inspections','Catch problems before tenants do'],['Maintenance plans','Fewer emergencies, longer roof life']],cta:'Book a free roof inspection',sub:'Commercial flat roofing across {c}: TPO, coatings and repairs with minimal disruption to your business.',end:'Your roof, sorted. Your business, uninterrupted.'},
conc:{w:'concrete',s:[['Driveways','Poured, finished and sealed properly'],['Patios','Stamped, stained or brushed'],['Foundations and slabs','Level, strong and on schedule'],['Decorative concrete','Finishes that look like stone'],['Repairs','Cracks and settling, fixed']],cta:'Get a free estimate',sub:'Concrete driveways, patios and slabs across {c}, poured right and finished clean.',end:'Solid work starts with one call.'}};
const p=T[L.k]||T.conc;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=t=>t.replace(/{c}/g,L.c);
const img=(u,w=1600,h=1200)=>'https://lh3.googleusercontent.com/'+u+`=w${w}-h${h}-k-no`;
const imgs=L.i.map(u=>img(u)),med=L.i.map(u=>img(u,1000,1000));
const sc=(+L.sc).toFixed(1),stars='★★★★★';
const sms=b=>`sms:${L.t}?&body=${encodeURIComponent(b)}`;
const fonts=list=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+list.map(x=>'family='+x.replace(/ /g,'+')).join('&')+'&display=swap';document.head.appendChild(l)};
const reveal=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.rv').forEach(el=>io.observe(el))};
const magnet=()=>document.querySelectorAll('.mg').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
const pad=n=>String(n).padStart(2,'0');
const quote=(i)=>L.r[i%L.r.length];
const H=L.h||['Built right.','Rated '+sc+'.'];
document.title=L.n+' | '+L.c;
window.C={L,p,esc,f,imgs,med,sc,stars,sms,fonts,reveal,magnet,pad,quote,H,img,svc:p.s.map(x=>[x[0],f(x[1])])};
})();

;(()=>{const run=()=>{const B=/^(localhost|127\.)/.test(location.hostname)?'/':'https://raw.githubusercontent.com/owendonovanfreelance-maker/site-preview-videos/main/';fetch(B+'fx.js',{cache:'no-cache'}).then(r=>r.text()).then(t=>{const s=document.createElement('script');s.textContent=t;document.body.appendChild(s)}).catch(()=>{})};document.readyState==='loading'?addEventListener('DOMContentLoaded',run):setTimeout(run,0)})();
