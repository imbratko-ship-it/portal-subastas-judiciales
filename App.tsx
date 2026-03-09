import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { SubastasList } from './pages/SubastasList';
import { SubastaDetail } from './pages/SubastaDetail';
import { Calendario } from './pages/Calendario';
import { Cobertura } from './pages/Cobertura';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subastas" element={<SubastasList />} />
          <Route path="/subasta/:id" element={<SubastaDetail />} />
          <Route path="/calendario" element={<Calendario />} />
          <Route path="/cobertura" element={<Cobertura />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
