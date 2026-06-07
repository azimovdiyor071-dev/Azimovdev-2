export default function Contact() {
  return (
    <div className="page-content">
      <div className="section-heading">
        <p>Контакты</p>
        <h2>Свяжитесь с нашим автосалоном</h2>
      </div>
      <div className="contact-grid">
        <div className="feature-card">
          <span>🏢</span>
          <div>
            <h3>Адрес</h3>
            <p>Москва, ул. Автодиллеров 12</p>
          </div>
        </div>
        <div className="feature-card">
          <span>📞</span>
          <div>
            <h3>Телефон</h3>
            <p>+7 (800) 555-35-35</p>
          </div>
        </div>
        <div className="feature-card">
          <span>✉️</span>
          <div>
            <h3>Email</h3>
            <p>info@avtodiller.ru</p>
          </div>
        </div>
      </div>
      <div className="contact-form-card">
        <p className="section-label">Запрос на подбор</p>
        <h3>Оставьте данные, мы подготовим лучшие варианты</h3>
        <form className="contact-form">
          <label className="form-field">
            Ваше имя
            <input type="text" placeholder="Иван Иванов" />
          </label>
          <label className="form-field">
            Телефон
            <input type="tel" placeholder="+7 900 123-45-67" />
          </label>
          <label className="form-field">
            Сообщение
            <textarea rows="4" placeholder="Я хочу узнать про Tank 500..."></textarea>
          </label>
          <button type="submit" className="btn btn-primary">Отправить заявку</button>
        </form>
      </div>
    </div>
  )
}
