import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';

// Створення профілю користувача
export const createUserProfile = async (uid, userData) => {
  try {
    await setDoc(doc(db, 'users', uid), {
      ...userData,
      createdAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Помилка створення профілю:', error);
    return { success: false, error: error.message };
  }
};

// Отримання профілю користувача
export const getUserProfile = async (uid) => {
  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    } else {
      return { success: false, error: 'Профіль не знайдено' };
    }
  } catch (error) {
    console.error('Помилка отримання профілю:', error);
    return { success: false, error: error.message };
  }
};

// Створення заявки на ремонт
export const createRepairRequest = async (userId, requestData) => {
  try {
    const requestRef = doc(collection(db, 'repairRequests'));
    await setDoc(requestRef, {
      userId,
      ...requestData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, requestId: requestRef.id };
  } catch (error) {
    console.error('Помилка створення заявки:', error);
    return { success: false, error: error.message };
  }
};

// Отримання заявок користувача
export const getUserRepairRequests = async (userId) => {
  try {
    const q = query(
      collection(db, 'repairRequests'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const requests = [];
    querySnapshot.forEach((doc) => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: requests };
  } catch (error) {
    console.error('Помилка отримання заявок:', error);
    return { success: false, error: error.message };
  }
};

// Отримання всіх заявок (для адміна)
export const getAllRepairRequests = async () => {
  try {
    const q = query(
      collection(db, 'repairRequests'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const requests = [];
    querySnapshot.forEach((doc) => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: requests };
  } catch (error) {
    console.error('Помилка отримання заявок:', error);
    return { success: false, error: error.message };
  }
};

// Оновлення статусу заявки
export const updateRepairRequestStatus = async (requestId, status) => {
  try {
    const requestRef = doc(db, 'repairRequests', requestId);
    await updateDoc(requestRef, {
      status,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Помилка оновлення статусу:', error);
    return { success: false, error: error.message };
  }
};

// Додавання фідбеку до заявки (від адміна)
export const addFeedbackToRequest = async (requestId, feedback, adminEmail) => {
  try {
    const requestRef = doc(db, 'repairRequests', requestId);
    await updateDoc(requestRef, {
      feedback: {
        message: feedback,
        adminEmail,
        timestamp: serverTimestamp()
      },
      status: 'reviewed',
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Помилка додавання фідбеку:', error);
    return { success: false, error: error.message };
  }
};

// Отримання конкретної заявки
export const getRepairRequest = async (requestId) => {
  try {
    const docRef = doc(db, 'repairRequests', requestId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    } else {
      return { success: false, error: 'Заявку не знайдено' };
    }
  } catch (error) {
    console.error('Помилка отримання заявки:', error);
    return { success: false, error: error.message };
  }
};
