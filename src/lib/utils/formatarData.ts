const formatadorData = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

export function formatarData(data: string | null): string {
  if (!data) {
    return "Sem data definida";
  }

  return formatadorData.format(new Date(data));
}

export function formatarDataHora(data: string | null): string {
  if (!data) {
    return "Sem data definida";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(data));
}
