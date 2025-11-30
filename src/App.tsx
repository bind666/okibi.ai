import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import AuthPage from './pages/AuthPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#17151E]">
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <main className="w-full">
                <HomePage />
              </main>
            </>
          } />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
