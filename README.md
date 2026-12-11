# Денонощна аптека Живита, Варна

Едностраничен сайт с React, TypeScript и Vite. За локална работа използвайте Node.js 20.19+ (от серия 20) или 22.12+.

## Локална проверка

```sh
npm ci
npm run build
npm run preview
```

Отворете адреса, който показва Vite. В изходния код на страницата (`View Page Source`) се виждат съдържанието, мета таговете и JSON-LD. Страницата остава четима и при изключен JavaScript.

При `npm run build` Vite първо изгражда клиента. `vite-plugin-singlefile` вгражда JavaScript и CSS в `dist/index.html`. След това npm изпълнява `scripts/prerender.tsx` чрез `postbuild`: рендерира същия React компонент в HTML и го поставя в `#root`. В браузъра React използва `hydrateRoot`, за да направи този HTML интерактивен. Не е необходим сървър за рендериране при посещение.

Изображенията, визитката, лицензите и файловете за индексиране се копират от `public/` в `dist/`. При публикуване качете **цялото съдържание** на `dist/`, а не само HTML файла. Относителните пътища работят както в корена на домейн, така и под `/REPOSITORY/` в GitHub Pages.

## Преди публикуване

1. Заменете всички срещания на `https://EXAMPLE-DOMAIN.BG/` в `index.html`, `public/robots.txt` и `public/sitemap.xml` с крайния HTTPS адрес, включително последната наклонена черта. За проект в GitHub Pages адресът обикновено е `https://ACCOUNT.github.io/REPOSITORY/`.
2. Обновявайте `<lastmod>` в `public/sitemap.xml` при съществена промяна на съдържанието, не при всяко изграждане.
3. Изпълнете отново `npm run build` и публикувайте `dist/`. След публикуване проверете пълните адреси на началната страница, изображението за споделяне и `sitemap.xml`.

Роботите търсят `robots.txt` в корена на домейна. При публикуване само под `/REPOSITORY/` на споделен домейн, файлът в тази подпапка не управлява обхождането. Можете да подадете пълния адрес на `sitemap.xml` в Google Search Console.

## Качване в GitHub

Създайте празно хранилище в GitHub. За ново локално хранилище изпълнете следното от папката на проекта и заменете `ACCOUNT` и `REPOSITORY`:

```sh
git init -b main
git add .
git commit -m "Prepare Zhivita website"
git remote add origin https://github.com/ACCOUNT/REPOSITORY.git
git push -u origin main
```

Вече съществуващо хранилище не се инициализира отново. `node_modules/`, `dist/` и `.env*` не се качват с изходния код. Ако използвате GitHub Pages, публикувайте `dist/` отделно като Pages артефакт.