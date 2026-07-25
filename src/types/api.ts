export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface Promocao {
  id: number;
  shopeeItemId: string;
  shopeeShopId?: string | null;
  nomeProduto: string;
  categoriaId?: string | null;
  nomeLoja?: string | null;
  lojaOficial?: boolean | null;
  imagemUrl?: string | null;
  precoOriginal?: number | null;
  precoPromocional: number;
  percentualDesconto?: number | null;
  taxaComissao?: number | null;
  quantidadeVendida?: number | null;
  avaliacaoProduto?: number | null;
  freteGratis?: boolean | null;
  linkOriginal: string;
  linkOferta?: string | null;
  ativa?: boolean | null;
  importadaEm: string;
}

export interface PromocaoFiltro {
  nome?: string;
  loja?: string;
  categoria?: string;
  precoMin?: number;
  precoMax?: number;
  comissaoMin?: number;
  freteGratis?: boolean;
  ativa?: boolean;
  page?: number;
  size?: number;
  sort?: string;
}

export interface ImportarProdutosRequest {
  palavraChave?: string;
  limite?: number;
  tipoLista?: number;
  tipoOrdenacao?: number;
}

export interface ImportacaoResponse {
  recebidos: number;
  inseridos: number;
  atualizados: number;
  avisos: string[];
}

export interface GerarLinkRequest {
  url: string;
  subIds?: string[];
}

export interface LinkResponse {
  urlOriginal: string;
  linkAfiliado: string;
}

export interface DivulgacaoRequest {
  promocaoId: number;
  mensagemPersonalizada?: string;
  subIds?: string[];
}

export interface Divulgacao {
  id: number;
  promocaoId: number;
  nomeProduto: string;
  linkAfiliado: string;
  mensagem: string;
  canal: string;
  status: string;
  urlWhatsapp: string;
  criadoEm: string;
}


export interface ShopeeProduct {
  itemId: string;
  shopId?: string | null;
  productName: string;
  imageUrl?: string | null;
  price?: number | null;
  priceMin?: number | null;
  priceMax?: number | null;
  commissionRate?: number | null;
  sales?: number | null;
  productLink?: string | null;
  offerLink?: string | null;
  categoryIds?: string | null;
  ratingStar?: number | null;
  shopType?: number | null;
}

export interface ShopeeProductPage {
  produtos: ShopeeProduct[];
  temProximaPagina: boolean;
  scrollId?: string | null;
}
