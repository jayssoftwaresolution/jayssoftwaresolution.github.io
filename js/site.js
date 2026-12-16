// Progressive enhancement only. Every page works without this file.
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Navigation: menu button on small screens, disclosure menus everywhere.
  const nav = document.getElementById('nav');
  const menuBtn = document.querySelector('.menu-btn');
  const toggles = [...document.querySelectorAll('.nav__toggle')];
  const set = (btn, open) => btn.setAttribute('aria-expanded', String(open));
  const isOpen = (btn) => btn.getAttribute('aria-expanded') === 'true';
  const closeMenus = (except) => toggles.forEach((t) => t !== except && set(t, false));

  menuBtn.hidden = false;
  menuBtn.addEventListener('click', () => {
    const open = !isOpen(menuBtn);
    set(menuBtn, open);
    nav.classList.toggle('is-open', open);
  });
  toggles.forEach((t) => {
    t.hidden = false;
    t.addEventListener('click', () => { closeMenus(t); set(t, !isOpen(t)); });
    t.parentElement.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !t.parentElement.contains(e.relatedTarget)) set(t, false);
    });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav__group')) closeMenus(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = toggles.find(isOpen);
    if (open) { const inside = open.parentElement.contains(document.activeElement); set(open, false); if (inside) open.focus(); }
    else if (isOpen(menuBtn)) { set(menuBtn, false); nav.classList.remove('is-open'); menuBtn.focus(); }
  });

  // Project inquiry: checks the fields, then writes an email. Nothing is sent to a server.
  const form = document.getElementById('inquiry-form');
  if (form) {
    const wanted = new URLSearchParams(location.search).get('service');
    if (wanted && [...form.service.options].some((o) => o.value === wanted)) form.service.value = wanted;
    form.noValidate = true;
    const draft = document.getElementById('draft');
    const text = document.getElementById('draft-text');
    const status = document.getElementById('draft-status');
    const required = [...form.querySelectorAll('[required]')];
    const check = (el) => {
      const bad = el.value.trim() === '' ? el.dataset.missing : el.validity.typeMismatch ? 'Enter an email address in the format name@example.com.' : '';
      document.getElementById(`${el.id}-err`).textContent = bad;
      el.toggleAttribute('aria-invalid', false);
      if (bad) el.setAttribute('aria-invalid', 'true');
      return !bad;
    };
    required.forEach((el) => el.addEventListener('input', () => el.hasAttribute('aria-invalid') && check(el)));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const failed = required.filter((el) => !check(el));
      if (failed.length) { failed[0].focus(); return; }
      const pick = (el) => (el.value ? el.options[el.selectedIndex].text : '');
      const rows = [['Name', form.name.value], ['Email', form.email.value], ['Organization', form.organization.value],
        ['Service', pick(form.service)], ['Budget range', pick(form.budget)], ['Timeline', pick(form.timeline)]].filter(([, v]) => v.trim());
      const body = `${rows.map(([k, v]) => `${k}: ${v.trim()}`).join('\n')}\n\n${form.message.value.trim()}\n`;
      const subject = `Project inquiry${form.organization.value.trim() ? ` from ${form.organization.value.trim()}` : ''}`;
      text.value = body;
      draft.hidden = false;
      document.getElementById('draft-title').focus();
      location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
    document.getElementById('draft-copy').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text.value); status.textContent = 'Message copied.'; }
      catch { text.select(); status.textContent = 'Message selected. Press Ctrl+C or Command+C to copy it.'; }
    });
  }

  // Vendor independence checklist.
  const control = document.getElementById('control');
  if (control) {
    const boxes = [...control.querySelectorAll('input')];
    const out = document.getElementById('control-result');
    const say = () => {
      const missing = boxes.filter((b) => !b.checked).length;
      out.textContent = missing === 0 ? 'You hold everything on this list. A vendor change would be a planning task, not a rescue.'
        : `${boxes.length - missing} of ${boxes.length} in your hands. ${missing === 1 ? 'The unchecked item is' : 'The unchecked items are'} where a transition should start.`;
    };
    control.addEventListener('change', say);
    say();
  }

  document.querySelectorAll('[data-print]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => window.print()); });
})();
