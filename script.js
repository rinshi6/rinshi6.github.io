document.addEventListener('DOMContentLoaded',()=>{
  // load YAML config, then initialize UI
  fetch('data.yaml').then(r=>r.text()).then(txt=>{
    let data = {};
    try{ data = jsyaml.load(txt); }catch(e){ console.error('YAML parse error',e); }
    applyData(data);
    initUI();
  }).catch(err=>{
    console.warn('Could not load data.yaml',err);
    initUI();
  });
});

function applyData(d){
  if(!d) return;
  const set = (id, val)=>{
    const el = document.getElementById(id);
    if(!el) return;
    if(el.tagName === 'A'){
      if(id === 'email-link'){ el.href = 'mailto:'+val; el.textContent = val; }
      else { el.href = val; el.textContent = val; }
    } else { el.textContent = val; }
  };
  set('name', d.name || '');
  set('headline', d.headline || '');
  set('intro1', d.intro1 || '');
  set('intro2', d.intro2 || '');
  set('phone', d.phone || '');
  set('email-link', d.email || '');
  const ln = document.getElementById('linkedin-link'); if(ln && d.linkedin) ln.href = d.linkedin;
  const gh = document.getElementById('github-link'); if(gh && d.github) gh.href = d.github;
  const lc = document.getElementById('leetcode-link'); if(lc && d.leetcode) lc.href = d.leetcode;
  const rl = document.getElementById('resume-link'); if(rl && d.resume) rl.href = d.resume;
  set('current-role', d.current_role || '');
  // about paragraphs
  const ap1 = document.getElementById('about-p1'); if(ap1 && d.about && d.about[0]) ap1.textContent = d.about[0];
  const ap2 = document.getElementById('about-p2'); if(ap2 && d.about && d.about[1]) ap2.textContent = d.about[1];

  // experience
  const expCt = document.getElementById('experience-list');
  if(expCt && d.experience){
    expCt.innerHTML = '';
    d.experience.forEach(item=>{
      const card = document.createElement('div'); card.className='card';
      const h4 = document.createElement('h4'); h4.textContent = `${item.company} — ${item.role}`;
      const p = document.createElement('p'); p.className='muted'; p.textContent = `${item.dates} · ${item.location || ''}`;
      const ul = document.createElement('ul');
      (item.bullets||[]).forEach(b=>{ const li = document.createElement('li'); li.textContent = b; ul.appendChild(li); });
      card.appendChild(h4); card.appendChild(p); card.appendChild(ul);
      expCt.appendChild(card);
    });
  }

  // projects
  const projectsCt = document.getElementById('projects-list');
  if(projectsCt && d.projects){
    projectsCt.innerHTML='';
    d.projects.forEach(pj=>{
      const card = document.createElement('div'); card.className='card';
      const h4 = document.createElement('h4'); h4.textContent = pj.title;
      const p = document.createElement('p'); p.textContent = pj.desc;
      card.appendChild(h4); card.appendChild(p);
      if(pj.link){ const a = document.createElement('a'); a.href = pj.link; a.textContent='Source'; a.target='_blank'; card.appendChild(a); }
      projectsCt.appendChild(card);
    })
  }

  // skills
  const skillsCt = document.getElementById('skills-chips');
  if(skillsCt && d.skills){ skillsCt.innerHTML=''; d.skills.forEach(s=>{ const sp = document.createElement('span'); sp.textContent = s; skillsCt.appendChild(sp); }); }
}

function initUI(){
  // simple reveal on scroll
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    })
  },{threshold:0.12});
  document.querySelectorAll('.card, .about, .projects, .skills, .contact, .hero-text').forEach(el=>{
    el.classList.add('fade-up');obs.observe(el);
  });

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  })
}

