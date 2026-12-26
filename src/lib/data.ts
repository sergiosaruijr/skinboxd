// Dados de exemplo enquanto o banco (Supabase) não está conectado.
// Os campos seguem o modelo do plano: a resenha guarda o perfil de pele do autor no dia em que foi escrita.

export type CategoriaId = "maquiagem" | "skincare";

export type Categoria = {
  id: CategoriaId | "cabelo" | "perfume";
  nome: string;
  imagem: string;
  disponivel: boolean;
};

export const categorias: Categoria[] = [
  { id: "maquiagem", nome: "Maquiagem", imagem: "/figma/cat-maquiagem.png", disponivel: true },
  { id: "skincare", nome: "Skincare", imagem: "/figma/cat-skincare.png", disponivel: true },
  { id: "cabelo", nome: "Cabelo", imagem: "/figma/cat-cabelo.jpg", disponivel: false },
  { id: "perfume", nome: "Perfume", imagem: "/figma/cat-perfume.jpg", disponivel: false },
];

export type PerfilPele = {
  tipo: "Oleosa" | "Mista" | "Seca" | "Normal";
  sensivel: boolean;
  preocupacoes: string[];
  ativos: string[]; // vazio = não usa ácido
};

export type Usuario = {
  id: string;
  apelido: string;
  pele: PerfilPele;
};

export const usuarios: Usuario[] = [
  { id: "ana", apelido: "Ana P.", pele: { tipo: "Oleosa", sensivel: false, preocupacoes: ["Acne"], ativos: [] } },
  { id: "sergio", apelido: "Sergio S.", pele: { tipo: "Mista", sensivel: true, preocupacoes: ["Acne"], ativos: ["Ácido salicílico"] } },
  { id: "brenda", apelido: "Brenda G.", pele: { tipo: "Seca", sensivel: false, preocupacoes: ["Desidratação"], ativos: ["Retinol"] } },
];

export type Resenha = {
  id: string;
  produtoId: string;
  autorId: string;
  nota: number;
  texto: string;
  data: string; // ISO
  pele: PerfilPele; // foto do perfil no dia da resenha
};

export type Produto = {
  id: string;
  marca: string;
  nome: string;
  categoria: CategoriaId;
  imagem: string;
  descricao: string[];
};

export const produtos: Produto[] = [
  {
    id: "fenty-fat-water",
    marca: "Fenty Skin",
    nome: "Fat Water",
    categoria: "skincare",
    imagem: "/figma/produto-fat-water.png",
    descricao: [
      "O Fat Water Pore-Refining Toner Serum, de Fenty Skin, é um sérum tônico que combina tratamento e tonificação em um único passo, ajudando a refinar a aparência dos poros, uniformizar o tom da pele e proporcionar hidratação sem ressecar.",
      "Com textura encorpada e de rápida absorção, atua suavizando a pele e promovendo um aspecto mais equilibrado, luminoso e revitalizado.",
    ],
  },
  {
    id: "bt-plush",
    marca: "Bruna Tavares",
    nome: "BT Plush",
    categoria: "maquiagem",
    imagem: "/figma/produto-bt-plush.png",
    descricao: ["Batom líquido de acabamento aveludado. Descrição de exemplo até o catálogo real ser cadastrado."],
  },
];

const u = (id: string) => usuarios.find((x) => x.id === id)!;

export const resenhas: Resenha[] = [
  { id: "r1", produtoId: "fenty-fat-water", autorId: "ana", nota: 4, texto: "Melhor tônico que já utilizei, só não gostei tanto do cheiro.", data: "2020-01-15", pele: u("ana").pele },
  { id: "r2", produtoId: "fenty-fat-water", autorId: "sergio", nota: 4, texto: "Gostei muito, porém pós barba arde um pouco.", data: "2020-07-10", pele: u("sergio").pele },
  { id: "r3", produtoId: "fenty-fat-water", autorId: "brenda", nota: 4, texto: "Achei a embalagem e proposta boa, mas não hidratou tanto quanto gostaria, irei testar a outra versão.", data: "2020-12-02", pele: u("brenda").pele },
  { id: "r4", produtoId: "bt-plush", autorId: "ana", nota: 5, texto: "Não transfere e dura o dia todo.", data: "2021-03-20", pele: u("ana").pele },
];

// Usuária "logada" de exemplo, para o filtro "peles como a minha".
export const usuarioAtual: Usuario = u("sergio");

export function nomeCompleto(p: Produto) {
  return `${p.marca} - ${p.nome}`;
}

export function resenhasDo(produtoId: string) {
  return resenhas.filter((r) => r.produtoId === produtoId);
}

export function mediaNotas(produtoId: string) {
  const rs = resenhasDo(produtoId);
  if (rs.length === 0) return { media: 0, total: 0 };
  return { media: rs.reduce((s, r) => s + r.nota, 0) / rs.length, total: rs.length };
}

export function tagsDaPele(p: PerfilPele): string[] {
  return [
    `Pele ${p.tipo.toLowerCase()}`,
    ...(p.sensivel ? ["Sensível"] : []),
    ...p.preocupacoes,
    p.ativos.length ? "Uso de ácido" : "Não uso ácido",
  ];
}

export function peleParecida(a: PerfilPele, b: PerfilPele) {
  return a.tipo === b.tipo || a.preocupacoes.some((x) => b.preocupacoes.includes(x));
}

const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
export function mesAno(iso: string) {
  return `${meses[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
}

// ---- Opções do perfil de pele (listas fixas, para o filtro funcionar) ----
export const opcoesPele = {
  tipo: ["Oleosa", "Mista", "Seca", "Normal"],
  sensibilidade: ["Sensível", "Não sensível"],
  subtom: ["Frio", "Quente", "Neutro", "Oliva", "Não sei"],
  preocupacoes: ["Acne", "Manchas", "Rosácea", "Poros", "Linhas", "Desidratação", "Olheiras"],
  ativos: ["Ácido salicílico", "Ácido glicólico", "Ácido azelaico", "Retinol", "Tretinoína", "Niacinamida", "Vitamina C"],
  clima: ["Úmido", "Seco", "Frio", "Varia"],
} as const;

// ---- Rotina (exemplo) ----
export type PassoRotina = { produtoId?: string; nome: string };
export const rotinaExemplo: { manha: PassoRotina[]; noite: PassoRotina[] } = {
  manha: [{ nome: "Sabonete facial" }, { produtoId: "fenty-fat-water", nome: "Fenty Skin - Fat Water" }, { nome: "Protetor solar" }],
  noite: [{ nome: "Sabonete facial" }, { nome: "Ácido salicílico" }, { nome: "Hidratante" }],
};

// ---- Grupos e ranking semanal (exemplo) ----
// Ranking por percentual da rotina cumprida na semana: mais justo para quem entrou depois.
export type MembroGrupo = { usuarioId: string; apelido: string; feitos: number; possiveis: number; sequencia: number };
export type Grupo = { id: string; nome: string; membros: MembroGrupo[] };

export const grupos: Grupo[] = [
  {
    id: "pele-mista",
    nome: "Projeto pele mista",
    membros: [
      { usuarioId: "ana", apelido: "Ana P.", feitos: 13, possiveis: 14, sequencia: 21 },
      { usuarioId: "sergio", apelido: "Sergio S.", feitos: 11, possiveis: 14, sequencia: 6 },
      { usuarioId: "brenda", apelido: "Brenda G.", feitos: 6, possiveis: 8, sequencia: 3 },
    ],
  },
];
