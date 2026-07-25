import {
  ExternalLink,
  Megaphone,
  ShoppingBag,
  Star,
} from "lucide-react";
import type { ShopeeProduct } from "../types/api";
import { formatarMoeda, formatarNumero } from "../utils/formatters";

interface ShopeeOfertaCardProps {
  oferta: ShopeeProduct;
  onGerarPromocao: (oferta: ShopeeProduct) => void;
}

export function ShopeeOfertaCard({
  oferta,
  onGerarPromocao,
}: ShopeeOfertaCardProps) {
  const precoAtual =
    oferta.priceMin ?? oferta.price ?? oferta.priceMax ?? 0;

  const precoOriginal =
    oferta.priceMax && oferta.priceMax > precoAtual
      ? oferta.priceMax
      : null;

  const desconto =
    precoOriginal && precoOriginal > 0
      ? Math.round(((precoOriginal - precoAtual) / precoOriginal) * 100)
      : 0;

  const link = oferta.offerLink || oferta.productLink || "#";

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {oferta.imageUrl ? (
          <img
            className="product-image"
            src={oferta.imageUrl}
            alt={oferta.productName}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="product-image-placeholder">
            <ShoppingBag size={36} />
            <span>Sem imagem</span>
          </div>
        )}

        {desconto > 0 && (
          <span className="discount-badge">-{desconto}%</span>
        )}

        {oferta.shopType === 1 && (
          <span className="official-badge">Loja oficial</span>
        )}
      </div>

      <div className="product-body">
        <div className="product-store">
          <span>Produto Shopee</span>

          {!!oferta.ratingStar && (
            <span className="rating">
              <Star size={14} fill="currentColor" />
              {oferta.ratingStar.toFixed(1)}
            </span>
          )}
        </div>

        <h2>{oferta.productName}</h2>

        <div className="product-prices">
          {precoOriginal && (
            <span className="old-price">
              {formatarMoeda(precoOriginal)}
            </span>
          )}

          <strong>{formatarMoeda(precoAtual)}</strong>
        </div>

        <div className="product-meta">
          <span>{formatarNumero(oferta.sales)} vendidos</span>

          {oferta.commissionRate != null && (
            <span>Comissão {oferta.commissionRate}%</span>
          )}
        </div>

        <div className="product-actions live-product-actions">
          <a
            className="button button-secondary"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} />
            Ver oferta
          </a>

          <button
            className="button button-primary"
            type="button"
            onClick={() => onGerarPromocao(oferta)}
          >
            <Megaphone size={16} />
            Gerar promoção
          </button>
        </div>
      </div>
    </article>
  );
}
