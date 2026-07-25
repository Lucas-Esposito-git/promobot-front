import { CheckCircle2, Copy, Link2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { gerarLink } from "../services/shopeeService";
import type { LinkResponse } from "../types/api";

export function GerarLinkPage() {
  const [url, setUrl] = useState("");
  const [subIds, setSubIds] = useState("");
  const [resultado, setResultado] = useState<LinkResponse | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [copiado, setCopiado] = useState(false);

  async function enviar(event: FormEvent) {
    event.preventDefault();

    try {
      setCarregando(true);
      setErro("");
      setCopiado(false);

      const response = await gerarLink({
        url,
        subIds: subIds
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
          .slice(0, 5),
      });

      setResultado(response);
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Não foi possível gerar o link.");
    } finally {
      setCarregando(false);
    }
  }

  async function copiar() {
    if (!resultado) return;

    await navigator.clipboard.writeText(resultado.linkAfiliado);
    setCopiado(true);
  }

  return (
    <>
      <PageHeader
        eyebrow="Afiliados"
        title="Gerar link oficial"
        description="Converta uma URL da Shopee em link afiliado usando a Open API."
      />

      <section className="centered-form">
        <form className="form-card large-form" onSubmit={enviar}>
          <div className="form-card-header">
            <div className="form-card-icon">
              <Link2 size={22} />
            </div>
            <div>
              <h2>Dados do link</h2>
              <p>A URL precisa ser válida e conter o domínio da Shopee.</p>
            </div>
          </div>

          <label className="field">
            <span>URL da Shopee</span>
            <input
              required
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://shopee.com.br/..."
            />
          </label>

          <label className="field">
            <span>Sub IDs (opcional)</span>
            <input
              value={subIds}
              onChange={(event) => setSubIds(event.target.value)}
              placeholder="instagram, campanha-julho"
            />
            <small>Até 5 valores, separados por vírgula.</small>
          </label>

          {erro && <div className="alert alert-error">{erro}</div>}

          <button
            className="button button-primary button-full"
            type="submit"
            disabled={carregando}
          >
            <Link2 size={18} />
            {carregando ? "Gerando..." : "Gerar link afiliado"}
          </button>

          {resultado && (
            <div className="link-result">
              <CheckCircle2 size={28} />
              <div>
                <span>Link afiliado gerado</span>
                <a href={resultado.linkAfiliado} target="_blank" rel="noreferrer">
                  {resultado.linkAfiliado}
                </a>
              </div>
              <button className="icon-button" type="button" onClick={copiar}>
                <Copy size={19} />
              </button>
              {copiado && <small className="copy-feedback">Copiado!</small>}
            </div>
          )}
        </form>
      </section>
    </>
  );
}
