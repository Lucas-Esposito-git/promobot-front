export function Loading({ texto = "Carregando..." }: { texto?: string }) {
  return (
    <div className="state-box">
      <span className="spinner" />
      <p>{texto}</p>
    </div>
  );
}
