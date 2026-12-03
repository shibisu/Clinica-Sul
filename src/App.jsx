import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { ClinicProvider } from './contexts/ClinicaContext';
import { PrivateRoute } from './routes/PrivanteRoute';
import { Login } from './pages/Login';
import { Inicio } from './pages/Inicio';
import { Pacientes } from './pages/Pacientes';
import { Medicos } from './pages/Medicos';
import { Agendamentos } from './pages/Agendamentos';

export function App() {
  return (
    <ClinicProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Inicio /></PrivateRoute>} />
        <Route path="/pacientes" element={<PrivateRoute><Pacientes /></PrivateRoute>} />
        <Route path="/medicos" element={<PrivateRoute><Medicos /></PrivateRoute>} />
        <Route path="/agendamentos" element={<PrivateRoute><Agendamentos /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </ClinicProvider>
  );
}

export default App;