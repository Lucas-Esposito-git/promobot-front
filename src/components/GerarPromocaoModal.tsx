import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { gerarLink } from "../services/shopeeService";
import type { ShopeeProduct } from "../types/api";
import { formatarMoeda } from "../utils/formatters";

interface GerarPromocaoModalProps {
  oferta: ShopeeProduct;
  onClose: () => void;
}

function obterPreco(oferta: ShopeeProduct): number {
  return oferta.priceMin ?? oferta.price ?? oferta.priceMax ?? 0;
}

function obterPrecoOriginal(oferta: ShopeeProduct): number | null {
  const atual = obterPreco(oferta);

  return oferta.priceMax != null && oferta.priceMax > atual
    ? oferta.priceMax
    : null;
}

function calcularDesconto(oferta: ShopeeProduct): number {
  const atual = obterPreco(oferta);
  const original = obterPrecoOriginal(oferta);

  if (!original || original <= 0 || atual >= original) return 0;

  return Math.round(((original - atual) / original) * 100);
}

function montarMensagem(
  oferta: ShopeeProduct,
  linkAfiliado: string,
): string {
  const precoAtual = obterPreco(oferta);
  const precoOriginal = obterPrecoOriginal(oferta);
  const desconto = calcularDesconto(oferta);

  const linhas = [
    "🔥 *OFERTA ENCONTRADA* 🔥",
    "",
    `🛍️ *${oferta.productName}*`,
    "",
  ];

  if (precoOriginal) {
    linhas.push(`De: ~${formatarMoeda(precoOriginal)}~`);
  }

  linhas.push(`Por: *${formatarMoeda(precoAtual)}*`);

  if (desconto > 0) {
    linhas.push(`💥 *${desconto}% de desconto*`);
  }

  linhas.push(
    "",
    "🛒 Compre pelo link:",
    linkAfiliado,
    "",
    "⚠️ Oferta sujeita à disponibilidade e alteração de preço.",
  );

  return linhas.join("\n");
}

export function GerarPromocaoModal({
  oferta,
  onClose,
}: GerarPromocaoModalProps) {
  const [linkAfiliado, setLinkAfiliado] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [copiado, setCopiado] = useState(false);

  const linkOriginal = oferta.offerLink || oferta.productLink || "";

  const mensagem = useMemo(
    () => (linkAfiliado ? montarMensagem(oferta, linkAfiliado) : ""),
    [oferta, linkAfiliado],
  );

  const urlWhatsapp = useMemo(
    () =>
      mensagem
        ? `https://wa.me/?text=${encodeURIComponent(mensagem)}`
        : "",
    [mensagem],
  );

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      try {
        setCarregando(true);
        setErro("");

        if (!linkOriginal) {
          throw new Error("A oferta não possui um link válido da Shopee.");
        }

        const resultado = await gerarLink({
          url: linkOriginal,
          subIds: ["promobot"],
        });

        if (ativo) {
          setLinkAfiliado(resultado.linkAfiliado);
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error instanceof Error
              ? error.message
              : "Não foi possível gerar o link afiliado.",
          );
        }
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregar();

    return () => {
      ativo = false;
    };
  }, [linkOriginal]);

  async function copiarMensagem() {
    await navigator.clipboard.writeText(mensagem);
    setCopiado(true);
    window.setTimeout(() => setCopiado(false), 1800);
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal-card promo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Fechar"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <span className="eyebrow">Promoção pronta para compartilhar</span>
        <h2 id="promo-modal-title">{oferta.productName}</h2>
        <p className="modal-description">
          O link afiliado é gerado pelo backend e já foi incluído na mensagem.
        </p>

        {carregando && (
          <div className="promo-generating">
            <span className="spinner" />
            <strong>Gerando link afiliado...</strong>
          </div>
        )}

        {erro && <div className="alert alert-error">{erro}</div>}

        {!carregando && !erro && mensagem && (
          <>
            <div className="promo-success-heading">
              <CheckCircle2 size={21} />
              <strong>Promoção gerada com sucesso</strong>
            </div>

            <label className="field">
              <span>Link afiliado</span>
              <div className="affiliate-link-box">
                <a href={linkAfiliado} target="_blank" rel="noreferrer">
                  {linkAfiliado}
                </a>
                <ExternalLink size={17} />
              </div>
            </label>

            <label className="field">
              <span>Mensagem para divulgação</span>
              <textarea
                className="promo-message-preview"
                readOnly
                rows={12}
                value={mensagem}
              />
            </label>

            <div className="modal-actions promo-modal-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={copiarMensagem}
              >
                <Copy size={17} />
                {copiado ? "Copiado!" : "Copiar mensagem"}
              </button>

              <a
                className="button button-whatsapp"
                href={urlWhatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Enviar pelo WhatsApp
              </a>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
