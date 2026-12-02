// Mobile menu
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.classList.toggle('open', open);
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }));
}

// Header gets a dark background once the page is scrolled
const siteHeader = document.querySelector('.site-header');
const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Testimonials carousel
const track = document.querySelector('.car-track');
if (track) {
  const slides = track.children.length;
  let i = 0;
  const go = (n) => {
    i = (n + slides) % slides;
    track.style.transform = `translateX(${i * 100}%)`; // RTL: positive moves to the next slide
  };
  document.querySelector('.car-btn.next').addEventListener('click', () => { go(i + 1); restart(); });
  document.querySelector('.car-btn.prev').addEventListener('click', () => { go(i - 1); restart(); });
  let timer;
  const restart = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); };
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) restart();
}

// Lead forms -> Web3Forms (https://web3forms.com)
const WEB3FORMS_KEY = '06e3d854-861d-4c8f-8d50-f79ee604da7f';

document.querySelectorAll('form[data-form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.botcheck.checked) return;
    const status = form.querySelector('.form-status');
    const btn = form.querySelector('button[type=submit]');
    status.className = 'form-status';
    if (!form.name.value.trim() || !form.tel.value.trim()) {
      status.classList.add('err');
      status.textContent = 'נא למלא שם וטלפון';
      return;
    }
    if (!form.consent.checked) {
      status.classList.add('err');
      status.textContent = 'נא לאשר את מדיניות הפרטיות';
      return;
    }
    const fd = new FormData();
    fd.append('access_key', WEB3FORMS_KEY);
    fd.append('subject', 'פנייה חדשה מדף הנחיתה תירם – ' + form.name.value);
    fd.append('from_name', 'דף נחיתה תירם מידע וחקירות');
    fd.append('name', form.name.value);
    fd.append('phone', form.tel.value);
    fd.append('when', form.message.value || '—');
    fd.append('source', form.dataset.form);
    fd.append('page', document.title);
    btn.disabled = true;
    status.textContent = 'שולח...';
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      form.reset();
      status.classList.add('ok');
      status.textContent = 'הפרטים נשלחו בהצלחה! נחזור אליך בדיסקרטיות.';
    } catch (err) {
      status.classList.add('err');
      status.textContent = 'אירעה שגיאה בשליחה. אפשר להתקשר אלינו: 050-8086254';
    } finally {
      btn.disabled = false;
    }
  });
});
