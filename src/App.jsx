import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './Landing'
import DashboardPage from './components/dashboard/DashboardPage'
import StubPage from './components/dashboard/StubPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route
          path="/dashboard/chat"
          element={
            <StubPage
              title="Chat"
              icon="solar:chat-round-line-linear"
              blurb="Run your whole shop by talking to Kredex — in English, Pidgin, Yoruba, or Hausa. This is where the conversation lives."
            />
          }
        />
        <Route
          path="/dashboard/invoices"
          element={
            <StubPage
              title="Invoices"
              icon="solar:bill-list-linear"
              blurb="Generate branded PDF invoices from a sentence, track paid and unpaid, and mark them paid by chatting."
            />
          }
        />
        <Route
          path="/dashboard/settings"
          element={
            <StubPage
              title="Settings"
              icon="solar:settings-linear"
              blurb="Manage your shop profile, staff, languages, and notification preferences."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
