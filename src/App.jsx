import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Models from './pages/Models'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="site-header">
          <div className="brand">
            <span className="brand-mark">A</span>
            <div>
              <p>АвтоДиллер</p>
              <small>Премиум автосалон</small>
            </div>
          </div>
          <nav className="main-nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Главная
            </NavLink>
            <NavLink to="/models" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Модели
            </NavLink>
            <NavLink to="/gallery" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Галерея
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Контакты
            </NavLink>
          </nav>
        </header>

        <main className="page-wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/models" element={<Models />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <p>© 2026 АвтоДиллер. Все права защищены.</p>
          <p>Телефон: +7 (800) 555-35-35</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
