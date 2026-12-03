export const STORAGE_KEYS = {
  USER: '@ClinicSul:user',
  PACIENTES: '@ClinicSul:pacientes',
  MEDICOS: '@ClinicSul:medicos',
  AGENDAMENTOS: '@ClinicSul:agendamentos',
};

export function getStorageData(key, defaultValue) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
    return JSON.parse(saved);
  } catch (error) {
    console.error(`Erro ao ler ${key} do LocalStorage:`, error);
    return defaultValue;
  }
}

export function setStorageData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Erro ao salvar ${key} no LocalStorage:`, error);
  }
}

export function removeStorageData(key) {
  localStorage.removeItem(key);
}