# Apple Center - Швидкий старт

## Встановлення

1. **Встановіть залежності:**
   ```bash
   npm install
   ```

2. **Налаштуйте Firebase:**
   - Створіть `.env.local` файл (скопіюйте з `.env.example`)
   - Вставте дані Firebase з [Firebase Console](https://console.firebase.google.com/)
   - Додайте email адміністратора

3. **Запустіть проєкт:**
   ```bash
   npm start
   ```

Проєкт відкриється на http://localhost:3000

---

## Налаштування Firebase

### 1. Отримайте конфігурацію:
- Перейдіть: https://console.firebase.google.com/
- Виберіть проєкт → Settings ⚙️ → Project settings
- Розділ "Your apps" → Web app (</>)
- Скопіюйте firebaseConfig

### 2. Заповніть `.env.local`:
```env
REACT_APP_FIREBASE_API_KEY=ваш_ключ
REACT_APP_FIREBASE_AUTH_DOMAIN=проєкт.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=проєкт_id
REACT_APP_FIREBASE_STORAGE_BUCKET=проєкт.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=ваш_id
REACT_APP_FIREBASE_APP_ID=ваш_app_id

REACT_APP_ADMIN_EMAILS=ваш.email@gmail.com
```

### 3. Увімкніть сервіси Firebase:
- **Authentication:** Email/Password
- **Firestore Database:** Створіть базу даних
- **Rules:** Додайте правила безпеки (див. SETUP_INSTRUCTIONS.md)

---

## Структура проєкту

```
src/
├── firebase/          # Конфігурація та функції Firebase
├── contexts/          # React контексти (AuthContext)
├── components/        # Компоненти (Header, Footer, форми)
├── pages/            # Сторінки додатку
└── styles/           # CSS стилі
```

---

## Команди

- `npm start` - запуск dev сервера
- `npm run build` - створення production білду
- `npm test` - запуск тестів

---

Детальна інструкція: **SETUP_INSTRUCTIONS.md**
