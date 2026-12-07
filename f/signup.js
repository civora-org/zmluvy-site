/* Sign-up forms of zmluvy.civora.sk (form.signup). Sends a form to radar serve
   without leaving the page and shows its answer; when the server cannot be
   reached, offers e-mail instead. A link with data-plan="pro" picks that plan
   in the form its href points to. Without this script the form posts as usual
   and radar serve answers with a page. Written by `radar pages`; do not edit here. */
(function () {
  'use strict';
  var contact = 'denys@civora.sk';

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-plan]') : null;
    if (!a) return;
    var target = document.querySelector(a.getAttribute('href'));
    var plan = target && target.querySelector('[name=plan]');
    if (plan) plan.value = a.getAttribute('data-plan');
  });

  function planName(form) {
    var p = form.querySelector('[name=plan]');
    if (p && p.options) return p.options[p.selectedIndex].text;
    var names = {free: 'Zadarmo', start: 'Štart', pro: 'Pro', team: 'Tím'};
    return (p && names[p.value]) || 'Zadarmo';
  }

  function fallback(form, msg) {
    var ico = (form.querySelector('[name=ico]') || {}).value || '';
    var body = 'Dobrý deň,\n\nnaše IČO je: ' + ico + '\nPlán: ' + planName(form) +
      '\n\nPošlite nám, prosím, prehľad našich zmlúv.\n';
    var a = document.createElement('a');
    a.href = 'mailto:' + contact + '?subject=' + encodeURIComponent('Prehľad zmlúv: ' + ico) +
      '&body=' + encodeURIComponent(body);
    a.textContent = contact;
    msg.className = 'signup__msg is-error';
    msg.textContent = 'Formulár teraz nefunguje. Pošlite nám, prosím, IČO e-mailom na ';
    msg.appendChild(a);
    msg.appendChild(document.createTextNode('.'));
  }

  Array.prototype.forEach.call(document.querySelectorAll('form.signup'), function (form) {
    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.URLSearchParams || !window.FormData) return;
      e.preventDefault();
      var msg = form.querySelector('.signup__msg');
      var button = form.querySelector('button[type=submit]');
      button.disabled = true;
      msg.className = 'signup__msg';
      msg.textContent = 'Odosielame…';
      fetch(form.action, {
        method: 'POST',
        mode: 'cors',
        // The header gets past ngrok's warning page for browsers (free plan).
        headers: { Accept: 'application/json', 'ngrok-skip-browser-warning': '1' },
        body: new URLSearchParams(new FormData(form))
      }).then(function (r) {
        return r.json();
      }).then(function (j) {
        if (typeof j.message !== 'string') throw new Error('no message');
        msg.className = 'signup__msg ' + (j.ok ? 'is-ok' : 'is-error');
        msg.textContent = j.message;
      }).catch(function () {
        fallback(form, msg);
      }).then(function () {
        button.disabled = false;
      });
    });
  });
})();
