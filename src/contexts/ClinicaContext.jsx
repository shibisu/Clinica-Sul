import { createContext, useState, useEffect } from 'react';
import {
  D_Pacientes,
  D_Medicos,
  D_Agendamentos,
} from '../interfaces/Dados';
import {
  STORAGE_KEYS,
  getStorageData,
  setStorageData,
  removeStorageData,
} from '../services/StorageService';

export const ClinicContext = createContext({});

function formatarNomePorEmail(email) {
  const parteLocal = email.split('@')[0] || 'Operador';
  const partes = parteLocal
    .replace(/[._-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (partes.length === 0) {
    return { nome: 'Operador', iniciais: 'OP' };
  }

  const nomeFormatado = partes
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1).toLowerCase())
    .join(' ');

  const iniciais =
    partes.length >= 2
      ? `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase()
      : partes[0].slice(0, 2).toUpperCase();

  return { nome: nomeFormatado, iniciais };
}

export function ClinicProvider({ children }) {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
    return savedUser ? JSON.parse(savedUser) : null;
  });

 const [pacientes, setPacientes] = useState(() =>
    getStorageData(STORAGE_KEYS.PACIENTES, D_Pacientes)
  );
  const [medicos, setMedicos] = useState(() =>
    getStorageData(STORAGE_KEYS.MEDICOS, D_Medicos)
  );
  const [agendamentos, setAgendamentos] = useState(() =>
    getStorageData(STORAGE_KEYS.AGENDAMENTOS, D_Agendamentos)
  );

  
  useEffect(() => {
    setStorageData(STORAGE_KEYS.PACIENTES, pacientes);
  }, [pacientes]);

  useEffect(() => {
    setStorageData(STORAGE_KEYS.MEDICOS, medicos);
  }, [medicos]);

  useEffect(() => {
    setStorageData(STORAGE_KEYS.AGENDAMENTOS, agendamentos);
  }, [agendamentos]);

  // --- LOGIN / LOGOUT ---
  function login(email, senha) {
    if (!email.trim() || !senha.trim()) {
      throw new Error('Preencha e-mail e senha para entrar.');
    }

    const { nome, iniciais } = formatarNomePorEmail(email.trim());

    const userData = {
      nome,
      iniciais,
      cargo: 'Administrador',
      email: email.trim(),
    };

    setUser(userData);
    setStorageData(STORAGE_KEYS.USER, userData);
  }

  function logout() {
    setUser(null);
    removeStorageData(STORAGE_KEYS.USER);
  }

  // --- CRUD PACIENTES ---
  function addPaciente(novoPaciente) {
    const registro = { ...novoPaciente, id: String(Date.now()) };
    setPacientes((prev) => [registro, ...prev]);
    return registro;
  }

  function updatePaciente(id, dadosAtualizados) {
    setPacientes((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...dadosAtualizados } : item))
    );
  }

  function deletePaciente(id) {
    setPacientes((prev) => prev.filter((item) => item.id !== id));
  }

  // --- CRUD MÉDICOS ---
  function addMedico(novoMedico) {
    const registro = { ...novoMedico, id: String(Date.now()) };
    setMedicos((prev) => [registro, ...prev]);
    return registro;
  }

  function updateMedico(id, dadosAtualizados) {
    setMedicos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...dadosAtualizados } : item))
    );
  }

  function deleteMedico(id) {
    setMedicos((prev) => prev.filter((item) => item.id !== id));
  }

  // --- CRUD AGENDAMENTOS ---
  function addAgendamento(novoAgendamento) {
    const registro = { ...novoAgendamento, id: String(Date.now()) };
    setAgendamentos((prev) => [registro, ...prev]);
    return registro;
  }

  function updateAgendamento(id, dadosAtualizados) {
    setAgendamentos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...dadosAtualizados } : item))
    );
  }

  function deleteAgendamento(id) {
    setAgendamentos((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <ClinicContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        pacientes,
        addPaciente,
        updatePaciente,
        deletePaciente,
        medicos,
        addMedico,
        updateMedico,
        deleteMedico,
        agendamentos,
        addAgendamento,
        updateAgendamento,
        deleteAgendamento,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}