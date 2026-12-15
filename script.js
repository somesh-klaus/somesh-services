const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.focus();
  }
});
const filters = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('#search');
let category = 'all';
function filterProducts() {
  const term = search.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll('.product').forEach(card => {
    const visible = (category === 'all' || category === card.dataset.category) && card.dataset.name.includes(term);
    card.hidden = !visible; if (visible) count++;
  });
  filters.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter === category)));
  document.querySelector('#result-count').textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  document.querySelector('#empty').hidden = count > 0;
}
if (search) {
  const fromHash = () => { const saved = readCookie('somesh_cookie_choice') === 'allow' ? readCookie('somesh_equipment_filter') : ''; const hash = location.hash.slice(1) || saved; category = filters.some(b => b.dataset.filter === hash) ? hash : 'all'; filterProducts(); };
  filters.forEach(button => button.addEventListener('click',() => { category = button.dataset.filter; if (readCookie('somesh_cookie_choice') === 'allow') writeCookie('somesh_equipment_filter', category); history.replaceState(null,'',category === 'all' ? location.pathname : '#'+category); filterProducts(); }));
  search.addEventListener('input',filterProducts); window.addEventListener('hashchange',fromHash); fromHash();
}
const form = document.querySelector('#quote-form');
if (form) {
  document.querySelector('#equipment-choice').value = (new URLSearchParams(location.search).get('equipment') || '').slice(0,200);
  const date = form.elements.date;
  const now = new Date(); date.min = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  form.addEventListener('input',()=> {document.querySelector('#form-result').hidden = true;});
  form.addEventListener('submit',e => {
    e.preventDefault(); if (!form.reportValidity()) return;
    const data = new FormData(form);
    const labels = {name:'Name',phone:'Phone',email:'Email',date:'Event date',city:'City / venue',purpose:'Enquiry type',equipment:'Equipment',message:'Details'};
    const message = 'Hello Somesh Services, I would like a quote.\n\n'+Object.entries(labels).filter(([key])=>String(data.get(key)||'').trim()).map(([key,label])=>`${label}: ${String(data.get(key)).trim()}`).join('\n');
    document.querySelector('#send-whatsapp').href = 'https://wa.me/919841176652?text='+encodeURIComponent(message);
    document.querySelector('#send-email').href = 'mailto:someshservices2020@gmail.com?subject='+encodeURIComponent('Equipment enquiry — '+(data.get('equipment') || 'Somesh Services'))+'&body='+encodeURIComponent(message);
    window.someshAnalytics?.track('quote_prepared');
    const result = document.querySelector('#form-result'); result.hidden = false; result.scrollIntoView({block:'nearest',behavior:'smooth'});
  });
}
