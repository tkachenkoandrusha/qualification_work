import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getAllRepairRequests, addFeedbackToRequest, updateRepairRequestStatus } from '../firebase/firestore';
import '../styles/AdminPanel.css';

const AdminPanel = () => {
  const { currentUser, isUserAdmin } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (isUserAdmin) {
      loadAllRequests();
    }
  }, [isUserAdmin]);

  const loadAllRequests = async () => {
    setLoading(true);
    const result = await getAllRepairRequests();
    if (result.success) {
      setRequests(result.data);
    }
    setLoading(false);
  };

  const handleFeedbackSubmit = async (requestId) => {
    if (!feedback.trim()) {
      alert('Будь ласка, введіть відповідь');
      return;
    }

    setSubmitting(true);
    const result = await addFeedbackToRequest(requestId, feedback, currentUser.email);

    if (result.success) {
      setFeedback('');
      setSelectedRequest(null);
      loadAllRequests();
    } else {
      alert('Помилка при відправці відповіді');
    }

    setSubmitting(false);
  };

  const handleStatusChange = async (requestId, newStatus) => {
    const result = await updateRepairRequestStatus(requestId, newStatus);
    if (result.success) {
      loadAllRequests();
    } else {
      alert('Помилка при зміні статусу');
    }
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

  const filteredRequests = filterStatus === 'all'
    ? requests
    : requests.filter(req => req.status === filterStatus);

  if (!isUserAdmin) {
    return (
      <div className="admin-panel-container">
        <div className="access-denied">
          <h2>Доступ заборонено</h2>
          <p>У вас немає прав для перегляду цієї сторінки</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel-container">
      <div className="admin-header">
        <h1>Адмін панель</h1>
        <div className="stats">
          <div className="stat-card">
            <span className="stat-number">{requests.length}</span>
            <span className="stat-label">Всього заявок</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {requests.filter(r => r.status === 'pending').length}
            </span>
            <span className="stat-label">Очікують</span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <label>Фільтр за статусом:</label>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">Всі</option>
          <option value="pending">Очікує розгляду</option>
          <option value="reviewed">Переглянуто</option>
          <option value="in_progress">В роботі</option>
          <option value="completed">Завершено</option>
          <option value="cancelled">Скасовано</option>
        </select>
      </div>

      {loading ? (
        <p className="loading-text">Завантаження...</p>
      ) : filteredRequests.length === 0 ? (
        <div className="empty-state">
          <p>Немає заявок для відображення</p>
        </div>
      ) : (
        <div className="admin-requests-grid">
          {filteredRequests.map((request) => (
            <div key={request.id} className="admin-request-card">
              <div className="request-header">
                <div>
                  <h3>{request.deviceType} {request.deviceModel}</h3>
                  <p className="user-info">
                    Користувач: {request.userName} ({request.userEmail})
                  </p>
                </div>
                <span className={`status-badge ${getStatusClass(request.status)}`}>
                  {getStatusLabel(request.status)}
                </span>
              </div>

              <div className="request-body">
                <div className="request-info">
                  <strong>Опис проблеми:</strong>
                  <p>{request.problemDescription}</p>
                </div>

                <div className="request-meta">
                  <span>Терміновість: <strong>{getUrgencyLabel(request.urgency)}</strong></span>
                  <span>Створено: {formatDate(request.createdAt)}</span>
                </div>

                <div className="status-change">
                  <label>Змінити статус:</label>
                  <select
                    value={request.status}
                    onChange={(e) => handleStatusChange(request.id, e.target.value)}
                  >
                    <option value="pending">Очікує розгляду</option>
                    <option value="reviewed">Переглянуто</option>
                    <option value="in_progress">В роботі</option>
                    <option value="completed">Завершено</option>
                    <option value="cancelled">Скасовано</option>
                  </select>
                </div>

                {request.feedback ? (
                  <div className="existing-feedback">
                    <strong>Відповідь адміністратора:</strong>
                    <p>{request.feedback.message}</p>
                    <small>{request.feedback.adminEmail} - {formatDate(request.feedback.timestamp)}</small>
                  </div>
                ) : (
                  <div className="feedback-form">
                    {selectedRequest === request.id ? (
                      <>
                        <textarea
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Введіть відповідь для користувача..."
                          rows="4"
                        />
                        <div className="feedback-actions">
                          <button
                            onClick={() => handleFeedbackSubmit(request.id)}
                            disabled={submitting}
                            className="btn-primary"
                          >
                            {submitting ? 'Відправка...' : 'Відправити'}
                          </button>
                          <button
                            onClick={() => {
                              setSelectedRequest(null);
                              setFeedback('');
                            }}
                            className="btn-secondary"
                          >
                            Скасувати
                          </button>
                        </div>
                      </>
                    ) : (
                      <button
                        onClick={() => setSelectedRequest(request.id)}
                        className="btn-secondary"
                      >
                        Додати відповідь
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
