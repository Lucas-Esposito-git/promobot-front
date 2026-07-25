import { Search, Sparkles } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { GerarPromocaoModal } from "../components/GerarPromocaoModal";
import { ShopeeOfertaCard } from "../components/ShopeeOfertaCard";
import { EmptyState } from "../components/ui/EmptyState";
import { Loading } from "../components/ui/Loading";
import { PageHeader } from "../components/ui/PageHeader";
import { buscarOfertasShopee } from "../services/shopeeService";
import type {
  ImportarProdutosRequest,
  ShopeeProduct,
} from "../types/api";

export function CatalogoPage() {
  const [busca, setBusca] = useState("");
  const [limite, setLimite] = useState(24);
  const [ofertas, setOfertas] = useState<ShopeeProduct[]>([]);
  const [temProximaPagina, setTemProximaPagina] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [ofertaSelecionada, setOfertaSelecionada] =
    useState<ShopeeProduct | null>(null);

  function payload(): ImportarProdutosRequest {
    return {
      palavraChave: busca.trim() || "oferta",
      limite,
      tipoLista: 1,
      tipoOrdenacao: 2,
    };
  }

  async function carregarOfertas() {
    try {
      setCarregando(true);
      setErro("");

      const response = await buscarOfertasShopee(payload());
      setOfertas(response.produtos);
      setTemProximaPagina(response.temProximaPagina);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível consultar as ofertas da Shopee.",
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarOfertas();
    // Busca inicial de promoções gerais.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pesquisar(event: FormEvent) {
    event.preventDefault();
    carregarOfertas();
  }

  return (
    <>
      <PageHeader
        eyebrow="Ofertas ao vivo"
        title="Promoções da Shopee"
        description="Escolha uma oferta, gere o link afiliado e envie a mensagem diretamente pelo WhatsApp."
      />

      <form className="shopee-search-bar" onSubmit={pesquisar}>
        <div className="shopee-search-copy">
          <div className="shopee-search-icon">
            <Sparkles size={22} />
          </div>
          <div>
            <strong>Encontre ofertas reais da Shopee</strong>
            <span>
              Deixe vazio para ver promoções gerais ou pesquise um produto.
            </span>
          </div>
        </div>

        <div className="shopee-search-controls">
          <div className="input-icon shopee-main-search">
            <Search size={18} />
            <input
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              placeholder="Ex.: JBL, notebook, smartwatch..."
            />
          </div>

          <select
            aria-label="Quantidade de resultados"
            value={limite}
            onChange={(event) => setLimite(Number(event.target.value))}
          >
            <option value={12}>12 ofertas</option>
            <option value={24}>24 ofertas</option>
            <option value={48}>48 ofertas</option>
            <option value={100}>100 ofertas</option>
          </select>

          <button className="button button-primary" type="submit">
            <Search size={18} />
            Buscar na Shopee
          </button>
        </div>
      </form>

      {erro && <div className="alert alert-error">{erro}</div>}

      {carregando ? (
        <Loading texto="Consultando promoções na Shopee..." />
      ) : ofertas.length > 0 ? (
        <>
          <div className="results-info live-results-info">
            <div>
              <span className="live-indicator" />
              <strong>{ofertas.length}</strong>{" "}
              {busca.trim()
                ? `ofertas para "${busca.trim()}"`
                : "promoções gerais da Shopee"}
            </div>

            {temProximaPagina && (
              <span>Existem mais ofertas disponíveis na API.</span>
            )}
          </div>

          <section className="products-grid">
            {ofertas.map((oferta) => (
              <ShopeeOfertaCard
                key={`${oferta.shopId}-${oferta.itemId}`}
                oferta={oferta}
                onGerarPromocao={setOfertaSelecionada}
              />
            ))}
          </section>
        </>
      ) : (
        <EmptyState
          title="Nenhuma oferta retornada"
          description="Tente pesquisar outro produto ou termo mais abrangente."
        />
      )}

      {ofertaSelecionada && (
        <GerarPromocaoModal
          oferta={ofertaSelecionada}
          onClose={() => setOfertaSelecionada(null)}
        />
      )}
    </>
  );
}
