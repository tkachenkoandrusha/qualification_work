import React, { useState } from "react";
import "../styles/TradeIn.css";

const tradeInPrices = {
  "iPhone 6": { "16 GB": 700, "32 GB": 900, "64 GB": 1100, "128 GB": 1300 },
  "iPhone 6 Plus": { "16 GB": 900, "32 GB": 1100, "64 GB": 1300, "128 GB": 1500 },

  "iPhone 6s": { "16 GB": 900, "32 GB": 1100, "64 GB": 1300, "128 GB": 1500 },
  "iPhone 6s Plus": { "16 GB": 1200, "32 GB": 1400, "64 GB": 1600, "128 GB": 1900 },

  "iPhone 7": { "32 GB": 1500, "128 GB": 1800, "256 GB": 2100 },
  "iPhone 7 Plus": { "32 GB": 2000, "128 GB": 2400, "256 GB": 2700 },

  "iPhone 8": { "64 GB": 2200, "128 GB": 2500, "256 GB": 2800 },
  "iPhone 8 Plus": { "64 GB": 2600, "128 GB": 3000, "256 GB": 3300 },

  "iPhone X": { "64 GB": 3500, "256 GB": 4200 },

  "iPhone XR": { "64 GB": 4200, "128 GB": 4700, "256 GB": 5200 },
  "iPhone XS": { "64 GB": 4500, "256 GB": 5200, "512 GB": 5800 },
  "iPhone XS Max": { "64 GB": 5500, "256 GB": 6200, "512 GB": 7000 },

  "iPhone 11": { "64 GB": 6500, "128 GB": 7200, "256 GB": 8000 },
  "iPhone 11 Pro": { "64 GB": 8000, "256 GB": 9000, "512 GB": 10500 },
  "iPhone 11 Pro Max": { "64 GB": 9000, "256 GB": 10000, "512 GB": 11500 },

  "iPhone 12": { "64 GB": 9000, "128 GB": 10000, "256 GB": 11500 },
  "iPhone 12 mini": { "64 GB": 7000, "128 GB": 8000, "256 GB": 9500 },
  "iPhone 12 Pro": { "128 GB": 12000, "256 GB": 13500, "512 GB": 15000 },
  "iPhone 12 Pro Max": { "128 GB": 13000, "256 GB": 15000, "512 GB": 17000 },

  "iPhone 13": { "128 GB": 17130, "256 GB": 18500, "512 GB": 20500 },
  "iPhone 13 mini": { "128 GB": 13000, "256 GB": 15000, "512 GB": 17500 },
  "iPhone 13 Pro": { "128 GB": 20000, "256 GB": 22000, "512 GB": 24000, "1 TB": 26000 },
  "iPhone 13 Pro Max": { "128 GB": 22000, "256 GB": 24500, "512 GB": 27000, "1 TB": 30000 },

  "iPhone 14": { "128 GB": 18000, "256 GB": 20000, "512 GB": 23000 },
  "iPhone 14 Plus": { "128 GB": 19000, "256 GB": 22000, "512 GB": 24500 },
  "iPhone 14 Pro": { "128 GB": 22000, "256 GB": 25000, "512 GB": 28000, "1 TB": 31000 },
  "iPhone 14 Pro Max": { "128 GB": 24000, "256 GB": 27000, "512 GB": 30000, "1 TB": 33000 },

  "iPhone 15": { "128 GB": 20000, "256 GB": 23000, "512 GB": 26000 },
  "iPhone 15 Plus": { "128 GB": 22000, "256 GB": 25000, "512 GB": 28000 },
  "iPhone 15 Pro": { "128 GB": 30000, "256 GB": 33000, "512 GB": 36000, "1 TB": 40000 },
  "iPhone 15 Pro Max": { "256 GB": 40000, "512 GB": 44000, "1 TB": 48000 },

  "iPhone 16": { "128 GB": 23000, "256 GB": 26000, "512 GB": 30000 },
  "iPhone 16 Pro": { "128 GB": 33000, "256 GB": 36000, "512 GB": 40000, "1 TB": 45000 },

  "iPhone 17": { "128 GB": 26000, "256 GB": 29000, "512 GB": 33000 },
  "iPhone 17 Pro": { "128 GB": 38000, "256 GB": 42000, "512 GB": 46000, "1 TB": 52000 }
};

const TradeIn = () => {
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedMemory, setSelectedMemory] = useState("");
  const [price, setPrice] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const modelPrices = tradeInPrices[selectedModel];
    const finalPrice = modelPrices?.[selectedMemory] || null;
    setPrice(finalPrice);
  };

  return (
    <section id="tradein">
      <h1>Як проходить обмін в Apple Centre?</h1>

      <ul>
        <li>За допомогою конструктора вкажіть модель, колір і обсяг пам'яті вашого старого пристрою.</li>
        <li>Також виберіть модель на яку хочете обміняти та не забудьте вказати додаткові параметри для максимально точного розрахунку оцінки й доплати.</li>
        <li>У кілька кліків оформте заявку на обмін і чекайте дзвінка від менеджера.</li>
        <li>Приходьте в зручний для вас магазин Apple Centre для проведення оцінки. Дізнайтеся точну різницю між вартістю старого пристрою і бажаної моделі.</li>
        <li>Проведіть обмін Trade IN — весь процес займе мінімум часу. Швидко і зручно.</li>
      </ul>

      <p>
        Немає ніяких обмежень по асортименту або кількості пристроїв від компанії Apple, які підлягають обміну одночасно…
      </p>
      <p>
        Якщо у пристрої, наприклад, розбитий екран — ми просто враховуємо це при загальній оцінці…
      </p>

      <form onSubmit={handleSubmit} className="tradein-form">
        <h2>Заповніть форму для оцінки пристрою</h2>

        <div className="form-group">
          <label>Модель iPhone</label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            required
          >
            <option value="">Оберіть модель</option>
            {Object.keys(tradeInPrices).map((model) => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Обсяг пам'яті</label>
          <select
            value={selectedMemory}
            onChange={(e) => setSelectedMemory(e.target.value)}
            required
          >
            <option value="">Оберіть пам'ять</option>
            {selectedModel &&
              Object.keys(tradeInPrices[selectedModel]).map((mem) => (
                <option key={mem} value={mem}>{mem}</option>
              ))}
          </select>
        </div>

        <button type="submit" className="submit-btn">Розрахувати</button>
      </form>

      {price !== null && (
        <div className="price-card">
          <h3>💰 Орієнтовна вартість вашого iPhone</h3>
          <p className="price-value">{price.toLocaleString()} грн</p>
          <p className="price-note">Ціна може трохи відрізнятися під час огляду</p>
        </div>
      )}
    </section>
  );
};

export default TradeIn;
