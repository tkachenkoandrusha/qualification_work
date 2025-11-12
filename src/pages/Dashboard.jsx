import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserRepairRequests } from '../firebase/firestore';
import RepairRequestForm from '../components/RepairRequestForm';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { currentUser, userProfile } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    const result = await getUserRepairRequests(currentUser.uid);
    if (result.success) {
      setRequests(result.data);
    }
    setLoading(false);
  }, [currentUser.uid]);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleRequestCreated = () => {
    setShowForm(false);
    loadRequests();
  };

  const getStatusLabel = (status) => {
    const statusMap = {
      pending: 'Очікує розгляду',
      reviewed: 'Переглянуто',
      in_progress: 'В роботі',
      completed: 'Завершено',
      cancelled: 'Скасовано'
    };
    return statusMap[status] || status;
  };

  const getStatusClass = (status) => {
    const classMap = {
      pending: 'status-pending',
      reviewed: 'status-reviewed',
      in_progress: 'status-progress',
      completed: 'status-completed',
      cancelled: 'status-cancelled'
    };
    return classMap[status] || '';
  };

  const getUrgencyLabel = (urgency) => {
    const urgencyMap = {
      low: 'Низька',
      normal: 'Звичайна',
      high: 'Висока',
      urgent: 'Термінова'
    };
    return urgencyMap[urgency] || urgency;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Н/Д';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('uk-UA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Особистий кабінет</h1>
          <p>Вітаємо, {userProfile?.displayName || currentUser.email}!</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Закрити форму' : 'Нова заявка'}
        </button>
      </div>

      {showForm && (
        <RepairRequestForm onSuccess={handleRequestCreated} />
      )}

      <div className="requests-section">
        <h2>Мої заявки</h2>
        {loading ? (
          <p className="loading-text">Завантаження...</p>
        ) : requests.length === 0 ? (
          <div className="empty-state">
            <p>У вас поки немає заявок на ремонт</p>
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              Створити першу заявку
            </button>
          </div>
        ) : (
          <div className="requests-grid">
            {requests.map((request) => (
              <div key={request.id} className="request-card">
                <div className="request-header">
                  <h3>{request.deviceType} {request.deviceModel}</h3>
                  <span className={`status-badge ${getStatusClass(request.status)}`}>
                    {getStatusLabel(request.status)}
                  </span>
                </div>
                <div className="request-body">
                  <div className="request-info">
                    <strong>Проблема:</strong>
                    <p>{request.problemDescription}</p>
                  </div>
                  <div className="request-meta">
                    <span className="urgency">
                      Терміновість: {getUrgencyLabel(request.urgency)}
                    </span>
                    <span className="date">
                      Створено: {formatDate(request.createdAt)}
                    </span>
                  </div>
                  {request.feedback && (
                    <div className="feedback-section">
                      <strong>Відповідь адміністратора:</strong>
                      <p>{request.feedback.message}</p>
                      <small>
                        {formatDate(request.feedback.timestamp)}
                      </small>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
