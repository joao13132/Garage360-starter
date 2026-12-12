
const BASE_URL = 'https://brasilapi.com.br/api/fipe';

async function request(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    let message = `Erro na consulta FIPE (${response.status}).`;

    try {
      const errorData = await response.json();
      message = errorData.message || message;
    } catch {
      // Mantém a mensagem padrão.
    }

    throw new Error(message);
  }

  return response.json();
}

// Padroniza os dados recebidos da API
function normalizeOptions(data) {
  const list = Array.isArray(data)
    ? data
    : data?.modelos || data?.anos || [];

  return list.map(item => ({
    nome: item.nome ?? item.modelo ?? item.name ?? '',
    valor: String(item.valor ?? item.codigo ?? item.code ?? ''),
  })).filter(item => item.nome && item.valor);
}

export const fipeApi = {
  async getBrands() {
    const data = await request('/marcas/v1/carros');
    return normalizeOptions(data);
  },

  async getModels(brandCode) {
    const data = await request(
      `/veiculos/v1/carros/${brandCode}`
    );

    return normalizeOptions(data);
  },

  async getYears(brandCode, modelCode) {
    const data = await request(
      `/anos/v1/carros/${brandCode}/${modelCode}`
    );

    return normalizeOptions(data);
  },

  async getDetails(brandCode, modelCode, yearCode) {
    const data = await request(
      `/detalhes/v1/carros/${brandCode}/${modelCode}/${encodeURIComponent(yearCode)}`
    );

    return {
      marca: data.marca ?? data.brand,
      modelo: data.modelo ?? data.model,
      anoModelo: data.anoModelo ?? data.modelYear,
      combustivel: data.combustivel ?? data.fuel,
      codigoFipe: data.codigoFipe ?? data.codeFipe,
      valor: data.valor ?? data.price,
      mesReferencia: data.mesReferencia ?? data.referenceMonth,
    };
  },
};
