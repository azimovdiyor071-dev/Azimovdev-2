import { Link } from 'react-router-dom'
import { carModels } from '../data/carModels'
import carHero from '../assets/car-silhouette.svg'

export default function Home() {
  return (
    <div className="page-content">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Автосалон нового уровня</span>
          <h1>Лучшие внедорожники для уверенной жизни на дороге</h1>
          <p>
            Ознакомьтесь с трендовыми моделями Tank, получите выгодные условия покупки и поддержу менеджера на каждом шаге.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/models">Посмотреть модели</Link>
            <Link className="btn btn-secondary" to="/contact">Связаться</Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>24/7</strong>
              <span>Поддержка</span>
            </div>
            <div>
              <strong>300+</strong>
              <span>Проверенных авто</span>
            </div>
            <div>
              <strong>120</strong>
              <span>Тест-драйвов</span>
            </div>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-image">
            <img src={carHero} alt="Tank 500" />
          </div>
          <div className="hero-card">
            <p className="promo-label">Топ‑модель</p>
            <h2>Tank 500</h2>
            <p className="model-type">Премиум внедорожник</p>
            <div className="hero-card-features">
              <span>6 мест</span>
              <span>4x4</span>
              <span>380 л.с.</span>
            </div>
            <div className="hero-card-price">₽ 6 780 000</div>
          </div>
        </div>
      </section>

      <section className="inventory-section">
        <div className="section-heading">
          <p>Модели</p>
          <h2>Самые популярные предложения</h2>
        </div>
        <div className="inventory-grid">
          {carModels.map((car) => (
            <article key={car.name} className="car-card">
              <div className="car-image" />
              <div className="car-copy">
                <h3>{car.name}</h3>
                <p className="car-type">{car.type}</p>
                <p className="car-details">{car.details}</p>
                <p>{car.description}</p>
                <div className="car-footer">
                  <span className="car-price">{car.price}</span>
                  <Link className="btn btn-small" to="/models">Подробнее</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
