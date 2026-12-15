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
  const categoryBox = document.querySelector('#remember-category');
  const analyticsBox = document.querySelector('#allow-analytics');
  const analyticsCookie = 'somesh_analytics';
  function restoreChoices() {
    categoryBox.checked = readCookie('somesh_cookie_choice') === 'allow';
    analyticsBox.checked = readCookie(analyticsCookie) === 'yes';
  }
  restoreChoices();
  cookieSettings.hidden = false;
  cookiePanel.hidden = ['yes', 'no'].includes(readCookie(analyticsCookie));
  if (analyticsBox.checked) window.someshAnalytics?.start();
  cookieSettings.addEventListener('click', () => {
    restoreChoices();
    cookiePanel.hidden = false;
    categoryBox.focus();
  });
  cookiePanel.addEventListener('click', event => {
    const choice = event.target.closest('[data-cookie-choice]')?.dataset.cookieChoice;
    if (!choice) return;
    const remember = choice === 'save' && categoryBox.checked;
    const measure = choice === 'save' && analyticsBox.checked;
    writeCookie('somesh_cookie_choice', remember ? 'allow' : 'essential');
    if (!remember) writeCookie('somesh_equipment_filter', '', 0);
    writeCookie(analyticsCookie, measure ? 'yes' : 'no');
    cookiePanel.hidden = true;
    cookieSettings.focus({preventScroll: true});
    if (measure) window.someshAnalytics?.start();
    else window.someshAnalytics?.stop();
  });
}
