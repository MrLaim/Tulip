# Tulip — сезонный учёт

React + Vite + Supabase. Интерфейс рассчитан на существующую схему `tulip_season_supabase` (SQL v1.0).

## Локальный запуск
1. Установите Node.js LTS.
2. Скопируйте `.env.example` в `.env`.
3. Вставьте Project URL и publishable/anon key из Supabase → Project Settings → API.
4. Выполните `npm install`, затем `npm run dev`.

## Публикация Cloudflare Pages
- Загрузите содержимое проекта в GitHub-репозиторий.
- Cloudflare → Workers & Pages → Create → Pages → Connect to Git.
- Build command: `npm run build`; Build output directory: `dist`.
- В Settings → Environment variables добавьте `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY` для Production (и Preview при необходимости).
- После добавления переменных запустите новую сборку.
- В Supabase → Authentication → URL Configuration укажите адрес Cloudflare Pages в Site URL и Redirect URLs (например `https://your-site.pages.dev/**`).

## Безопасность
В браузере используется только publishable/anon key. Никогда не добавляйте `service_role` или secret key в `.env` фронтенда или GitHub. Доступ защищают Auth и RLS в Supabase.

## Существующая БД
Этот проект не создаёт и не изменяет схему. Он ожидает таблицы, views, RPC и политики из вашего SQL v1.0. Аккаунты создаются через Supabase Auth; триггер SQL создаёт соответствующий `staff_profiles`.

## Важные настройки перед запуском
- Проверьте, что у всех сотрудников есть Auth-аккаунт и `staff_profiles.is_active = true`.
- Настройте SMTP в Supabase для надёжной отправки подтверждений смены почты и восстановления пароля.
- Включите подтверждение новой почты в Auth settings.
- Включите Realtime для `sales_events`, `stock_events`, `shift_closures` (в SQL это уже предусмотрено).
- Сначала проверьте операции на тестовом сезоне и тестовых данных.

## Возможности
- Вход по email/паролю, восстановление пароля, смена email и пароля через Supabase Auth.
- Сезоны и сорта; цена и себестоимость по сезону.
- Партии луковиц, складские перемещения через RPC, остатки по этапам.
- Быстрые продажи и крупные заказы через RPC, корректировка продаж обратной операцией.
- Закрытие дня и сверка наличных/переводов.
- Расходы, финансовые сводки, экспорт Excel.
- Приватные заметки/задачи; тема оформления; Realtime.

Примечание: система не заменяет проверку бизнес-операций на реальных данных. Перед первым рабочим сезоном проведите контрольный прогон всех переходов склада, продаж, коррекций и закрытия смены.
