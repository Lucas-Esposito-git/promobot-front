import { Copy, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { EmptyState } from "../components/ui/EmptyState";
import { Loading } from "../components/ui/Loading";
import { PageHeader } from "../components/ui/PageHeader";
import { listarDivulgacoes } from "../services/divulgacaoService";
import type { Divulgacao, PageResponse } from "../types/api";
import { formatarData } from "../utils/formatters";

export function DivulgacoesPage() {
  const [pagina, setPagina] = useState<PageResponse<Divulgacao> | null>(null);
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    setCarregando(true);

    listarDivulgacoes(paginaAtual, 20)
      .then(setPagina)
      .catch((error: Error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, [paginaAtual]);

  async function copiar(mensagem: string) {
    await navigator.clipboard.writeText(mensagem);
  }

  return (
    <>
      <PageHeader
        eyebrow="Histórico"
        title="Divulgações geradas"
        description="Consulte mensagens, links afiliados e atalhos de WhatsApp já criados."
      />

      {erro && <div className="alert alert-error">{erro}</div>}

      {carregando ? (
        <Loading texto="Carregando divulgações..." />
      ) : pagina?.content.length ? (
        <>
          <div className="table-card">
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Canal</th>
                    <th>Status</th>
                    <th>Data</th>
                    <th className="table-actions-column">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {pagina.content.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.nomeProduto}</strong>
                        <span className="table-subtext">
                          Promoção #{item.promocaoId}
                        </span>
                      </td>
                      <td>{item.canal}</td>
                      <td>
                        <span className="status-chip">{item.status}</span>
                      </td>
                      <td>{formatarData(item.criadoEm)}</td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="icon-button"
                            type="button"
                            title="Copiar mensagem"
                            onClick={() => copiar(item.mensagem)}
                          >
                            <Copy size={17} />
                          </button>

                          <a
                            className="icon-button"
                            href={item.urlWhatsapp}
                            target="_blank"
                            rel="noreferrer"
                            title="Abrir WhatsApp"
                          >
                            <ExternalLink size={17} />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pagination">
            <button
              className="button button-secondary"
              type="button"
              disabled={pagina.first}
              onClick={() => setPaginaAtual((atual) => atual - 1)}
            >
              Anterior
            </button>

            <span>
              Página <strong>{pagina.number + 1}</strong> de{" "}
              <strong>{pagina.totalPages}</strong>
            </span>

            <button
              className="button button-secondary"
              type="button"
              disabled={pagina.last}
              onClick={() => setPaginaAtual((atual) => atual + 1)}
            >
              Próxima
            </button>
          </div>
        </>
      ) : (
        <EmptyState
          title="Nenhuma divulgação encontrada"
          description="Acesse o catálogo e gere sua primeira divulgação."
        />
      )}
    </>
  );
}
