import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../firebase/auth';
import '../styles/Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    if (!formData.email || !formData.password) {
      setError('Будь ласка, заповніть всі поля');
      setLoading(false);
      return;
    }

    const result = await loginUser(formData.email, formData.password);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(getErrorMessage(result.error));
    }

    setLoading(false);
  };

  // Переклад помилок Firebase
  const getErrorMessage = (error) => {
    if (error.includes('user-not-found')) {
      return 'Користувача з таким email не знайдено';
    } else if (error.includes('wrong-password')) {
      return 'Невірний пароль';
    } else if (error.includes('invalid-email')) {
      return 'Невірний формат email';
    } else if (error.includes('invalid-credential')) {
      return 'Невірні дані для входу';
    }
    return 'Помилка при вході. Спробуйте ще раз';
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Вхід</h2>
        <form onSubmit={handleSubmit}>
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
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Введіть пароль"
              disabled={loading}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Вхід...' : 'Увійти'}
          </button>
        </form>

        <div className="auth-links">
          <p>Ще немає акаунту? <Link to="/register">Зареєструватися</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
