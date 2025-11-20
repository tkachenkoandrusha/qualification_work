import React, { useState } from "react";
import "../styles/Repair.css";
import repair1 from '../assets/repair1.jpg';
import repair2 from '../assets/repair2.jpg';
import repair3 from '../assets/repair3.jpg';
import repair4 from '../assets/repair4.jpg';
import repair5 from '../assets/repair5.jpg';
import repair6 from '../assets/repair6.jpg';

const repairItems = [
  {
    title: "📱 Заміна дисплея",
    text: "Відновлюємо екрани для будь-якої моделі iPhone. True Tone, Face ID та автояскравість зберігаються. Час роботи: 20–40 хв."
  },
  {
    title: "🔋 Заміна акумулятора",
    text: "Встановлюємо нові батареї класу ААА+, проводимо калібрування та діагностику. Телефон працює довше і не вимикається."
  },
  {
    title: "💧 Відновлення після води",
    text: "Усунення корозії, заміна контролерів, ультразвук. Відновлюємо пристрої навіть із серйозними пошкодженнями."
  },
  {
    title: "🔌 Роз'єми, мікрофони, динаміки",
    text: "Ремонт портів зарядки, кнопок, мікрофонів, слухових динаміків та вібродвигуна."
  },
  {
    title: "🎛 Мікропайка",
    text: "Ремонт материнської плати: аудіокодек, Wi-Fi, модем, живлення, Touch IC, NAND."
  },
  {
    title: "💽 Відновлення даних",
    text: "Витягуємо фото, відео, документи навіть з пошкоджених або неробочих пристроїв."
  }
];

const Repair = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % repairItems.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + repairItems.length) % repairItems.length);
  };

  return (
    <>
      {/* HERO */}
      <section id="repair-hero">
        <div className="hero-content">
          <h1>Професійний ремонт техніки Apple</h1>
          <p>
            Відновлюємо iPhone, iPad, MacBook та іншу техніку Apple швидко,
            якісно та з гарантією до 12 місяців.
          </p>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us">
        <h2>Чому обирають Apple Centre?</h2>

        <div className="why-grid">
          <div className="why-card"><h3>🍏 Сертифіковані майстри</h3><p>Понад 10 років досвіду у ремонті техніки Apple.</p></div>
          <div className="why-card"><h3>⚡ Швидкий ремонт</h3><p>Популярні роботи виконуємо за 15–40 хвилин.</p></div>
          <div className="why-card"><h3>🔧 Оригінальні та AAA+ запчастини</h3><p>Доступні будь-які комплектуючі під ваш бюджет.</p></div>
          <div className="why-card"><h3>💳 Гарантія до 12 місяців</h3><p>Офіційна гарантія на всі види ремонту.</p></div>
        </div>
      </section>

      {/* CAROUSEL — REPAIR TYPES */}
      <section id="repair-types">
        <h2>Які ремонти ми виконуємо?</h2>

        <div className="carousel-wrapper">
          <button className="carousel-btn prev" onClick={prevSlide}>‹</button>

          <div className="carousel-content">
            <h3>{repairItems[index].title}</h3>
            <p>{repairItems[index].text}</p>
          </div>

          <button className="carousel-btn next" onClick={nextSlide}>›</button>
        </div>

        <div className="dots">
          {repairItems.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </section>

      {/* COMMON ISSUES */}
      <section id="common-issues">
        <h2>Найпоширеніші проблеми</h2>

        <div className="issues-grid">
          <div className="issue-card">📱 Тріщини на екрані</div>
          <div className="issue-card">🔋 Швидко сідає батарея</div>
          <div className="issue-card">⚠️ Не працює сенсор</div>
          <div className="issue-card">👁 Face ID не працює</div>
          <div className="issue-card">🔌 Не заряджається</div>
          <div className="issue-card">💧 Після потрапляння води</div>
        </div>
      </section>

      {/* HOW REPAIR WORKS */}
      <section id="repair-steps">
        <h2>Як відбувається ремонт?</h2>

        <div className="steps-grid">
          <div className="step"><span>1</span><p>Діагностика та пошук несправності.</p></div>
          <div className="step"><span>2</span><p>Озвучення вартості та термінів.</p></div>
          <div className="step"><span>3</span><p>Ремонт + тестування.</p></div>
          <div className="step"><span>4</span><p>Видача з гарантією.</p></div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="repair-gallery">
        <h2>Реальні фото наших ремонтів</h2>

        <div className="gallery-grid">
          <img src={repair1} alt="repair" />
          <img src={repair2} alt="repair" />
          <img src={repair3} alt="repair" />
          <img src={repair4} alt="repair" />
          <img src={repair5} alt="repair" />
          <img src={repair6} alt="repair" />
        </div>
      </section>
    </>
  );
};

export default Repair;
