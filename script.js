// ================== إدارة اللغة ==================
const translations = {
    ar: {
        loginBtn: "تسجيل عن طريق البريد الإلكتروني"
    },
    en: {
        loginBtn: "Login via Email"
    }
};

let currentLang = localStorage.getItem('language') || 'ar';

const bgVideo = document.getElementById('bgVideo');

const videoSources = {
    ar: 'https://a.top4top.io/m_3738jfzd90.mp4',
    en: 'https://f.top4top.io/m_3738qr7lb0.mp4'
};

function applyLanguage() {
    const t = translations[currentLang];
    document.getElementById('loginBtn').innerText = t.loginBtn;

    const htmlTag = document.documentElement;
    if (currentLang === 'ar') {
        htmlTag.setAttribute('dir', 'rtl');
        htmlTag.setAttribute('lang', 'ar');
    } else {
        htmlTag.setAttribute('dir', 'ltr');
        htmlTag.setAttribute('lang', 'en');
    }

    const langCheckbox = document.getElementById('langCheckbox');
    if (langCheckbox) langCheckbox.checked = (currentLang === 'en');

    // تبديل الفيديو فوراً بدون load() زائد
    if (bgVideo) {
        const newSrc = videoSources[currentLang];
        if (bgVideo.src !== newSrc) {
            bgVideo.src = newSrc;
            // إعادة التشغيل فوراً – المتصفح سيعيد التحميل تلقائياً
            bgVideo.play().catch(e => console.log('تشغيل الفيديو:', e));
        }
    }
}

const langCheckbox = document.getElementById('langCheckbox');
if (langCheckbox) {
    langCheckbox.addEventListener('change', () => {
        currentLang = langCheckbox.checked ? 'en' : 'ar';
        localStorage.setItem('language', currentLang);
        applyLanguage();
    });
}
applyLanguage();

// ================== إدارة الوضع الداكن/الفاتح ==================
const themeCheckbox = document.getElementById('themeCheckbox');
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeCheckbox) themeCheckbox.checked = true;
} else {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeCheckbox) themeCheckbox.checked = false;
}
if (themeCheckbox) {
    themeCheckbox.addEventListener('change', function(e) {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });
}