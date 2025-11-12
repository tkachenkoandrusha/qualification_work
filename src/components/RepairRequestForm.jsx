import React, { useState } from 'react';
import { createRepairRequest } from '../firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import '../styles/RepairRequestForm.css';

const RepairRequestForm = ({ onSuccess }) => {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    deviceType: 'iPhone',
    deviceModel: '',
    problemDescription: '',
    urgency: 'normal'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.deviceModel || !formData.problemDescription) {
      setError('Будь ласка, заповніть всі обов\'язкові поля');
      setLoading(false);
      return;
    }

    const result = await createRepairRequest(currentUser.uid, {
      ...formData,
      userEmail: currentUser.email,
      userName: currentUser.displayName
    });

    if (result.success) {
      setFormData({
        deviceType: 'iPhone',
        deviceModel: '',
        problemDescription: '',
        urgency: 'normal'
      });
      if (onSuccess) onSuccess();
    } else {
      setError('Помилка при створенні заявки. Спробуйте ще раз');
    }

    setLoading(false);
  };

  return (
    <div className="repair-request-form">
      <h3>Нова заявка на ремонт</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="deviceType">Тип пристрою *</label>
          <select
            id="deviceType"
            name="deviceType"
            value={formData.deviceType}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="iPhone">iPhone</option>
            <option value="iPad">iPad</option>
            <option value="MacBook">MacBook</option>
            <option value="iMac">iMac</option>
            <option value="Apple Watch">Apple Watch</option>
            <option value="AirPods">AirPods</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="deviceModel">Модель пристрою *</label>
          <input
            type="text"
            id="deviceModel"
            name="deviceModel"
            value={formData.deviceModel}
            onChange={handleChange}
            placeholder="Наприклад: iPhone 14 Pro, MacBook Air M2"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="problemDescription">Опис проблеми *</label>
          <textarea
            id="problemDescription"
            name="problemDescription"
            value={formData.problemDescription}
            onChange={handleChange}
            placeholder="Детально опишіть проблему з вашим пристроєм..."
            rows="5"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="urgency">Терміновість</label>
          <select
            id="urgency"
            name="urgency"
            value={formData.urgency}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="low">Низька</option>
            <option value="normal">Звичайна</option>
            <option value="high">Висока</option>
            <option value="urgent">Термінова</option>
          </select>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Створення заявки...' : 'Відправити заявку'}
        </button>
      </form>
    </div>
  );
};

export default RepairRequestForm;
