import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { TopBar } from './components/TopBar'
import { Sidebar } from './components/Sidebar'
import { Overview } from './pages/Overview'
import { SectionPage } from './pages/SectionPage'
import { Chat } from './pages/Chat'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <TopBar />
        <div className="app-body">
          <Sidebar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/runtime" element={<SectionPage />} />
              <Route path="/sandbox" element={<SectionPage />} />
              <Route path="/prompt" element={<SectionPage />} />
              <Route path="/skills" element={<SectionPage />} />
              <Route path="/knowledge" element={<SectionPage />} />
              <Route path="/schedule" element={<SectionPage />} />
              <Route path="/events" element={<SectionPage />} />
              <Route path="/proactive" element={<SectionPage />} />
              <Route path="/workflow" element={<SectionPage />} />
              <Route path="/identity" element={<SectionPage />} />
              <Route path="/permission" element={<SectionPage />} />
              <Route path="/channel" element={<SectionPage />} />
              <Route path="/credits" element={<SectionPage />} />
              <Route path="/insights" element={<SectionPage />} />
              <Route path="/templates" element={<SectionPage />} />
              <Route path="/experimental" element={<SectionPage />} />
              <Route path="/open-service" element={<SectionPage />} />
              <Route path="/org" element={<SectionPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
