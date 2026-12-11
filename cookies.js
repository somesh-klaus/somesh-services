const cookiePanel = document.querySelector('#cookie-panel');
const cookieSettings = document.querySelector('#cookie-settings');
const cookieLifetime = 180 * 24 * 60 * 60;

function readCookie(name) {
  try {
    const match = document.cookie.split('; ').find(entry => entry.startsWith(name + '='));
    return match ? match.slice(name.length + 1) : '';
  } catch { return ''; }
}

function writeCookie(name, value, age = cookieLifetime) {
  try {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = name + '=' + value + '; Path=/; Max-Age=' + age + '; SameSite=Lax' + secure;
  } catch { /* The website also works when the browser blocks cookies. */ }
}

if (cookiePanel && cookieSettings) {
  const choice = readCookie('somesh_cookie_choice');
  cookieSettings.hidden = false;
  cookiePanel.hidden = choice === 'allow' || choice === 'essential';
  cookieSettings.addEventListener('click', () => {
    cookiePanel.hidden = false;
    cookiePanel.querySelector('button').focus();
  });
  cookiePanel.addEventListener('click', event => {
    const selected = event.target.closest('[data-cookie-choice]')?.dataset.cookieChoice;
    if (!selected) return;
    writeCookie('somesh_cookie_choice', selected);
    if (selected === 'essential') writeCookie('somesh_equipment_filter', '', 0);
    cookiePanel.hidden = true;
    cookieSettings.focus({preventScroll: true});
  });
}
