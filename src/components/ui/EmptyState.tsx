import { PackageSearch } from "lucide-react";

export function EmptyState({
  title = "Nenhum registro encontrado",
  description = "Tente alterar os filtros ou importar novos produtos.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="state-box">
      <div className="state-icon">
        <PackageSearch size={28} />
      </div>
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}
