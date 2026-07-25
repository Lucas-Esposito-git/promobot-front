import {
  ArrowRight,
  Link2,
  MessageCircle,
  PackageSearch,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";

const etapas = [
  {
    icon: Search,
    numero: "01",
    titulo: "Encontre uma oferta",
    texto: "Veja promoções gerais ou pesquise um produto diretamente na Shopee.",
  },
  {
    icon: Link2,
    numero: "02",
    titulo: "Gere a promoção",
    texto: "O PromoBot transforma o link da oferta em um link oficial de afiliado.",
  },
  {
    icon: MessageCircle,
    numero: "03",
    titulo: "Envie pelo WhatsApp",
    texto: "Confira a mensagem pronta, copie ou abra diretamente no WhatsApp.",
  },
];

export function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Início"
        title="Divulgue promoções em poucos cliques"
        description="Um fluxo simples: escolha uma oferta da Shopee, gere seu link afiliado e envie a mensagem pronta."
        action={
          <Link className="button button-primary" to="/promocoes">
            <PackageSearch size={18} />
            Ver promoções
          </Link>
        }
      />

      <section className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <span className="eyebrow">Como funciona</span>
          <h2>Da oferta ao WhatsApp sem trocar de tela</h2>
          <p>
            Não é necessário importar produtos, abrir um gerador separado ou
            consultar outra página. Todo o processo acontece no catálogo.
          </p>

          <Link className="text-link dashboard-hero-link" to="/promocoes">
            Começar agora <ArrowRight size={17} />
          </Link>
        </div>

        <div className="dashboard-flow">
          {etapas.map(({ icon: Icon, numero, titulo, texto }) => (
            <article className="flow-card" key={numero}>
              <div className="flow-card-top">
                <div className="flow-icon">
                  <Icon size={21} />
                </div>
                <span>{numero}</span>
              </div>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
