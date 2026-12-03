(function () {
  var KEY = 'gembox_ds_gate_ok', PASS = 'gembox';
  var gate = document.getElementById('gate');
  var form = document.getElementById('gate-form');
  var input = document.getElementById('gate-input');
  var err = document.getElementById('gate-err');
  var html = document.documentElement;
  function unlocked() { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function drop() { if (gate && gate.parentNode) gate.parentNode.removeChild(gate); html.style.overflow = ''; }
  if (unlocked()) { drop(); return; }
  gate.hidden = false;
  html.style.overflow = 'hidden';
  // Readonly until interaction so browsers can't autofill a saved password.
  function enable() { input.removeAttribute('readonly'); }
  input.addEventListener('focus', enable);
  input.addEventListener('pointerdown', enable);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (input.value.trim().toLowerCase() === PASS) {
      try { sessionStorage.setItem(KEY, '1'); } catch (e2) {}
      drop();
    } else {
      err.classList.add('is-visible');
      input.value = '';
      enable();
      input.focus();
    }
  });
})();
