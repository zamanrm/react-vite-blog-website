import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import PostDetails from './pages/PostDetails.jsx'

function NotFound() {
  return (
    <main className="mx-auto flex min-h-[55vh] w-full max-w-7xl flex-col items-center justify-center px-6 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">404 — Page not found</p>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
        This page wandered off.
      </h1>
      <a className="button-primary mt-8" href="/">
        Back to the stories
      </a>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
