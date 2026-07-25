import { Check, ExternalLink, Megaphone, ShoppingBag, Star } from "lucide-react";
import type { Promocao } from "../types/api";
import { formatarMoeda, formatarNumero } from "../utils/formatters";

interface PromocaoCardProps {
  promocao: Promocao;
  onDivulgar: (promocao: Promocao) => void;
}

export function PromocaoCard({
  promocao,
  onDivulgar,
}: PromocaoCardProps) {
  const link = promocao.linkOferta || promocao.linkOriginal;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {promocao.imagemUrl ? (
          <img
            className="product-image"
            src={promocao.imagemUrl}
            alt={promocao.nomeProduto}
            loading="lazy"
          />
        ) : (
          <div className="product-image-placeholder">
            <ShoppingBag size={36} />
            <span>Sem imagem</span>
          </div>
        )}

        {!!promocao.percentualDesconto && (
          <span className="discount-badge">
            -{Math.round(promocao.percentualDesconto)}%
          </span>
        )}

        {promocao.lojaOficial && (
          <span className="official-badge">
            <Check size={13} />
            Oficial
          </span>
        )}
      </div>

      <div className="product-body">
        <div className="product-store">
          <span>{promocao.nomeLoja || "Loja Shopee"}</span>
          {!!promocao.avaliacaoProduto && (
            <span className="rating">
              <Star size={14} fill="currentColor" />
              {promocao.avaliacaoProduto.toFixed(1)}
            </span>
          )}
        </div>

        <h2>{promocao.nomeProduto}</h2>

        <div className="product-prices">
          {promocao.precoOriginal != null && (
            <span className="old-price">
              {formatarMoeda(promocao.precoOriginal)}
            </span>
          )}
          <strong>{formatarMoeda(promocao.precoPromocional)}</strong>
        </div>

        <div className="product-meta">
          {promocao.freteGratis && <span>Frete grátis</span>}
          <span>{formatarNumero(promocao.quantidadeVendida)} vendidos</span>
          {promocao.taxaComissao != null && (
            <span>Comissão {promocao.taxaComissao}%</span>
          )}
        </div>

        <div className="product-actions">
          <a
            className="button button-secondary"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={17} />
            Oferta
          </a>

          <button
            className="button button-primary"
            type="button"
            onClick={() => onDivulgar(promocao)}
          >
            <Megaphone size={17} />
            Divulgar
          </button>
        </div>
      </div>
    </article>
  );
}
