const menu = document.querySelector('#menu');
const nav = document.querySelector('#navlinks');

if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
    }
  });
}

document.querySelectorAll('.question').forEach(button => {
  button.addEventListener('click', () => {
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.question').forEach(other => {
      other.setAttribute('aria-expanded', 'false');
      other.nextElementSibling.hidden = true;
    });
    if (!wasOpen) {
      button.setAttribute('aria-expanded', 'true');
      button.nextElementSibling.hidden = false;
    }
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
