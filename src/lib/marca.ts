export const MARCA = {
  nome: "Gatélite",
  slogan: "A Terra de hoje, vista de cima.",
  descricao:
    "Veja o seu lugar pelos olhos dos satélites: a imagem de hoje, quem passou por cima, como mudou desde 2000 e o que está acontecendo agora, com dados abertos da NASA.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Gatolab: a família de projetos do gato (Gatélite, Gatlas e Gatoterra). */
  lab: "Gatolab",
  /** Gatlas: o atlas que nasceu deste observatório. */
  gatlas: "https://gatlas-explorer.vercel.app",
  /** Gatoterra: o projeto do gato sobre florestas e natureza. */
  gatoterra: "https://gatoterra.vercel.app",
  /** Página que explica o Gatolab, hospedada no Gatlas. */
  labUrl: "https://gatlas-explorer.vercel.app/gatolab/",
} as const
