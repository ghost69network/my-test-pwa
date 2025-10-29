![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-blue)
![HTML5](https://img.shields.io/badge/HTML-5-orange)
![PWA](https://img.shields.io/badge/PWA-Ready-brightgreen)

# My Test PWA

# My Test PWA

Простий Progressive Web App із офлайн-режимом, маніфестом та сторінкою встановлення.

## Live
- Головна: https://ghost69network.github.io/my-test-pwa/
- Сторінка встановлення: https://ghost69network.github.io/my-test-pwa/install.html

## Структура
- `index.html` — головна сторінка
- `install.html` — сторінка встановлення
- `manifest.json` — маніфест (start_url/scope = "./")
- `sw.js` — service worker (кеш і офлайн)
- `icons/` — іконки 192/512
- `.nojekyll` — вимикає обробку Jekyll на GitHub Pages

## Розробка локально
```bash
python3 -m http.server 8000
# http://localhost:8000/
