import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { getUserProfile } from '../firebase/firestore';
import { isAdmin } from '../firebase/auth';

const AuthContext = createContext();

// Хук для використання контексту авторизації
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth повинен використовуватися всередині AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isUserAdmin, setIsUserAdmin] = useState(false);

  useEffect(() => {
    // Якщо Firebase не налаштований, просто вимикаємо loading
    if (!auth) {
      setLoading(false);
      return;
    }

    // Відстеження змін стану авторизації
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);

      if (user) {
        try {
          // Отримання профілю користувача з Firestore
          const result = await getUserProfile(user.uid);
          if (result.success) {
            setUserProfile(result.data);
          }

          // Перевірка чи є користувач адміном
          setIsUserAdmin(isAdmin(user.email));
        } catch (error) {
          console.error('Помилка при завантаженні профілю:', error);
        }
      } else {
        setUserProfile(null);
        setIsUserAdmin(false);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    isUserAdmin,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
