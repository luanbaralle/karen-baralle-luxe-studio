export type ClientReview = {
  author: string;
  rating: number;
  text: string;
  relativeTime?: string;
};

/** Avaliações reais de clientes — fallback quando a API não está configurada */
export const FALLBACK_REVIEWS: ClientReview[] = [
  {
    author: "Mônica Gonçalves",
    rating: 5,
    text: "Sem dúvidas, a melhor profissional de Itanhaém! Depois de muito procurar, encontrei na Karen quem realmente sabe cuidar do meu cabelo. Já são mais de 2 anos de confiança.",
  },
  {
    author: "Isadora Louyse",
    rating: 5,
    text: "Confio meu cabelo na Karen desde 2018 e recomendo para todos. Profissional responsável e sincera. Ambiente agradável — lá a autoestima é prioridade.",
  },
  {
    author: "Luana Freitas",
    rating: 5,
    text: "Amei o lugar e amei meu cabelo! Ótimos profissionais. Minhas mechas ficaram perfeitas. Ficamos apaixonadas eu e minha filha.",
  },
  {
    author: "Lle Aguiar",
    rating: 5,
    text: "A melhor que temos! Há anos a única em quem confio.",
  },
  {
    author: "Sandra Almeida",
    rating: 5,
    text: "Super indico! Tratamento de primeira, ótimas profissionais.",
  },
  {
    author: "Valter Lima",
    rating: 5,
    text: "Excelente. Profissionais comprometidos e experientes.",
  },
  {
    author: "Fernando Gilmar",
    rating: 5,
    text: "Ótimo atendimento. Eu indico!",
  },
  {
    author: "Douglas Oliveira",
    rating: 5,
    text: "Excelente atendimento. Super recomendo!",
  },
  {
    author: "Wagner Moreira",
    rating: 5,
    text: "Muito boa. Voltarei com certeza.",
  },
  {
    author: "Camila V.",
    rating: 5,
    text: "Profissional excepcional. Cuidado, técnica e bom gosto em cada detalhe.",
  },
];

export const REVIEWS_SUMMARY = {
  rating: 5,
  total: 56,
  locationUrl:
    "https://www.google.com/maps/search/?api=1&query=R.+Telmo+Diz,+35,+Vila+São+Paulo,+Itanhaém+-+SP",
};
