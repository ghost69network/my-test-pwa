// Реєструємо SW (цю сторінку теж обслуговуємо через SW)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
}

let deferredPrompt;
const installButton = document.getElementById('installButton');
const safariHelp = document.getElementById('safariHelp');

// Safari (де немає beforeinstallprompt)
const ua = navigator.userAgent;
const isSafari = /^((?!chrome|android).)*safari/i.test(ua);

// Кнопка для Chromium-браузерів
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installButton.classList.remove('hidden');
});

// Якщо Safari — показуємо інструкції
if (isSafari) {
    safariHelp.classList.remove('hidden');
}

installButton?.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
        console.log('Користувач встановив додаток');
    }
    deferredPrompt = null;
});

// Ховаємо кнопку, якщо вже встановлено
window.addEventListener('appinstalled', () => {
    installButton?.classList.add('hidden');
});
