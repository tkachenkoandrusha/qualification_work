import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero секція */}
      <section className="about-hero">
        <div className="hero-content">
          <h1 className="hero-title">Про Apple Center</h1>
          <p className="hero-subtitle">
            Ваш надійний партнер у світі техніки Apple з 2015 року
          </p>
        </div>
      </section>

      {/* Основна інформація */}
      <section className="about-main">
        <div className="container">
          <div className="about-intro">
            <h2>Хто ми такі?</h2>
            <p>
              Apple Center — це провідний сервісний центр із ремонту та обслуговування
              техніки Apple у Кременчуці. Ми спеціалізуємося на професійному ремонті
              iPhone, iPad, MacBook, Apple Watch та іншої техніки Apple.
            </p>
            <p>
              Наша команда складається з досвідчених техніків, які пройшли спеціалізоване
              навчання та мають багаторічний досвід роботи з продукцією Apple. Ми використовуємо
              тільки оригінальні запчастини та сучасне обладнання для діагностики та ремонту.
            </p>
          </div>
        </div>
      </section>

      {/* Статистика */}
      <section className="about-stats">
        <div className="container">
          <h2 className="stats-title">Наші досягнення</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">15000+</div>
              <div className="stat-label">Відремонтованих пристроїв</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">9+</div>
              <div className="stat-label">Років досвіду</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Задоволених клієнтів</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Підтримка клієнтів</div>
            </div>
          </div>
        </div>
      </section>

      {/* Переваги */}
      <section className="about-advantages">
        <div className="container">
          <h2 className="advantages-title">Чому обирають нас?</h2>
          <div className="advantages-grid">
            <div className="advantage-card">
              <div className="advantage-icon">⚡</div>
              <h3>Швидкий ремонт</h3>
              <p>
                80% ремонтів виконуємо протягом 1-2 годин.
                Експрес-діагностика займає лише 15 хвилин.
              </p>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">✓</div>
              <h3>Гарантія якості</h3>
              <p>
                Надаємо офіційну гарантію на всі види робіт та запчастини
                від 3 до 12 місяців.
              </p>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">💎</div>
              <h3>Оригінальні запчастини</h3>
              <p>
                Використовуємо тільки оригінальні та сертифіковані
                комплектуючі високої якості.
              </p>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">👨‍🔧</div>
              <h3>Досвідчені майстри</h3>
              <p>
                Наші техніки мають понад 9 років досвіду роботи
                з технікою Apple та регулярно проходять навчання.
              </p>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">💰</div>
              <h3>Справедливі ціни</h3>
              <p>
                Прозора система ціноутворення без прихованих платежів.
                Знижки для постійних клієнтів.
              </p>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">🔒</div>
              <h3>Конфіденційність</h3>
              <p>
                Гарантуємо повну безпеку ваших даних. Всі пристрої
                зберігаються в охоронюваному приміщенні.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Наші послуги */}
      <section className="about-services">
        <div className="container">
          <h2 className="services-title">Що ми пропонуємо?</h2>
          <div className="services-list">
            <div className="service-item">
              <div className="service-icon">📱</div>
              <div className="service-content">
                <h3>Ремонт iPhone</h3>
                <p>Заміна екранів, батарей, камер, ремонт плат та інше</p>
              </div>
            </div>
            <div className="service-item">
              <div className="service-icon">💻</div>
              <div className="service-content">
                <h3>Ремонт MacBook</h3>
                <p>Діагностика, чистка, заміна комплектуючих, відновлення даних</p>
              </div>
            </div>
            <div className="service-item">
              <div className="service-icon">⌚</div>
              <div className="service-content">
                <h3>Ремонт Apple Watch</h3>
                <p>Заміна екранів, батарей, ремонт корпусів</p>
              </div>
            </div>
            <div className="service-item">
              <div className="service-icon">🔄</div>
              <div className="service-content">
                <h3>Trade-in програма</h3>
                <p>Обміняйте свій старий пристрій на новий із доплатою</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Локація */}
      <section className="about-location">
        <div className="container">
          <h2 className="location-title">Де нас знайти?</h2>
          <div className="location-content">
            <div className="location-info">
              <div className="location-item">
                <strong>📍 Адреса:</strong>
                <p>вул. Набережна 13, ТЦ "Борса", 2-й поверх</p>
              </div>
              <div className="location-item">
                <strong>📞 Телефон:</strong>
                <p>066 00 79 555</p>
              </div>
              <div className="location-item">
                <strong>🕒 Режим роботи:</strong>
                <p>Понеділок - П'ятниця: 9:00 - 19:00</p>
                <p>Субота: 10:00 - 18:00</p>
                <p>Неділя: вихідний</p>
              </div>
              <div className="location-item">
                <strong>💬 Соціальні мережі:</strong>
                <div className="social-links">
                  <a href="https://www.instagram.com/applecenterkr/" target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                  <span> | </span>
                  <a href="https://www.tiktok.com/@applecenterkr" target="_blank" rel="noopener noreferrer">
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <div className="container">
          <h2>Готові довірити нам свою техніку?</h2>
          <p>Зв'яжіться з нами прямо зараз і отримайте безкоштовну консультацію</p>
          <a href="tel:0660079555" className="cta-button">
            Зателефонувати зараз
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
