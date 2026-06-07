import { carModels } from '../data/carModels'
import carPhoto from '../assets/car-silhouette.svg'

export default function Models() {
  return (
    <div className="page-content">
      <div className="section-heading">
        <p>Модели</p>
        <h2>Полный каталог внедорожников</h2>
      </div>
      <div className="inventory-grid">
        {carModels.map((car) => (
          <article key={car.name} className="car-card">
            <div className="car-image">
              <img src={carPhoto} alt={car.name} />
            </div>
            <div className="car-copy">
              <h3>{car.name}</h3>
              <p className="car-type">{car.type}</p>
              <p className="car-details">{car.details}</p>
              <p>{car.description}</p>
              <div className="car-footer">
                <span className="car-price">{car.price}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
