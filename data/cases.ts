export type Case = {
  slug: string;
  client: string;        // título grande no hover
  tagline: string;       // linha pequena acima
  cover: string;         // OBRIGATÓRIO — o card é a imagem
};

export const cases: Case[] = [
  {
    slug: "marina-do-sol",
    client: "Marina do Sol",
    tagline: "Uma marina tradicional levada um passo adiante",
    cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "energia-x",
    client: "Energia X",
    tagline: "Equipamentos especializados para o mundo todo",
    cover: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "groning",
    client: "Grøning",
    tagline: "No meio do oceano, você encontra Grøning",
    cover: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "salma",
    client: "Salma",
    tagline: "O corte mais fino do salmão norueguês",
    cover: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "ilo",
    client: "ilo Café",
    tagline: "Comida saborosa, marca de bom gosto",
    cover: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "boas-vindas",
    client: "Boas-Vindas",
    tagline: "Bem-vindo a onde você está",
    cover: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "figgjo",
    client: "Figgjo",
    tagline: "80 anos de design para o mundo todo",
    cover: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "viagens-norte",
    client: "Viagens do Norte",
    tagline: "A empresa de turismo mais interessante do país",
    cover: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "casa-do-fio",
    client: "Casa do Fio",
    tagline: "Lã de tricô para todo mundo",
    cover: "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "porto-novo",
    client: "Porto Novo",
    tagline: "Um polo logístico há gerações",
    cover: "https://images.unsplash.com/photo-1493946740644-2d8a1f1a6aff?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "kronen",
    client: "Kronen Café",
    tagline: "Conforto e sabor, fornecimento completo",
    cover: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1600&q=85&auto=format&fit=crop",
  },
  {
    slug: "padaria-aurora",
    client: "Padaria Aurora",
    tagline: "A loja única com o cheiro mais gostoso",
    cover: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600&q=85&auto=format&fit=crop",
  },
];
