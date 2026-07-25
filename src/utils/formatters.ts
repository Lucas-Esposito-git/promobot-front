export function formatarMoeda(valor?: number | null): string {
  if (valor === null || valor === undefined) return "Não informado";

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

export function formatarNumero(valor?: number | null): string {
  if (valor === null || valor === undefined) return "0";

  return new Intl.NumberFormat("pt-BR").format(valor);
}

export function formatarData(valor?: string | null): string {
  if (!valor) return "Não informado";

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(valor));
}
