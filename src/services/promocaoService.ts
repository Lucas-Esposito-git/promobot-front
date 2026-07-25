import { api } from "../api/api";
import type { PageResponse, Promocao, PromocaoFiltro } from "../types/api";

export async function listarPromocoes(
  filtro: PromocaoFiltro = {},
): Promise<PageResponse<Promocao>> {
  const response = await api.get<PageResponse<Promocao>>("/promocoes", {
    params: filtro,
  });

  return response.data;
}

export async function buscarPromocao(id: number): Promise<Promocao> {
  const response = await api.get<Promocao>(`/promocoes/${id}`);
  return response.data;
}
