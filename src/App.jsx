
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import HomePage from './pages/HomePage'
import RecipeListPage from './pages/RecipeListPage'
import RecipeNewPage from './pages/RecipeNewPage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import RecipeEditPage from './pages/RecipeEditPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

import useAuth from './hooks/useAuth'
import './App.css'

function App() {
  const { uid, loading, error } = useAuth()

  return (
    <BrowserRouter>
      <Header title="☕ JinSoon Cafe" />

      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/recipes"
            element={
              <RecipeListPage
                uid={uid}
                authLoading={loading}
                authError={error}
              />
            }
          />

          <Route
            path="/recipes/new"
            element={
              <RecipeNewPage
                uid={uid}
                authLoading={loading}
                authError={error}
              />
            }
          />

          <Route
            path="/recipes/:id"
            element={
              <RecipeDetailPage
                uid={uid}
                authLoading={loading}
                authError={error}
              />
            }
          />

          <Route
            path="/recipes/:id/edit"
            element={
              <RecipeEditPage
                uid={uid}
                authLoading={loading}
                authError={error}
              />
            }
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Routes>
      </main>

      <Footer year={2026} name="Jinsoon Cafe" />
    </BrowserRouter>
  )
}

export default App
