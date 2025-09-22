import { Suspense, lazy } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  useLocation,
} from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Stepper from '../components/Stepper/Stepper';
import { QuoteProvider } from '../context/QuoteContext';
import '../styles/index.scss';

const Home = lazy(() => import('../pages/Home'));
const Plans = lazy(() => import('../pages/Plans'));
const Summary = lazy(() => import('../pages/Summary'));


function AppShell() {
  const location = useLocation();

  // decide qué paso mostrar según la ruta
  let step: 1 | 2 | null = null;
  if (location.pathname.startsWith('/planes')) step = 1;
  if (location.pathname.startsWith('/resumen')) step = 2;

  return (
    <div className="layout">
      <Header />
      {/* barra bajo el header */}
      {step && <Stepper step={step} />} 
      <main className="main">
        <Suspense fallback={<div style={{ padding: 24 }}>Cargando…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/planes" element={<Plans />} />
            <Route path="/resumen" element={<Summary />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <QuoteProvider>
        <AppShell />
      </QuoteProvider>
    </BrowserRouter>
  );
}
