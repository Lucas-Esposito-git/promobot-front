import { CheckCircle2, Download, Info } from "lucide-react";
import { type FormEvent, useState } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { importarProdutos } from "../services/shopeeService";
import type { ImportacaoResponse, ImportarProdutosRequest } from "../types/api";

export function ImportarPage() {
  const [form, setForm] = useState<ImportarProdutosRequest>({
    palavraChave: "",
    limite: 20,
    tipoLista: 1,
    tipoOrdenacao: 2,
  });
  const [resultado, setResultado] = useState<ImportacaoResponse | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar(event: FormEvent) {
    event.preventDefault();

    try {
      setCarregando(true);
      setErro("");
      setResultado(null);

      const response = await importarProdutos({
        ...form,
        palavraChave: form.palavraChave?.trim() || undefined,
      });

      setResultado(response);
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Não foi possível importar.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Shopee Open API"
        title="Importar produtos"
        description="Busque ofertas na API de Afiliados da Shopee e salve os produtos no catálogo."
      />

      <section className="two-columns">
        <form className="form-card" onSubmit={enviar}>
          <div className="form-card-header">
            <div className="form-card-icon">
              <Download size={22} />
            </div>
            <div>
              <h2>Configuração da importação</h2>
              <p>Defina os parâmetros usados na busca.</p>
            </div>
          </div>

          <label className="field">
            <span>Palavra-chave (opcional)</span>
            <input
              value={form.palavraChave ?? ""}
              onChange={(event) =>
                setForm((atual) => ({
                  ...atual,
                  palavraChave: event.target.value,
                }))
              }
              placeholder="Ex.: fone bluetooth"
            />
          </label>

          <label className="field">
            <span>Quantidade de produtos</span>
            <input
              type="number"
              min="1"
              max="100"
              value={form.limite ?? 20}
              onChange={(event) =>
                setForm((atual) => ({
                  ...atual,
                  limite: Number(event.target.value),
                }))
              }
            />
            <small>O backend aceita valores entre 1 e 100.</small>
          </label>

          <label className="field">
            <span>Tipo de lista</span>
            <select
              value={form.tipoLista ?? 1}
              onChange={(event) =>
                setForm((atual) => ({
                  ...atual,
                  tipoLista: Number(event.target.value),
                }))
              }
            >
              <option value={1}>Padrão (1)</option>
              <option value={2}>Destaques (2)</option>
            </select>
          </label>

          <label className="field">
            <span>Tipo de ordenação</span>
            <select
              value={form.tipoOrdenacao ?? 2}
              onChange={(event) =>
                setForm((atual) => ({
                  ...atual,
                  tipoOrdenacao: Number(event.target.value),
                }))
              }
            >
              <option value={1}>Ordenação 1</option>
              <option value={2}>Ordenação padrão (2)</option>
              <option value={3}>Ordenação 3</option>
            </select>
          </label>

          {erro && <div className="alert alert-error">{erro}</div>}

          <button
            className="button button-primary button-full"
            type="submit"
            disabled={carregando}
          >
            <Download size={18} />
            {carregando ? "Importando..." : "Importar produtos"}
          </button>
        </form>

        <div>
          <article className="info-card">
            <Info size={22} />
            <div>
              <h3>Como funciona?</h3>
              <p>
                O frontend envia os parâmetros para{" "}
                <code>POST /api/shopee/importar</code>. O backend consulta a
                Shopee e salva ou atualiza as promoções.
              </p>
            </div>
          </article>

          {resultado && (
            <article className="result-card">
              <CheckCircle2 size={36} />
              <h2>Importação concluída</h2>

              <div className="result-stats">
                <div>
                  <span>Recebidos</span>
                  <strong>{resultado.recebidos}</strong>
                </div>
                <div>
                  <span>Inseridos</span>
                  <strong>{resultado.inseridos}</strong>
                </div>
                <div>
                  <span>Atualizados</span>
                  <strong>{resultado.atualizados}</strong>
                </div>
              </div>

              {resultado.avisos?.length > 0 && (
                <div className="warnings">
                  <strong>Avisos:</strong>
                  <ul>
                    {resultado.avisos.map((aviso) => (
                      <li key={aviso}>{aviso}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          )}
        </div>
      </section>
    </>
  );
}
