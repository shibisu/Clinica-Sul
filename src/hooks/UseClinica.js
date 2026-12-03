import { useContext } from 'react';
import { ClinicContext } from '../contexts/ClinicaContext';

export function useClinica() {
  const context = useContext(ClinicContext);
  if (!context) {
    throw new Error('useClinica deve ser usado dentro de um ClinicProvider');
  }
  return context;
}