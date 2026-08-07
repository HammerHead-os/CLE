import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HomeDiagnostic } from './pages/HomeDiagnostic'
import { Browse } from './pages/Browse'
import { ClipLesson } from './pages/ClipLesson'
import { WrittenLessonPage } from './pages/NovelLesson'
import { Results } from './pages/Results'

export default function App() {
  return (
    <BrowserRouter basename="/CLE">
      <Routes>
        <Route path="/" element={<HomeDiagnostic />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/clip/:id" element={<ClipLesson />} />
        <Route path="/read/:id" element={<WrittenLessonPage />} />
        <Route path="/novel/:id" element={<WrittenLessonPage />} />
        <Route path="/results" element={<Results />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
