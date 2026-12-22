document.addEventListener('DOMContentLoaded', () => {
  fetch('data.yaml')
    .then((response) => response.text())
    .then((text) => {
      let data = {};
      try {
        data = jsyaml.load(text);
      } catch (error) {
        console.error('YAML parse error', error);
      }
      applyData(data);
      initUI();
    })
    .catch((error) => {
      console.warn('Could not load data.yaml', error);
      initUI();
    });
});

function setText(id, value) {
  const element = document.getElementById(id);
  if (element && value) element.textContent = value;
}

function applyData(data) {
  if (!data) return;

  setText('name', data.name);
  setText('title', data.title);
  setText('headline', data.headline);
  setText('intro1', data.intro1);
  setText('intro2', data.intro2);
  setText('phone', data.phone);
  setText('current-role', data.current_role);

  const resumeLink = document.getElementById('resume-link');
  if (resumeLink && data.resume) resumeLink.href = data.resume;
  renderContacts(data.contacts || defaultContacts(data));

  if (data.about) {
    setText('about-p1', data.about[0]);
    setText('about-p2', data.about[1]);
  }

  renderEducation(data.education);
  renderExperience(data.experience || []);
  renderProjects(data.projects || []);
  renderSkills(data.skills || {});
  renderAchievements(data.achievements || []);
}

function defaultContacts(data) {
  return [
    { label: 'Email', value: data.email, href: `mailto:${data.email}`, icon: 'AT' },
    { label: 'LinkedIn', value: 'Connect professionally', href: data.linkedin, icon: 'IN', external: true },
    { label: 'GitHub', value: 'View the code', href: data.github, icon: 'GH', external: true },
    { label: 'LeetCode', value: 'Problem solving record', href: data.leetcode, icon: 'LC', external: true },
  ];
}

function renderContacts(contacts) {
  const container = document.getElementById('contact-links');
  if (!container) return;
  container.innerHTML = '';
  contacts.forEach((contact, index) => {
    if (!contact?.label || !contact?.href) return;
    const link = document.createElement('a');
    link.className = 'contact-link';
    link.href = contact.href;
    if (contact.external) { link.target = '_blank'; link.rel = 'noopener'; }
    const number = document.createElement('span');
    number.className = 'contact-link__number';
    number.textContent = String(index + 1).padStart(2, '0');
    const icon = document.createElement('span');
    icon.className = 'contact-link__icon';
    icon.textContent = contact.icon || 'GO';
    const content = document.createElement('span');
    content.className = 'contact-link__content';
    const label = document.createElement('strong');
    label.textContent = contact.label;
    const value = document.createElement('small');
    value.textContent = contact.value || contact.href;
    content.append(label, value);
    const arrow = document.createElement('b');
    arrow.textContent = '->';
    link.append(number, icon, content, arrow);
    container.appendChild(link);
  });
}

function renderEducation(education) {
  const container = document.getElementById('education-card');
  if (!container || !education) return;

  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = education.institution;
  const degree = document.createElement('p');
  degree.textContent = education.degree;
  const dates = document.createElement('p');
  dates.className = 'muted';
  dates.textContent = education.dates;

  container.append(heading, degree, dates);
}

function renderExperience(experience) {
  const container = document.getElementById('experience-list');
  if (!container) return;

  container.innerHTML = '';
  experience.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'case-file experience-card';
    card.style.setProperty('--item-number', `"${String(index + 1).padStart(2, '0')}"`);

    const label = document.createElement('span');
    label.className = 'case-label';
    label.textContent = 'SYSTEM / DEPLOYED';
    const heading = document.createElement('h3');
    heading.textContent = item.role;

    const meta = document.createElement('p');
    meta.className = 'muted';
    meta.textContent = `${item.company} | ${item.dates} | ${item.location || ''}`;

    const list = document.createElement('ul');
    (item.bullets || []).forEach((bullet) => {
      const listItem = document.createElement('li');
      listItem.textContent = bullet;
      list.appendChild(listItem);
    });

    card.append(label, heading, meta, list);
    container.appendChild(card);
  });
}

function renderProjects(projects) {
  const container = document.getElementById('projects-list');
  if (!container) return;

  container.innerHTML = '';
  projects.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'case-file project-card';
    card.style.setProperty('--item-number', `"${String(index + 1).padStart(2, '0')}"`);

    const heading = document.createElement('h3');
    heading.textContent = project.title;

    const meta = document.createElement('p');
    meta.className = 'muted';
    meta.textContent = [project.date, project.meta].filter(Boolean).join(' | ');

    const description = document.createElement('p');
    description.textContent = project.desc;

    const label = document.createElement('span');
    label.className = 'case-label';
    label.textContent = `FIELD NOTE / ${String(index + 1).padStart(2, '0')}`;
    card.append(label, heading, meta, description);
    if (project.link) {
      const link = document.createElement('a');
      link.href = project.link;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Source Code';
      card.appendChild(link);
    }
    container.appendChild(card);
  });
}

function renderSkills(skills) {
  const container = document.getElementById('skills-list');
  if (!container) return;

  container.innerHTML = '';
  Object.entries(skills).forEach(([category, items]) => {
    const group = document.createElement('div');
    group.className = 'skill-group';

    const heading = document.createElement('h3');
    heading.textContent = category;

    const chips = document.createElement('div');
    chips.className = 'chips';
    items.forEach((skill) => {
      const chip = document.createElement('span');
      chip.textContent = skill;
      chips.appendChild(chip);
    });

    group.append(heading, chips);
    container.appendChild(group);
  });
}

function renderAchievements(achievements) {
  const container = document.getElementById('achievements-list');
  if (!container) return;

  container.innerHTML = '';
  achievements.forEach((achievement) => {
    const item = document.createElement('div');
    item.className = 'achievement-item';
    item.textContent = achievement;
    container.appendChild(item);
  });
}

function initUI() {
  initThreeScene();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.hero-media, .hero-text, .section-grid, .contact-panel').forEach((element) => {
    element.classList.add('fade-up');
    observer.observe(element);
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (href.length > 1) {
        event.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const signalIndex = document.getElementById('signal-index');
  const signalToggle = document.getElementById('signal-toggle');
  const signalClose = document.getElementById('signal-close');
  const closeIndex = () => { signalIndex.classList.remove('is-open'); signalIndex.setAttribute('aria-hidden', 'true'); };
  signalToggle?.addEventListener('click', () => { signalIndex.classList.add('is-open'); signalIndex.setAttribute('aria-hidden', 'false'); });
  signalClose?.addEventListener('click', closeIndex);
  signalIndex?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeIndex));

  const mapData = {
    ai: {
      type: '01 / AI AGENTS',
      title: 'Decision support, with guardrails.',
      copy: 'I build agent workflows that combine structured orchestration and LLM-as-a-Judge evaluation, so high-volume operations can become dependable, transparent systems.',
      stat: '90% of email workflows automated',
    },
    platform: {
      type: '02 / PLATFORMS',
      title: 'Operational complexity, made legible.',
      copy: 'I turn fragmented access and approval journeys into clean, observable platform workflows with explicit roles, clear service boundaries, and predictable outcomes.',
      stat: '85% faster provisioning for 1,000+ users',
    },
    optimization: {
      type: '03 / OPTIMIZATION',
      title: 'Better decisions at the physical edge.',
      copy: 'I combine data analysis, machine learning, and mathematical optimization to make production decisions more consistent, explainable, and practical to execute.',
      stat: '25% improvement in production consistency',
    },
    mlops: {
      type: '04 / MLOPS',
      title: 'Models become products through discipline.',
      copy: 'I design the operational layer around AI: experiment tracking, durable data stores, human-in-the-loop routing, and the feedback loops that keep automation accountable.',
      stat: '280+ hours of manual effort reduced each month',
    },
    realtime: {
      type: '05 / REAL-TIME SYSTEMS',
      title: 'Interaction should feel immediate.',
      copy: 'I build responsive product flows across real-time messaging, voice interfaces, API integrations, and persistent knowledge layers—without losing reliability behind the experience.',
      stat: 'Sub-100ms chat delivery in a Socket.IO application',
    },
  };
  const mapReadout = {
    type: document.getElementById('map-readout-type'), title: document.getElementById('map-readout-title'),
    copy: document.getElementById('map-readout-copy'), stat: document.getElementById('map-readout-stat'),
  };
  document.querySelectorAll('.map-node').forEach((node) => node.addEventListener('click', () => {
    const detail = mapData[node.dataset.map];
    if (!detail) return;
    document.querySelectorAll('.map-node').forEach((item) => item.classList.toggle('is-active', item === node));
    Object.entries(mapReadout).forEach(([key, element]) => { element.textContent = detail[key]; });
    document.querySelector('.map-readout')?.animate([{ opacity: .35, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 280, easing: 'ease-out' });
  }));
}

function initThreeScene() {
  if (!window.THREE || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 16;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);

  const count = 340;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - .5) * 32;
    positions[i * 3 + 1] = (Math.random() - .5) * 22;
    positions[i * 3 + 2] = (Math.random() - .5) * 8;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({ color: 0x8e6dff, size: .045, transparent: true, opacity: .74, sizeAttenuation: true });
  const stars = new THREE.Points(geometry, material);
  scene.add(stars);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(4.5, .012, 8, 120),
    new THREE.MeshBasicMaterial({ color: 0x55e6c1, transparent: true, opacity: .34 })
  );
  ring.position.set(6, 2, -4);
  ring.rotation.x = 1.04;
  scene.add(ring);
  let pointerX = 0;
  let pointerY = 0;
  addEventListener('pointermove', (event) => { pointerX = event.clientX / innerWidth - .5; pointerY = event.clientY / innerHeight - .5; });
  addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
  const clock = new THREE.Clock();
  function animate() {
    const time = clock.getElapsedTime();
    stars.rotation.y = time * .025 + pointerX * .12;
    stars.rotation.x = pointerY * .08;
    ring.rotation.z = time * .12;
    ring.position.y = 2 + Math.sin(time * .6) * .3;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}
