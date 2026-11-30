import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Presentation from './pages/Presentation';
import Configurateur from './pages/Configurateur';
import Contact from './pages/Contact';
import Connexion from './pages/Connexion';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="presentation" element={<Presentation />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
      {/* Le configurateur occupe tout l'écran : il a son propre en-tête, sans footer. */}
      <Route path="configurateur" element={<Configurateur />} />
      {/* Retour de Keycloak après connexion / inscription, puis redirection vers l'app. */}
      <Route path="connexion" element={<Connexion />} />
    </Routes>
  );
}
