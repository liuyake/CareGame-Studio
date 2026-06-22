import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Workbench from './pages/Workbench'
import Templates from './pages/Templates'
import Preview from './pages/Preview'
import Dashboard from './pages/Dashboard'
import ExportPage from './pages/ExportPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="workbench" element={<Workbench />} />
        <Route path="templates" element={<Templates />} />
        <Route path="preview" element={<Preview />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="export" element={<ExportPage />} />
      </Route>
    </Routes>
  )
}

export default App
