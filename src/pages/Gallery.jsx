import carHero from '../assets/car-silhouette.svg'

const galleryItems = [
  { title: 'Tank 500 Desktop', subtitle: 'Презентация премиум-класса', color: '#1d3345' },
  { title: 'Tank 300 Desktop', subtitle: 'Спортивный и практичный', color: '#162839' },
  { title: 'Tank 500 Mobile', subtitle: 'Мобильный интерфейс и контроль', color: '#1b2a3c' },
  { title: 'Tank 300 Mobile', subtitle: 'Адаптивный дизайн для смартфонов', color: '#132433' },
]

export default function Gallery() {
  return (
    <div className="page-content">
      <div className="section-heading">
        <p>Галерея</p>
        <h2>Дизайн и полноценные макеты</h2>
      </div>
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <article key={item.title} className="gallery-card" style={{ background: item.color }}>
            <div className="gallery-card-image">
              <img src={carHero} alt={item.title} />
            </div>
            <div className="gallery-card-copy">
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
