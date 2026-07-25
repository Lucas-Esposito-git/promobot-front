import { api } from "../api/api";
import type {
  Divulgacao,
  DivulgacaoRequest,
  PageResponse,
} from "../types/api";

export async function criarDivulgacao(
  payload: DivulgacaoRequest,
): Promise<Divulgacao> {
  const response = await api.post<Divulgacao>("/divulgacoes", payload);
  return response.data;
}

export async function listarDivulgacoes(
  page = 0,
  size = 20,
): Promise<PageResponse<Divulgacao>> {
  const response = await api.get<PageResponse<Divulgacao>>("/divulgacoes", {
    params: {
      page,
      size,
      sort: "criadoEm,desc",
    },
  });

  return response.data;
}
