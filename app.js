(() => {
  const key='student-portfolio-draft-v1';
  let data=window.PORTFOLIO;
  if(new URLSearchParams(location.search).has('preview')){
    try { data=JSON.parse(localStorage.getItem(key))||data; } catch{}
    document.getElementById('preview-note').hidden=false;
  }
  const text=(id,value)=>document.getElementById(id).textContent=value||'';
  const make=(tag,cls,value)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e;};
  const safeURL=(value,asset=false)=>{
    if(!value||typeof value!=='string')return '';
    if(asset&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(value))return value;
    try{const u=new URL(value,location.href);if(['https:','http:'].includes(u.protocol))return u.href;if(asset&&u.protocol==='file:')return u.href;}catch{}return '';
  };
  const external=(a,url)=>{a.href=url;a.target='_blank';a.rel='noopener noreferrer';};
  text('initials',data.initials);text('brand-name',data.name);text('role',data.role);text('headline',data.headline);text('headline-accent',data.headlineAccent);text('introduction',data.introduction);text('location',data.location);text('availability',data.availability);text('about-copy',data.about);text('focus',data.focus);text('seeking',data.seeking);
  document.title=`${data.name} | Portfolio`;
  document.querySelector('meta[name="description"]').content=data.introduction||'Student portfolio';
  text('copyright',`© ${new Date().getFullYear()} ${data.name}. Made with purpose.`);
  const resume=safeURL(data.resume,true);if(resume){const a=document.getElementById('resume');external(a,resume);a.hidden=false;}
  const photo=safeURL(data.photo,true);if(photo){const img=document.getElementById('portrait');img.src=photo;img.alt=`Portrait of ${data.name}`;img.hidden=false;}
  const ed=data.education||{};text('school',ed.school);text('degree',ed.degree);text('education-dates',ed.dates);text('education-detail',ed.detail);
  (data.experience||[]).forEach(x=>{const a=make('article','experience-item');a.append(make('h3','',x.title),make('p','organization',x.organization),make('p','muted',x.dates),make('p','description',x.description));document.getElementById('experience-list').append(a);});
  (data.skills||[]).forEach(x=>{const a=make('div','skill-group');const tags=make('div','tags');(x.items||[]).forEach(t=>tags.append(make('span','tag',t)));a.append(make('h4','',x.title),tags);document.getElementById('skills').append(a);});
  const links=document.getElementById('contact-links');
  if(data.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){const a=make('a','', 'Email me');a.href=`mailto:${data.email}`;a.append(make('span','','↗'));links.append(a);}
  [['LinkedIn',data.linkedin],['GitHub',data.github]].forEach(([label,url])=>{url=safeURL(url);if(url){const a=make('a','',label);external(a,url);a.append(make('span','','↗'));links.append(a);}});
  if(!links.children.length)links.append(make('p','','Contact details coming soon.'));
  const artwork=[`<path d="M45 130 130 80 230 125 144 177Z M45 130v-35l85-50 100 45v35 M130 45v35 M144 177v-35l86-52 M45 95l99 47 M144 142l-14-62"/><path d="m30 177 75 34 130-75 M30 177v-15 M105 211v-15 M235 136v-15"/><circle cx="130" cy="80" r="7"/>`,`<path d="M40 195V55 M40 195h195 M65 155l45-33 42 13 58-68"/><circle cx="65" cy="155" r="6"/><circle cx="110" cy="122" r="6"/><circle cx="152" cy="135" r="6"/><circle cx="210" cy="67" r="6"/><path stroke-dasharray="4 6" d="M40 95h195 M40 145h195 M95 55v140 M150 55v140 M205 55v140"/>`,`<circle cx="130" cy="110" r="44"/><circle cx="75" cy="165" r="44"/><circle cx="185" cy="165" r="44"/><path d="M130 66v88 M86 110h88 M31 165h88 M75 121v88 M141 165h88 M185 121v88"/>`];
  const projects=data.projects||[];const dialog=document.getElementById('project-dialog');document.querySelector('.close-dialog').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}};
  function openProject(p){text('dialog-category',`${p.category} / ${p.year}`);text('dialog-title',p.title);text('dialog-description',p.description);text('dialog-details',p.details);const a=document.getElementById('dialog-link'),u=safeURL(p.url);a.hidden=!u;if(u)external(a,u);else a.removeAttribute('href');dialog.showModal();}
  function render(category='All work'){
    const grid=document.getElementById('projects');grid.replaceChildren();const shown=projects.filter(p=>category==='All work'||p.category===category);text('project-count',`${shown.length} PROJECT${shown.length===1?'':'S'}`);
    shown.forEach(p=>{const i=projects.indexOf(p);const article=make('article','project-card');const visual=make('div',`project-image ${['blue','sand'].includes(p.tone)?p.tone:'green'}`);const u=safeURL(p.image,true);if(u){const img=make('img');img.src=u;img.alt=p.title;img.loading='lazy';visual.append(img);}else{visual.innerHTML=`<svg viewBox="0 0 270 250" aria-hidden="true">${artwork[i%3]}</svg>`;visual.append(make('span','image-label','PROJECT / '+String(i+1).padStart(2,'0')));}const meta=make('div','card-meta');meta.append(make('span','',p.category),make('span','',p.year));const tags=make('div','tags');(p.tags||[]).forEach(t=>tags.append(make('span','tag',t)));const button=make('button','project-open','Explore project ↗');button.onclick=()=>openProject(p);article.append(visual,meta,make('h3','',p.title),make('p','',p.description),tags,button);grid.append(article);});if(!shown.length)grid.append(make('p','muted','Projects coming soon.'));
  }
  const filters=document.getElementById('filters');['All work',...new Set(projects.map(p=>p.category).filter(Boolean))].forEach((category,i)=>{const b=make('button','filter'+(i===0?' active':''),category);b.setAttribute('aria-pressed',i===0?'true':'false');b.onclick=()=>{filters.querySelectorAll('button').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false');});b.classList.add('active');b.setAttribute('aria-pressed','true');render(category);};filters.append(b);});render();
  const menu=document.querySelector('.menu-button'),nav=document.getElementById('nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');});
})();
