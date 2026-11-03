'use strict';
const root = document.documentElement;
const themeButton = document.querySelector('#theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let savedTheme;
try { savedTheme = localStorage.getItem('ymTheme'); } catch {}
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', window.localeText(`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`));
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0c1324' : '#f5f7fc';
}
applyTheme(['light', 'dark'].includes(savedTheme) ? savedTheme : systemTheme.matches ? 'dark' : 'light');
themeButton.addEventListener('click', () => {
  savedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(savedTheme);
  try { localStorage.setItem('ymTheme', savedTheme); } catch {}
});
systemTheme.addEventListener('change', event => { if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light'); });

const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', window.localeText('Open navigation'));
  menu.textContent = '☰';
}
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', window.localeText(open ? 'Close navigation' : 'Open navigation'));
  menu.textContent = open ? '×' : '☰';
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menu.focus(); }
});
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
window.matchMedia('(min-width: 601px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const stages = [
  'Start with the problem. Explore the data, question assumptions, and find the signal.',
  'Experiment thoughtfully. Build models, evaluate trade-offs, and keep the solution efficient.',
  'Make it useful. Turn the model into a tool, explain its limits, and make it accessible.'
];
document.querySelectorAll('[data-stage]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-stage]').forEach(tab => {
      tab.classList.toggle('selected', tab === button);
      tab.setAttribute('aria-pressed', String(tab === button));
    });
    const stage = Number(button.dataset.stage);
    document.querySelector('.lab').dataset.stage = stage;
    document.querySelector('.lab-top>span:last-child').textContent = `0${stage + 1} / 03`;
    document.querySelector('#stage-text').textContent = window.localeText(stages[stage]);
    document.querySelectorAll('.satellite').forEach((node, index) => {
      node.style.background = index === stage ? 'var(--lime)' : 'var(--bg)';
      node.style.color = index === stage ? '#193c33' : 'var(--text)';
    });
  });
});

const projects = [...document.querySelectorAll('.project')];
let activeFilter = 'all';
const search = document.querySelector('#project-search');
function updateProjects() {
  const query = search.value.trim().toLocaleLowerCase();
  let visible = 0;
  projects.forEach(project => {
    const categoryMatches = activeFilter === 'all' || project.dataset.category.split(' ').includes(activeFilter);
    const searchMatches = project.textContent.toLocaleLowerCase().includes(query);
    project.hidden = !categoryMatches || !searchMatches;
    if (!project.hidden) visible++;
  });
  document.querySelector('#project-count').textContent = window.localeText(`${visible} project${visible === 1 ? '' : 's'}`);
  document.querySelector('#no-projects').hidden = visible !== 0;
}
search.addEventListener('input', updateProjects);
document.addEventListener('languagechange', updateProjects);
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(filter => {
      filter.classList.toggle('active', filter === button);
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    activeFilter = button.dataset.filter;
    updateProjects();
  });
});

document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('zyly327@gmail.com');
    status.textContent = window.localeText('Email copied. Let’s start a conversation.');
  } catch {
    status.textContent = window.localeText('Copy unavailable. Select the email above, or click it to open your mail app.');
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

// Motion is decorative, never required to reveal content or operate a control.
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}], {duration:600,easing:'cubic-bezier(.2,.7,.2,1)'});
      revealObserver.unobserve(entry.target);
    });
  }, {threshold:0.08});
  document.querySelectorAll('.project,.section-top,.about-copy,.contact-panel').forEach(element => revealObserver.observe(element));
}
