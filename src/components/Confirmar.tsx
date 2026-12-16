// Selo visível para conteúdo ainda não confirmado pelo cliente (regra da proposta: nada inventado).
export function Confirmar({ children = "Confirmar" }: { children?: React.ReactNode }) {
  return <span className="confirmar">[{children}]</span>;
}
