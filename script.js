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

  const email = document.getElementById('email-link');
  if (email && data.email) {
    email.href = `mailto:${data.email}`;
    email.textContent = data.email;
  }

  const links = [
    ['linkedin-link', data.linkedin],
    ['github-link', data.github],
    ['leetcode-link', data.leetcode],
    ['resume-link', data.resume],
  ];
  links.forEach(([id, href]) => {
    const link = document.getElementById(id);
    if (link && href) link.href = href;
  });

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
  experience.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card experience-card';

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

    card.append(heading, meta, list);
    container.appendChild(card);
  });
}

function renderProjects(projects) {
  const container = document.getElementById('projects-list');
  if (!container) return;

  container.innerHTML = '';
  projects.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'card project-card';

    const heading = document.createElement('h3');
    heading.textContent = project.title;

    const meta = document.createElement('p');
    meta.className = 'muted';
    meta.textContent = [project.date, project.meta].filter(Boolean).join(' | ');

    const description = document.createElement('p');
    description.textContent = project.desc;

    card.append(heading, meta, description);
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
}
