if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' })
            .then(r => console.log('SW ok', r))
            .catch(e => console.log('SW fail', e));
    });
}
