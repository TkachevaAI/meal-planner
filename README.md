Meal Planner — Планировщик меню на неделю
Приложение для планирования меню на неделю. Состоит из серверной части на Python (Flask) и веб-интерфейса на JavaScript.

Docker-образ сервера

Образ сервера доступен в GitHub Container Registry:

docker pull ghcr.io/tkachevaai/meal-planner-backend:latest

Запуск сервера

docker run -d -p 8000:8000 --name meal-planner ghcr.io/tkachevaai/meal-planner-backend:latest

После запуска сервер доступен по адресу http://localhost:8000.

Проверка работы сервера:

curl http://localhost:8000/health

Ожидаемый ответ: {"status":"ok"}.

Сайт приложения
https://tkachevaai.github.io/meal-planner/

1. Запустите контейнер с сервером (команда выше).
2. Откройте сайт.
3. Введите адрес сервера: http://localhost:8000.
4. Нажмите «Сохранить» — адрес сохранится в localStorage.
5. Нажмите «Сгенерировать меню на неделю».

Документация API (Swagger UI) доступна по ссылке:

https://tkachevaai.github.io/meal-planner/docs/
