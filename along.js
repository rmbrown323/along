(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const mobile = window.matchMedia('(max-width: 720px)');
  const collapse = () => {
    menu.hidden = !mobile.matches;
    menu.setAttribute('aria-expanded', 'false');
    nav.hidden = mobile.matches;
  };
  menu.addEventListener('click', () => {
    nav.hidden = !nav.hidden;
    menu.setAttribute('aria-expanded', String(!nav.hidden));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
      collapse();
      menu.focus();
    }
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) collapse();
  });
  mobile.addEventListener('change', collapse);
  collapse();

  const buttons = Array.from(document.querySelectorAll('[data-plan]'));
  if (buttons.length) {
    const select = active => {
      for (const button of buttons) {
        const current = active === button;
        button.setAttribute('aria-expanded', String(current));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !current;
        document.getElementById('print-' + button.dataset.plan).hidden = !current;
      }
    };
    for (const [index, button] of buttons.entries()) {
      button.addEventListener('click', () => select(button));
      button.addEventListener('keydown', event => {
        const dir = {ArrowUp: -1, ArrowDown: 1, ArrowLeft: -1, ArrowRight: 1}[event.key];
        if (!dir) return;
        event.preventDefault();
        const next = buttons[(index + dir + buttons.length) % buttons.length];
        next.focus();
        select(next);
      });
    }
    select(buttons[0]);
  }
})();
