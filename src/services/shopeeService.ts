import { api } from "../api/api";
import type {
  GerarLinkRequest,
  ImportacaoResponse,
  ImportarProdutosRequest,
  LinkResponse,
  ShopeeProductPage,
} from "../types/api";

export async function buscarOfertasShopee(
  payload: ImportarProdutosRequest,
): Promise<ShopeeProductPage> {
  const response = await api.post<ShopeeProductPage>(
    "/shopee/buscar",
    payload,
  );

  return response.data;
}

export async function importarProdutos(
  payload: ImportarProdutosRequest,
): Promise<ImportacaoResponse> {
  const response = await api.post<ImportacaoResponse>(
    "/shopee/importar",
    payload,
  );

  return response.data;
}

export async function gerarLink(
  payload: GerarLinkRequest,
): Promise<LinkResponse> {
  const response = await api.post<LinkResponse>("/shopee/links", payload);
  return response.data;
}
