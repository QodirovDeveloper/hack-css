# HackCSS — Onlayn Frontend Quiz O'yini

**HackCSS** — bu interaktiv onlayn o'yin bo‘lib, foydalanuvchilar HTML va CSS bilimlarini mustahkamlashlari mumkin. O'yin real vaqtda ishlaydi, ballarni hisoblaydi va foydalanuvchilar bir-birlari bilan raqobatlashadi.

## 🔹 Loyihaning maqsadi

- Foydalanuvchilar HTML va CSS bo‘yicha quiz savollariga javob beradi.
- Har bir to‘g‘ri javob foydalanuvchiga ball qo‘shadi, noto‘g‘ri javob esa ballni oshirmaydi yoki kamaytiradi.
- Maxsus “Raqib parolini topish” mini-o‘yini: foydalanuvchilar boshqa foydalanuvchilarning parollarini topishga harakat qiladi va shunday qilib qo‘shimcha ball oladi.
- Admin panel orqali barcha foydalanuchilarni kuzatish, ularning ballarini va o‘yin vaqtini boshqarish mumkin.

## 🔹 Texnologiyalar

- **Frontend:** React 19.1, JSX, CSS (hacking style)
- **Backend:** MockAPI (https://68d4b142e29051d1c0abd1b4.mockapi.io/hackercss)
- **HTTP:** Axios
- **State Management:** React useState, useEffect
- **UI/UX:** Hacker-stil dizayn, fon ranglari (to‘g‘ri javob yashil, noto‘g‘ri javob qizil)

## 🔹 O'yin Qoidalari

1. Foydalanuvchi o‘z ismi va parolini kiritadi.
2. Savollar ketma-ket beriladi.
3. Har bir savolga javob bergandan so‘ng:
   - To‘g‘ri javob: fon yashil rangga o‘tadi, ball oshadi.
   - Noto‘g‘ri javob: fon qizil rangga o‘tadi, ball kamayishi mumkin.
4. Har bir daqiqa oxirida mini-o‘yinda boshqa foydalanuvchining parolini topish imkoniyati paydo bo‘ladi.
5. O'yin 10 daqiqa davom etadi yoki barcha savollar tugagach to‘xtaydi.

## 🔹 Admin Panel

- Kirish: `?admin=true` URL parametri orqali
- **Admin URL:** [https://hack-css.vercel.app/?admin=true](https://hack-css.vercel.app/?admin=true)
- Admin panelda:
  - Foydalanuvchilar ro'yxati va ularning ballari
  - Level va o'yin statusi
  - O‘yin boshlanish vaqti (boshlash tugmasi bilan)
  - Ballar yangilanishi real vaqtda
  - Foydalanuvchilar eng baland ball bo‘yicha saralanadi

## 🔹 Foydalanuvchi (User) URL

- Oddiy foydalanuvchi URL: [https://hack-css.vercel.app](https://hack-css.vercel.app)

## 🔹 Loyihani Ishga Tushurish

1. Loyihani klonlash:
   ```bash
   git clone <repo-url>
   cd hacker-css
   ```


# HackerCSS

## О проекте
HackerCSS — это интерактивная образовательная игра для изучения HTML и CSS с элементами «взлома».
Пользователи решают вопросы по CSS/HTML и могут пытаться угадать пароли других игроков.
В проект добавлен мини-клон игры **Flexbox Froggy**, чтобы практиковать CSS Flexbox через визуальные задания.

## URL проекта
- **Админ-панель:** [https://hack-css.vercel.app/?admin=true](https://hack-css.vercel.app/?admin=true)
  Используется для наблюдения за игроками, начала игры и просмотра очков.
- **Игроки:** [https://hack-css.vercel.app](https://hack-css.vercel.app)
  Обычные пользователи заходят сюда для участия в игре.

## Функционал

### Для админа (`?admin=true`)
- Просмотр всех игроков
- Сортировка игроков по очкам
- Отслеживание прогресса и уровней
- Запуск игры и общий таймер

### Для игрока
- Регистрация / вход с именем и паролем
- Ответы на вопросы по CSS и HTML
- Мини-игра по угадыванию пароля других игроков
- Таймер на игру (10 минут)
- Интерактивная игра Flexbox Froggy для практики CSS Flexbox

## Технологии
- **Frontend:** React 19 + Vite, Tailwind CSS
- **Backend:** MockAPI ([https://68d4ea1ae29051d1c0ac7f4f.mockapi.io/flexbox](https://68d4ea1ae29051d1c0ac7f4f.mockapi.io/flexbox))
- **HTTP-запросы:** Axios

## Как запустить
1. Клонировать репозиторий
2. `npm install` — установить зависимости
3. `npm run dev` — запустить проект локально
