import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../firebase/auth';
import '../styles/Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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

    // Валідація
    if (!formData.displayName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
      setError('Будь ласка, заповніть всі поля');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Паролі не співпадають');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль повинен містити щонайменше 6 символів');
      setLoading(false);
      return;
    }

    const result = await registerUser(
      formData.email,
      formData.password,
      formData.displayName,
      formData.phone
    );

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(getErrorMessage(result.error));
    }

    setLoading(false);
  };

  // Переклад помилок Firebase
  const getErrorMessage = (error) => {
    if (error.includes('email-already-in-use')) {
      return 'Цей email вже використовується';
    } else if (error.includes('invalid-email')) {
      return 'Невірний формат email';
    } else if (error.includes('weak-password')) {
      return 'Пароль занадто слабкий';
    }
    return 'Помилка при реєстрації. Спробуйте ще раз';
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Реєстрація</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="displayName">Ім'я</label>
            <input
              type="text"
              id="displayName"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              placeholder="Введіть ваше ім'я"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Введіть ваш email"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Телефон</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+380XXXXXXXXX"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Введіть пароль (мін. 6 символів)"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Підтвердження пароля</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Повторіть пароль"
              disabled={loading}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Реєстрація...' : 'Зареєструватися'}
          </button>
        </form>

        <div className="auth-links">
          <p>Вже є акаунт? <Link to="/login">Увійти</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
