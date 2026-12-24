import { HashRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import BoardPage from './pages/BoardPage.jsx'
import ComingSoonPage from './pages/ComingSoonPage.jsx'
import HomePage from './pages/HomePage.jsx'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <div className="app">
        <header className="topbar">
          <Link to="/" className="brand">
            Manuscript Deal Board
          </Link>
          <nav className="nav">
            <NavLink to="/board">Stage board</NavLink>
            <NavLink to="/forecast">Forecast</NavLink>
            <NavLink to="/stalled">Stalled</NavLink>
            <NavLink to="/rules">Rules</NavLink>
          </nav>
        </header>

        <main className="page">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/board" element={<BoardPage />} />
            <Route
              path="/forecast"
              element={
                <ComingSoonPage
                  title="Forecast"
                  text="The advances likely to close will be shown here."
                />
              }
            />
            <Route
              path="/stalled"
              element={
                <ComingSoonPage
                  title="Stalled"
                  text="Editors who have gone quiet will be listed here."
                />
              }
            />
            <Route
              path="/rules"
              element={
                <ComingSoonPage
                  title="Rules"
                  text="What a deal needs before it can enter each stage will be set out here."
                />
              }
            />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}
