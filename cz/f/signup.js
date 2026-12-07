/* Sign-up forms of the Czech pages of zmluvy.civora.sk (form.signup under
   /cz/). Sends a form to radar serve without leaving the page and shows its
   answer; when the server cannot be reached, offers e-mail instead. Without
   this script the form posts as usual and radar serve answers with a page.
   Written by `radar pages --country cz`; do not edit here. */
(function () {
  'use strict';
  var contact = 'denys@civora.sk';

  function fallback(form, msg) {
    var ico = (form.querySelector('[name=ico]') || {}).value || '';
    var body = 'Dobrý den,\n\nnaše IČO je: ' + ico + '\n\nPošlete nám prosím přehled našich smluv.\n';
    var a = document.createElement('a');
    a.href = 'mailto:' + contact + '?subject=' + encodeURIComponent('Moje smlouvy: ' + ico) +
      '&body=' + encodeURIComponent(body);
    a.textContent = contact;
    msg.className = 'signup__msg is-error';
    msg.textContent = 'Formulář teď nefunguje. Pošlete nám prosím IČO e-mailem na ';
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
      msg.textContent = 'Odesíláme…';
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
