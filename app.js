/* Portfolio site script. All content comes from data/profile.json and data/projects.json (edited through Pages CMS). */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// allow https links and files inside this site (e.g. /media/clip.mp4)
// files from the admin are saved as /media/name; strip the leading slash so the site also works in a subfolder (e.g. username.github.io/portfolio/)
const safe=u=>{u=String(u||'').trim();if(/^https:\/\//i.test(u))return u;if(/^\/media\//.test(u))return u.slice(1);if(/^media\//.test(u))return u;return /^\/(?!\/)/.test(u)?u.slice(1):''};
let data={profile:{},projects:[]}, filter='All';

const ARR='<svg class="art" viewBox="0 0 36 28" aria-hidden="true"><path d="M3 4Q8 22 30 20"/><path d="M23 14l7 6l-8 4"/></svg>';
const ART={
quadruped:`<path d="M30 136H210"/><path class="f" d="M40 136l-6 7M58 136l-6 7M76 136l-6 7M94 136l-6 7M112 136l-6 7M130 136l-6 7M148 136l-6 7M166 136l-6 7M184 136l-6 7M202 136l-6 7"/><rect x="62" y="52" width="104" height="30" rx="9"/><rect x="164" y="56" width="22" height="20" rx="5"/><rect x="170" y="46" width="12" height="10" rx="2"/><path class="f" d="M143 82L152 107L138 130M87 82L78 107L92 130"/><circle cx="150" cy="80" r="5"/><circle cx="80" cy="80" r="5"/><path d="M150 80L160 106L146 131M80 80L70 106L84 131"/><circle cx="160" cy="106" r="4"/><circle cx="70" cy="106" r="4"/><path class="f" d="M62 34H186M62 29v10M186 29v10"/><text class="t" x="106" y="26">0.70 m</text>`,
hexapod:`<ellipse cx="120" cy="80" rx="38" ry="22"/><circle cx="120" cy="52" r="7"/><path d="M92 68L60 50L42 74M86 80L52 76L34 102M92 92L62 110L48 134M148 68L180 50L198 74M154 80L188 76L206 102M148 92L178 110L192 134"/><circle cx="60" cy="50" r="3"/><circle cx="52" cy="76" r="3"/><circle cx="62" cy="110" r="3"/><circle cx="180" cy="50" r="3"/><circle cx="188" cy="76" r="3"/><circle cx="178" cy="110" r="3"/><path class="f" d="M120 62V100M100 80H140"/><text class="t" x="96" y="156">top view</text>`,
rover:`<path d="M24 132H216"/><rect x="50" y="74" width="140" height="32" rx="5"/><rect x="78" y="62" width="44" height="12" rx="2"/><circle cx="80" cy="112" r="18"/><circle cx="80" cy="112" r="5"/><circle cx="160" cy="112" r="18"/><circle cx="160" cy="112" r="5"/><path d="M150 74V42"/><rect x="136" y="28" width="28" height="14" rx="3"/><circle cx="164" cy="35" r="4"/><path d="M62 74L56 36"/><circle cx="56" cy="32" r="3"/><path class="f" d="M176 28q8 6 0 12M184 22q14 12 0 24"/><text class="t" x="84" y="56">pi 5</text>`,
dock:`<rect x="44" y="114" width="152" height="16" rx="5"/><rect x="56" y="34" width="128" height="80" rx="9"/><rect x="66" y="44" width="108" height="60" rx="3"/><rect x="136" y="24" width="12" height="10" rx="2"/><rect x="152" y="24" width="12" height="10" rx="2"/><rect x="168" y="24" width="12" height="10" rx="2"/><text class="t big" x="78" y="86">12:41</text><path d="M160 54a9 9 0 1 0 9 13a7 7 0 1 1 -9 -13z"/>`,
moji:`<circle class="dot" cx="90" cy="32" r="3"/><circle class="dot" cx="105" cy="32" r="3"/><circle class="dot" cx="120" cy="32" r="3"/><circle class="dot" cx="135" cy="32" r="3"/><circle class="dot" cx="150" cy="32" r="3"/><rect x="70" y="40" width="100" height="88" rx="14"/><rect x="84" y="52" width="72" height="40" rx="4"/><rect x="99" y="61" width="14" height="22" rx="6"/><rect x="127" y="61" width="14" height="22" rx="6"/><rect x="84" y="102" width="14" height="14" rx="3"/><rect x="104" y="102" width="14" height="14" rx="3"/><rect x="124" y="102" width="14" height="14" rx="3"/><rect x="144" y="102" width="14" height="14" rx="3"/><path d="M88 111l3-4l3 4M108 107l3 4l3-4M129 106l4 3l-4 3M148 106l6 6M154 106l-6 6"/>`,
cap:`<path d="M58 104Q58 42 120 42Q182 42 182 104Z"/><path d="M182 104Q208 102 222 114H180"/><rect x="186" y="90" width="28" height="11" rx="2"/><circle cx="210" cy="95" r="3"/><path class="f" d="M120 44V104M88 50Q100 76 98 104M152 50Q140 76 142 104"/><circle class="dot" cx="70" cy="96" r="2.5"/><circle class="dot" cx="82" cy="96" r="2.5"/><circle class="dot" cx="94" cy="96" r="2.5"/><circle class="dot" cx="106" cy="96" r="2.5"/><circle class="dot" cx="118" cy="96" r="2.5"/><circle class="dot" cx="130" cy="96" r="2.5"/><circle class="dot" cx="142" cy="96" r="2.5"/><circle class="dot" cx="154" cy="96" r="2.5"/><circle class="dot" cx="166" cy="96" r="2.5"/><path d="M84 140Q90 118 100 104"/><text class="t" x="34" y="152">27 motors inside</text>`,
band:`<rect x="26" y="70" width="188" height="22" rx="11"/><rect x="90" y="50" width="60" height="58" rx="14"/><text class="t" x="104" y="86">SOS</text><circle cx="120" cy="100" r="3"/><path class="f" d="M160 50q8 8 0 16M168 44q14 14 0 28M176 38q20 20 0 40"/>`,
boat:`<path d="M20 122q10-6 20 0q10 6 20 0q10-6 20 0q10 6 20 0q10-6 20 0q10 6 20 0q10-6 20 0q10 6 20 0q10-6 20 0q10 6 20 0"/><path d="M40 92H204L186 116H58Z"/><rect x="96" y="66" width="56" height="26" rx="3"/><path d="M70 92V48H96"/><circle cx="70" cy="48" r="6"/><path class="f" d="M64 48V134"/><rect x="58" y="134" width="12" height="14" rx="2"/><circle cx="210" cy="110" r="6"/><path d="M204 110h12"/>`,
dispenser:`<rect x="60" y="34" width="120" height="98" rx="10"/><circle cx="120" cy="82" r="28"/><path d="M120 54V110M96 68L144 96M96 96L144 68"/><circle cx="120" cy="82" r="5"/><rect x="72" y="42" width="28" height="10" rx="2"/><rect x="102" y="118" width="36" height="9" rx="3"/><rect x="186" y="120" width="24" height="10" rx="5"/><path class="f" d="M140 124Q164 132 184 126"/>`,
meter:`<rect x="40" y="36" width="96" height="96" rx="9"/><rect x="52" y="48" width="72" height="34" rx="3"/><text class="t" x="66" y="71">kWh</text><circle cx="64" cy="106" r="7"/><path d="M80 100h40M80 112h28"/><rect x="158" y="70" width="58" height="38" rx="5" transform="rotate(-10 187 89)"/><path class="f" d="M150 64q-8 10 0 20M144 58q-14 16 0 32"/><path d="M188 22l-10 18h10l-8 16"/>`,
trust:`<rect x="66" y="22" width="92" height="120" rx="4"/><path d="M80 40H144M80 52H130M80 64H138"/><rect x="80" y="84" width="40" height="40"/><rect x="85" y="89" width="10" height="10"/><rect x="105" y="89" width="10" height="10"/><rect x="85" y="109" width="10" height="10"/><path d="M106 108h6v6h-6zM112 117h5"/><circle cx="166" cy="114" r="20"/><path d="M156 114l7 7l13-14"/>`,
jetbot:`<path d="M20 132H220"/><rect x="60" y="74" width="84" height="38" rx="7"/><circle cx="76" cy="116" r="13"/><circle cx="128" cy="116" r="13"/><path d="M128 74V58"/><rect x="116" y="44" width="26" height="16" rx="3"/><circle cx="142" cy="52" r="3"/><path d="M196 128Q182 108 196 88Q200 102 208 104Q216 118 196 128Z"/><rect class="f" x="178" y="80" width="40" height="52"/><text class="t" x="180" y="74">fire</text><path class="f" d="M146 54L176 90"/>`
};
const artSVG=(k,label)=>`<svg class="art d" data-anim viewBox="0 0 240 160" role="img" aria-label="${esc(label)}"><g filter="url(#rough)">${ART[k]||ART.rover}</g></svg>`;
const slugOf=p=>String(p.id||p.title||'project').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'project';
const ytId=u=>{const m=String(u||'').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);return m?m[1]:''};

/* ---------- drawing + scroll animations ---------- */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.write').forEach(w=>w.classList.add('in'));io.unobserve(e.target)}}),{threshold:.2}):null;
function prep(root=document){
  $$('svg.d',root).forEach(svg=>{let i=0;$$('path,line,rect,circle,ellipse,polyline,polygon',svg).forEach(el=>{if(el.closest('marker')||el.classList.contains('dot')||el.classList.contains('f')||el.classList.contains('pl'))return;el.setAttribute('pathLength','1');el.classList.add('pl');el.style.setProperty('--i',i++)})});
  $$('[data-anim]:not(.in)',root).forEach(el=>{if(io)io.observe(el);else{el.classList.add('in');el.querySelectorAll('.write').forEach(w=>w.classList.add('in'))}});
}

/* ---------- rendering ---------- */
function renderProfile(){
  const p=data.profile;
  document.documentElement.dataset.hand=p.hand==='marker'?'marker':'pen';
  $$('[data-k]').forEach(el=>{const v=p[el.dataset.k];if(v)el.textContent=v});
  const hs=$('#heroScr'),hv=safe(p.heroVideo);
  if(hv){hs.dataset.c||(hs.dataset.c=hs.innerHTML);hs.innerHTML=`<video src="${esc(hv)}" autoplay muted loop playsinline></video>`;
    hs.querySelector('video').addEventListener('error',()=>{hs.innerHTML=hs.dataset.c;prep(hs)})}
  const ap=$('#aboutPhoto'),ph=safe(p.photo);if(ph){ap.src=ph;ap.hidden=false}
  $('#hl').innerHTML=(p.highlights||[]).map(h=>`<li>${ARR}${esc(h)}</li>`).join('');
  $('#tools').innerHTML=(p.tools||[]).map(t=>`<div class="bin glass"><h3>${esc(t.group)}</h3><ul>${String(t.items||'').split(',').map(s=>s.trim()).filter(Boolean).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`).join('');
  const L=[['Email',p.email&&('mailto:'+p.email),p.email],['GitHub',safe(p.github)],['LinkedIn',safe(p.linkedin)],['Résumé',safe(p.resume)]].filter(x=>x[1]);
  $('#links').innerHTML=L.length?L.map(([l,u,t])=>`<a class="btn${l==='Email'?' solid':''}" href="${esc(u)}" target="_blank" rel="noopener">${esc(t?l+': '+t:l)} ↗</a>`).join(''):`<span class="blank">contact links go here (add them in the admin, under Profile)</span>`;
  const d1=safe(p.doodle),d2=safe(p.doodle2);
  if(d1){const img=$('#dood1');img.src=d1;img.style.display='block';$('#eng').closest('svg').style.display='none'}
  if(d2)$('#dood2wrap').innerHTML=`<img src="${esc(d2)}" alt="Doodle of ${esc(p.name)}">`;
}
function renderChips(){
  const cats=['All',...new Set(data.projects.map(p=>p.cat).filter(Boolean))];
  if(!cats.includes(filter))filter='All';
  $('#chips').innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c===filter}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
}
const photoOf=p=>safe(p.cover)||(p.gallery||[]).map(safe).find(Boolean)||'';
const hov=p=>safe(p.video)?`<video class="hov" data-src="${esc(safe(p.video))}" muted loop playsinline preload="none" aria-hidden="true"></video><span class="play">▶ hover for video</span>`:photoOf(p)?`<img class="hov" src="${esc(photoOf(p))}" alt="" loading="lazy">`:'';
function renderGrid(){
  $('#grid').innerHTML=data.projects.map((p,i)=>p.cat===filter||filter==='All'?`<a class="card" href="#${esc(p.id)}">
<div class="no"><span>sheet A-${String(i+1).padStart(2,'0')}</span><span>${esc(p.year)}</span></div>
<div class="pic mat">${artSVG(p.art,p.title+' line drawing')}${hov(p)}</div>
<h3>${esc(p.title)}</h3><p>${esc(p.tagline)}</p>
<div class="tags">${(p.stack||[]).slice(0,4).map(s=>`<span>${esc(s)}</span>`).join('')}</div>
<span class="open" aria-hidden="true">open sheet →</span></a>`:'').join('');
  prep($('#grid'));
}
function renderStrip(){
  const items=[];data.projects.forEach(p=>{if(safe(p.video))items.push({v:safe(p.video),p});[safe(p.cover),...(p.gallery||[]).map(safe)].filter(Boolean).forEach(u=>items.push({i:u,p}))});
  $('#bench').hidden=!items.length;
  $('#strip').innerHTML=items.slice(0,10).map(x=>`<a href="#${esc(x.p.id)}">${x.v?`<video src="${esc(x.v)}" muted loop playsinline preload="metadata"></video>`:`<img src="${esc(x.i)}" alt="${esc(x.p.title)}" loading="lazy">`}<span>${esc(x.p.title)}</span></a>`).join('');
}
function media(on,root){const v=root&&root.querySelector('video');if(!v)return;if(on){if(!v.getAttribute('src')&&v.dataset.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}
['#grid','#strip'].forEach(sel=>{const g=$(sel);g.addEventListener('pointerover',e=>{const c=e.target.closest('a');if(c&&!c.contains(e.relatedTarget))media(1,c)});g.addEventListener('pointerout',e=>{const c=e.target.closest('a');if(c&&!c.contains(e.relatedTarget))media(0,c)})});

function renderDetail(p){
  const ps=data.projects, i=ps.indexOf(p), prev=ps[(i-1+ps.length)%ps.length], next=ps[(i+1)%ps.length];
  const facts=[['Year',p.year],['Status',p.status],['My role',p.role],['Team',p.team],['Category',p.cat]].filter(f=>f[1]);
  const vid=safe(p.video), vl=safe(p.videoLink), yt=ytId(vl);
  const paras=String(p.story||'').split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);
  const specs=(p.specs||[]).filter(s=>s&&s.label), links=(p.links||[]).filter(l=>l&&safe(l.url));
  const player=vid?`<video src="${esc(vid)}" controls playsinline preload="metadata"></video>`
    :yt?`<iframe src="https://www.youtube-nocookie.com/embed/${esc(yt)}" title="${esc(p.title)} video" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`
    :`<div class="ph"><b>working video coming soon</b>${vl?`<div class="cta" style="justify-content:center"><a class="btn solid" href="${esc(vl)}" target="_blank" rel="noopener">Watch the video ↗</a></div>`:''}</div>`;
  $('#detail').innerHTML=`<a class="back" href="#work">← all projects</a>
<div class="dh"><div><span class="no">sheet A-${String(i+1).padStart(2,'0')} · ${esc(p.cat||'')}</span><h1>${esc(p.title)}</h1><p class="sub">${esc(p.tagline)}</p></div>
<div class="dart mat">${safe(p.cover)?`<img src="${esc(safe(p.cover))}" alt="${esc(p.title)}">`:artSVG(p.art,p.title+' line drawing')}</div></div>
${facts.length?`<dl class="facts glass">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}
<div class="vid">${player}</div>
${vid||yt?'<p class="vlab">↑ the real thing, running</p>':'<div style="height:34px"></div>'}
<div class="dbody"><div>
${paras.length?`<h2>How it works</h2><div class="story">${paras.map(s=>`<p>${esc(s)}</p>`).join('')}</div>`:''}
${(p.steps||[]).length?`<ol class="steps">${p.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}
</div><div>
${(p.notes||[]).length?`<ul class="notes">${p.notes.map(n=>`<li>${ARR}${esc(n)}</li>`).join('')}</ul>`:''}
${specs.length?`<div class="spec glass"><h3>spec sheet</h3><dl>${specs.map(s=>`<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('')}</dl></div>`:''}
${(p.stack||[]).length?`<div class="tags" style="margin-bottom:22px">${p.stack.map(s=>`<span>${esc(s)}</span>`).join('')}</div>`:''}
${links.map(l=>`<a class="btn" style="margin:0 8px 8px 0" href="${esc(safe(l.url))}" target="_blank" rel="noopener">${esc(l.label||'Link')} ↗</a>`).join('')}
</div></div>
${(p.gallery||[]).filter(safe).length?`<div class="gal">${p.gallery.filter(safe).map(g=>`<img src="${esc(g)}" alt="${esc(p.title)} photo" loading="lazy">`).join('')}</div>`:''}
<nav class="pn" aria-label="More projects"><a href="#${esc(prev.id)}"><small>← previous sheet</small><b>${esc(prev.title)}</b></a><a href="#${esc(next.id)}"><small>next sheet →</small><b>${esc(next.title)}</b></a></nav>`;
  document.title=p.title+' · '+(data.profile.name||'Portfolio');
  prep($('#detail'));
}
function navState(){document.body.classList.toggle('on-mat',!document.body.classList.contains('show-detail')&&scrollY<$('#top').offsetHeight-70)}
function route(){
  const h=decodeURIComponent(location.hash.slice(1));
  const p=data.projects.find(x=>x.id===h);
  if(p){document.body.classList.add('show-detail');renderDetail(p);window.scrollTo(0,0)}
  else{const was=document.body.classList.contains('show-detail');document.body.classList.remove('show-detail');$('#detail').innerHTML='';document.title=(data.profile.name||'Tanishq')+' — engineer portfolio';
    if(h){const el=document.getElementById(h);if(el)requestAnimationFrame(()=>el.scrollIntoView({behavior:was?'auto':'smooth'}))}}
  navState();
}
addEventListener('scroll',navState,{passive:true});
addEventListener('hashchange',route);
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.c;renderChips();renderGrid()});

/* ---------- boot ---------- */
document.documentElement.classList.add('anim');
prep();navState();
const get=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
Promise.all([get('data/profile.json'),get('data/projects.json')]).then(([prof,projs])=>{
  data={profile:prof||{},projects:(Array.isArray(projs)?projs:[]).filter(p=>p&&p.title)};
  const seen=new Set();data.projects.forEach(p=>{let id=slugOf(p),b=id,n=2;if(/^(work|about|toolbox|contact|top|bench|detail)$/.test(id))id=b+='-project';while(seen.has(id))id=b+'-'+n++;seen.add(id);p.id=id});
  renderProfile();renderChips();renderGrid();renderStrip();route();
}).catch(()=>{$('#grid').innerHTML='<p class="blank" style="color:var(--mute)">Could not load the files in data/. If you opened index.html straight from your folder, run a local server instead (see README).</p>'});
}
