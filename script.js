document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('lead-form');
if (form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const label = button.textContent;
  let timers = [];
  form.addEventListener('submit', (event) => {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
      status.textContent = 'Preencha os campos obrigatórios para enviar.';
      return;
    }
    button.disabled = true;
    button.textContent = 'Enviando…';
    status.textContent = 'Enviando sua mensagem. Pode levar até 30 segundos; não feche a página.';
    timers.push(setTimeout(() => { status.textContent = 'Ainda enviando. Aguarde mais um pouco.'; }, 15000));
    timers.push(setTimeout(() => {
      button.disabled = false;
      button.textContent = label;
      status.textContent = 'O envio está demorando mais que o normal. Se a página de confirmação não abrir, chame o Renato no WhatsApp (11) 99542-9010.';
    }, 60000));
  });
  window.addEventListener('pageshow', () => {
    timers.forEach(clearTimeout); timers = [];
    button.disabled = false; button.textContent = label;
  });
}

const wa = document.querySelector('.wa-float');
if (wa) {
  const hero = document.querySelector('.hero');
  const toggle = () => { wa.hidden = window.scrollY < (hero ? hero.offsetHeight * 0.8 : 500); };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}
