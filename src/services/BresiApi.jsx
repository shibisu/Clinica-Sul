import axios from 'axios';

const brasilApi = axios.create({
  baseURL: 'https://brasilapi.com.br/api',
  timeout: 8000,
});

const feriadosPorAnoCache = {};

export async function verificarFeriadoPorData(dataIso) {
  if (!dataIso) return null;

  const [ano] = dataIso.split('-');
  if (!ano || ano.length !== 4) {
    throw new Error('Data inválida para consulta de feriados.');
  }

  if (!feriadosPorAnoCache[ano]) {
    const response = await brasilApi.get(`/feriados/v1/${ano}`);
    feriadosPorAnoCache[ano] = response.data;
  }

  const feriadoEncontrado = feriadosPorAnoCache[ano].find(
    (feriado) => feriado.date === dataIso
  );

  return feriadoEncontrado || null;
}