// ملف مشترك: اتصال Supabase + شريط التنقل + تثبيت التطبيق
// لازم يتحمّل بعد مكتبة supabase و config.js
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = (id) => document.getElementById(id);

const NAV = [
  ['products.html', '🏠', 'الرئيسية'],
  ['my-products.html', '📦', 'منتجاتي'],
  ['chat.html', '💬', 'رسائلي']
];

// استدعيها في كل صفحة داخلية: renderNav('products.html')
function renderNav(active) {
  const h = document.createElement('header');
  h.className = 'topbar';
  h.innerHTML = '<a class="brand" href="products.html"><img src="icon.svg" alt=""><span>' + APP_NAME + '</span></a><nav class="tabs"></nav>';
  const tabs = h.querySelector('.tabs');
  NAV.forEach(([href, icon, label]) => {
    const a = document.createElement('a');
    a.href = href;
    if (href === active) a.className = 'on';
    a.innerHTML = '<span class="ic">' + icon + '</span><span>' + label + '</span>';
    tabs.appendChild(a);
  });
  document.body.prepend(h);
}

// بترجّع المستخدم الحالي، أو بتودّيه لصفحة الدخول
async function requireAuth() {
  const { data } = await sb.auth.getSession();
  if (!data.session) { location.replace('index.html'); return null; }
  return data.session.user;
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
