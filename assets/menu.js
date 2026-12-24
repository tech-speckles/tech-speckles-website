const menu = document.querySelector('.menu-toggle');
menu.hidden = false;
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  menu.textContent = expanded ? 'Menu' : 'Close';
});
