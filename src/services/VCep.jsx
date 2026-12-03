import axios from 'axios';

const viaCepApi = axios.create({
  baseURL: 'https://viacep.com.br/ws',
  timeout: 8000,
});

export async function buscarEnderecoPorCep(cep) {
  const cepLimpo = cep.replace(/\D/g, '');

  if (cepLimpo.length !== 8) {
    throw new Error('CEP inválido. Digite os 8 números do CEP.');
  }

  const response = await viaCepApi.get(`/${cepLimpo}/json/`);

  if (response.data.erro) {
    throw new Error('CEP não encontrado na base do ViaCEP.');
  }

  return {
    cep: response.data.cep,
    logradouro: response.data.logradouro || '',
    bairro: response.data.bairro || '',
    cidade: response.data.localidade || '',
    uf: response.data.uf || '',
  };
}