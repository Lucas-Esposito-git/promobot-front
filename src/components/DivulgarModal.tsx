import { CheckCircle2, Copy, ExternalLink, X } from "lucide-react";
import { useState } from "react";
import { criarDivulgacao } from "../services/divulgacaoService";
import type { Divulgacao, Promocao } from "../types/api";

interface DivulgarModalProps {
  promocao: Promocao;
  onClose: () => void;
}

export function DivulgarModal({
  promocao,
  onClose,
}: DivulgarModalProps) {
  const [mensagem, setMensagem] = useState("");
  const [subIds, setSubIds] = useState("");
  const [resultado, setResultado] = useState<Divulgacao | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar() {
    try {
      setCarregando(true);
      setErro("");

      const response = await criarDivulgacao({
        promocaoId: promocao.id,
        mensagemPersonalizada: mensagem.trim() || undefined,
        subIds: subIds
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
          .slice(0, 5),
      });

      setResultado(response);
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Falha ao criar divulgação.");
    } finally {
      setCarregando(false);
    }
  }

  async function copiar() {
    if (!resultado) return;
    await navigator.clipboard.writeText(resultado.mensagem);
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose}>
          <X size={20} />
        </button>

        {!resultado ? (
          <>
            <span className="eyebrow">Nova divulgação</span>
            <h2 id="modal-title">{promocao.nomeProduto}</h2>
            <p className="modal-description">
              Gere o link afiliado, a mensagem e o atalho para o WhatsApp.
            </p>

            <label className="field">
              <span>Mensagem personalizada (opcional)</span>
              <textarea
                rows={5}
                value={mensagem}
                onChange={(event) => setMensagem(event.target.value)}
                placeholder="Ex.: Promoção imperdível! Aproveite antes que acabe."
              />
            </label>

            <label className="field">
              <span>Sub IDs (opcional, separados por vírgula)</span>
              <input
                value={subIds}
                onChange={(event) => setSubIds(event.target.value)}
                placeholder="grupo-whatsapp, campanha-julho"
              />
            </label>

            {erro && <div className="alert alert-error">{erro}</div>}

            <button
              className="button button-primary button-full"
              type="button"
              disabled={carregando}
              onClick={enviar}
            >
              {carregando ? "Gerando..." : "Gerar divulgação"}
            </button>
          </>
        ) : (
          <div className="success-result">
            <CheckCircle2 size={48} />
            <h2>Divulgação pronta!</h2>

            <div className="generated-message">{resultado.mensagem}</div>

            <div className="modal-actions">
              <button className="button button-secondary" type="button" onClick={copiar}>
                <Copy size={17} />
                Copiar mensagem
              </button>

              <a
                className="button button-whatsapp"
                href={resultado.urlWhatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={17} />
                Abrir WhatsApp
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
