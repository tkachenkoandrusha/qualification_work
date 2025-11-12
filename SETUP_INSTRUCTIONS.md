# Інструкція по налаштуванню Apple Center

## Архітектура проєкту

Проєкт використовує:
- **React** - фронтенд
- **Firebase Authentication** - авторизація та реєстрація користувачів
- **Firebase Firestore** - база даних для зберігання заявок на ремонт
- **React Router** - маршрутизація

## Структура проєкту

```
src/
├── firebase/
│   ├── config.js          # Конфігурація Firebase
│   ├── auth.js            # Функції авторизації
│   └── firestore.js       # Функції роботи з базою даних
├── contexts/
│   └── AuthContext.jsx    # Контекст для управління станом користувача
├── components/
│   ├── Header.jsx         # Шапка сайту з навігацією
│   ├── Footer.jsx         # Підвал сайту
│   ├── PrivateRoute.jsx   # Захист роутів для авторизованих користувачів
│   ├── AdminRoute.jsx     # Захист роутів тільки для адміністраторів
│   └── RepairRequestForm.jsx # Форма створення заявки на ремонт
├── pages/
│   ├── Home.jsx           # Головна сторінка
│   ├── Login.jsx          # Сторінка входу
│   ├── Register.jsx       # Сторінка реєстрації
│   ├── Dashboard.jsx      # Особистий кабінет користувача
│   ├── AdminPanel.jsx     # Адмін панель
│   ├── Repair.jsx         # Інформація про ремонт
│   ├── TradeIn.jsx        # Trade-in
│   └── About.jsx          # Про нас
└── styles/               # CSS файли
```

## Крок 1: Створення проєкту Firebase

1. Перейдіть на [Firebase Console](https://console.firebase.google.com/)
2. Натисніть "Add project" (Створити проєкт)
3. Введіть назву проєкту (наприклад, "apple-center")
4. Дочекайтеся створення проєкту

## Крок 2: Налаштування Authentication

1. У лівому меню виберіть **Authentication**
2. Натисніть "Get started"
3. Виберіть метод входу **Email/Password**
4. Увімкніть його та збережіть

## Крок 3: Налаштування Firestore Database

1. У лівому меню виберіть **Firestore Database**
2. Натисніть "Create database"
3. Виберіть режим **Test mode** (для розробки) або **Production mode** (для продакшену)
4. Виберіть локацію (наприклад, europe-west)
5. Натисніть "Enable"

### Правила безпеки Firestore (для Production mode)

Додайте ці правила в розділі **Rules**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Правила для користувачів
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    // Правила для заявок на ремонт
    match /repairRequests/{requestId} {
      // Читати може тільки власник заявки або адмін
      allow read: if request.auth != null &&
        (resource.data.userId == request.auth.uid ||
         request.auth.token.email in get(/databases/$(database)/documents/config/admins).data.emails);

      // Створювати може будь-який авторизований користувач
      allow create: if request.auth != null &&
        request.resource.data.userId == request.auth.uid;

      // Оновлювати може тільки адмін
      allow update: if request.auth != null &&
        request.auth.token.email in get(/databases/$(database)/documents/config/admins).data.emails;

      // Видаляти не може ніхто (для збереження історії)
      allow delete: if false;
    }
  }
}
```

**Для Test mode** (тимчасово, на час розробки):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

## Крок 4: Отримання конфігурації Firebase

1. У налаштуваннях проєкту (іконка шестерінки → Project settings)
2. Прокрутіть вниз до розділу "Your apps"
3. Натисніть на іконку Web (</>) - "Add app"
4. Введіть назву додатку (наприклад, "apple-center-web")
5. Скопіюйте конфігурацію Firebase

## Крок 5: Налаштування змінних оточення

1. Створіть файл `.env.local` в корені проєкту:
```bash
cp .env.example .env.local
```

2. Відкрийте `.env.local` та заповніть даними з Firebase:
```env
REACT_APP_FIREBASE_API_KEY=ваш_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=ваш_project_id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=ваш_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=ваш_project_id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=ваш_sender_id
REACT_APP_FIREBASE_APP_ID=ваш_app_id

# Email адміністраторів (через кому)
REACT_APP_ADMIN_EMAILS=admin@example.com,sofia@example.com
```

## Крок 6: Встановлення залежностей

```bash
npm install
```

## Крок 7: Запуск проєкту

```bash
npm start
```

Проєкт буде доступний за адресою: http://localhost:3000

## Функціонал системи

### Для користувачів:

1. **Реєстрація** (`/register`)
   - Вказати ім'я, email, телефон, пароль
   - Автоматично створюється профіль у Firestore

2. **Авторизація** (`/login`)
   - Вхід за email та паролем

3. **Особистий кабінет** (`/dashboard`)
   - Перегляд своїх заявок на ремонт
   - Створення нової заявки
   - Перегляд відповідей від адміністратора

4. **Створення заявки**
   - Вибір типу пристрою (iPhone, iPad, MacBook, etc.)
   - Вказання моделі
   - Опис проблеми
   - Вказання терміновості

### Для адміністраторів:

1. **Адмін панель** (`/admin`)
   - Доступна тільки для користувачів, чий email вказаний в `REACT_APP_ADMIN_EMAILS`
   - Перегляд всіх заявок
   - Фільтрація за статусом
   - Зміна статусу заявки
   - Додавання фідбеку до заявки

2. **Статуси заявок:**
   - `pending` - Очікує розгляду
   - `reviewed` - Переглянуто
   - `in_progress` - В роботі
   - `completed` - Завершено
   - `cancelled` - Скасовано

## Структура бази даних Firestore

### Колекція `users`
```javascript
{
  uid: "user_id",
  email: "user@example.com",
  displayName: "Ім'я користувача",
  phone: "+380XXXXXXXXX",
  role: "user",
  createdAt: timestamp
}
```

### Колекція `repairRequests`
```javascript
{
  id: "request_id",
  userId: "user_id",
  userEmail: "user@example.com",
  userName: "Ім'я користувача",
  deviceType: "iPhone",
  deviceModel: "iPhone 14 Pro",
  problemDescription: "Опис проблеми",
  urgency: "normal", // low, normal, high, urgent
  status: "pending",
  createdAt: timestamp,
  updatedAt: timestamp,
  feedback: {
    message: "Відповідь адміністратора",
    adminEmail: "admin@example.com",
    timestamp: timestamp
  }
}
```

## Безпека

1. Ніколи не додавайте файл `.env.local` до Git
2. Використовуйте правила безпеки Firestore для обмеження доступу
3. Email адміністраторів зберігаються в змінних оточення
4. Паролі хешуються Firebase Authentication

## Розгортання

### Для Firebase Hosting:

1. Встановіть Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Авторизуйтеся:
```bash
firebase login
```

3. Ініціалізуйте Firebase:
```bash
firebase init
```

4. Виберіть Hosting та вкажіть папку `build`

5. Створіть білд:
```bash
npm run build
```

6. Розгорніть:
```bash
firebase deploy
```

## Підтримка

При виникненні проблем перевірте:
1. Чи правильно заповнені змінні оточення в `.env.local`
2. Чи увімкнена Email/Password авторизація в Firebase
3. Чи створена Firestore база даних
4. Чи правильно налаштовані правила безпеки Firestore
