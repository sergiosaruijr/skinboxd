// Dados de exemplo enquanto o banco (Supabase) não está conectado.
// A resenha guarda o perfil de pele do autor no dia em que foi escrita,
// porque a pele muda com o tempo (estação, ácido novo, etc.).

export type CategoriaId = "makeup" | "skincare" | "hair" | "perfume";

export type PerfilPele = {
  tipo: "Oleosa" | "Mista" | "Seca" | "Normal";
  sensivel: boolean;
  preocupacoes: string[];
  ativos: string[]; // vazio = não usa ácido
  subtom?: string;
  clima?: string;
};

export type Usuario = { id: string; apelido: string; pele: PerfilPele };

export type Produto = {
  id: string;
  brand: string;
  title: string;
  categoria: CategoriaId;
  imageSrc: string;
  descricao: string[];
};

export type Resenha = {
  id: string;
  produtoId: string;
  autorId: string;
  nota: number;
  texto: string;
  data: string; // ISO, ex.: 2020-01-15
  pele: PerfilPele;
};

export const usuarios: Usuario[] = [
  { id: "ana", apelido: "Ana P.", pele: { tipo: "Oleosa", sensivel: false, preocupacoes: ["Acne"], ativos: [] } },
  { id: "sergio", apelido: "Sergio S.", pele: { tipo: "Mista", sensivel: true, preocupacoes: ["Acne"], ativos: ["Ácido salicílico"] } },
  { id: "brenda", apelido: "Brenda G.", pele: { tipo: "Seca", sensivel: false, preocupacoes: ["Desidratação"], ativos: ["Retinol"] } },
];

// Usuário "logado" de exemplo, usado no filtro "Peles como a minha".
export const usuarioAtual = usuarios[1];

export const produtos: Produto[] = [
  {
    id: "fenty-fat-water",
    brand: "Fenty Skin",
    title: "Fat Water",
    categoria: "skincare",
    imageSrc: "/image/product-skincare2.webp",
    descricao: [
      "O Fat Water Pore-Refining Toner Serum, de Fenty Skin, é um sérum tônico que combina tratamento e tonificação em um único passo, ajudando a refinar a aparência dos poros, uniformizar o tom da pele e proporcionar hidratação sem ressecar.",
      "Com textura encorpada e de rápida absorção, atua suavizando a pele e promovendo um aspecto mais equilibrado, luminoso e revitalizado.",
    ],
  },
  { id: "bt-plush", brand: "Bruna Tavares", title: "BT-PLUSH", categoria: "makeup", imageSrc: "/image/product-makeup.png", descricao: ["Descrição de exemplo até o catálogo real ser cadastrado."] },
  { id: "wella-nutri-enrich", brand: "Wella", title: "Nutri Enrich", categoria: "hair", imageSrc: "/image/product-hair2.png", descricao: ["Descrição de exemplo até o catálogo real ser cadastrado."] },
  { id: "granado-rosa-sublime", brand: "Granado", title: "Rosa Sublime", categoria: "perfume", imageSrc: "/image/product-perfume2.png", descricao: ["Descrição de exemplo até o catálogo real ser cadastrado."] },
];

const pele = (id: string) => usuarios.find((u) => u.id === id)!.pele;

export const resenhas: Resenha[] = [
  { id: "r1", produtoId: "fenty-fat-water", autorId: "ana", nota: 4, texto: "Melhor tônico que já utilizei, só não gostei tanto do cheiro.", data: "2020-01-15", pele: pele("ana") },
  { id: "r2", produtoId: "fenty-fat-water", autorId: "sergio", nota: 4, texto: "Gostei muito, porém pós barba arde um pouco.", data: "2020-07-10", pele: pele("sergio") },
  { id: "r3", produtoId: "fenty-fat-water", autorId: "brenda", nota: 4, texto: "Achei a embalagem e proposta boa, mas não hidratou tanto quanto gostaria, irei testar a outra versão.", data: "2020-12-02", pele: pele("brenda") },
  { id: "r4", produtoId: "bt-plush", autorId: "ana", nota: 5, texto: "Não transfere e dura o dia todo.", data: "2021-03-20", pele: pele("ana") },
];

export function produtosDa(categoria: CategoriaId) {
  return produtos.filter((p) => p.categoria === categoria);
}

export function resenhasDo(produtoId: string) {
  return resenhas.filter((r) => r.produtoId === produtoId);
}

export function mediaNotas(produtoId: string) {
  const rs = resenhasDo(produtoId);
  if (rs.length === 0) return { media: 0, total: 0 };
  return { media: rs.reduce((s, r) => s + r.nota, 0) / rs.length, total: rs.length };
}

// Cada pergunta do perfil tem sua cor, sempre a mesma em todo o app.
export type GrupoTag = "tipo" | "sensibilidade" | "subtom" | "preocupacoes" | "ativos" | "clima";
export const GRUPOS_TAG: Record<GrupoTag, { rotulo: string; classe: string }> = {
  tipo: { rotulo: "Tipo de pele", classe: "bg-[#CC0003] text-white" },
  sensibilidade: { rotulo: "Sensibilidade", classe: "bg-[#A85A5A] text-white" },
  subtom: { rotulo: "Subtom", classe: "bg-[#EBCDBE] text-[#6B3A2A]" },
  preocupacoes: { rotulo: "Cuida de", classe: "bg-[#F6D5D6] text-[#8A1F22]" },
  ativos: { rotulo: "Ativos em uso", classe: "bg-[#A6E7F9] text-[#1F6577]" },
  clima: { rotulo: "Clima", classe: "bg-[#E4E4E4] text-[#2D2D2D]" },
};

export function tagsAgrupadas(p: PerfilPele): { grupo: GrupoTag; itens: string[] }[] {
  const lista: { grupo: GrupoTag; itens: string[] }[] = [
    { grupo: "tipo", itens: [`Pele ${p.tipo.toLowerCase()}`] },
    { grupo: "sensibilidade", itens: [p.sensivel ? "Sensível" : "Não sensível"] },
    { grupo: "subtom", itens: p.subtom ? [`Subtom ${p.subtom.toLowerCase()}`] : [] },
    { grupo: "preocupacoes", itens: p.preocupacoes },
    { grupo: "ativos", itens: p.ativos.length ? p.ativos : ["Sem ácidos"] },
    { grupo: "clima", itens: p.clima ? [`Clima ${p.clima.toLowerCase()}`] : [] },
  ];
  return lista.filter((g) => g.itens.length > 0);
}

// Respostas do cadastro (listas de texto) <-> perfil de pele.
export type RespostasPele = Partial<Record<GrupoTag, string[]>>;
export function perfilDasRespostas(r: RespostasPele): PerfilPele {
  return {
    tipo: (r.tipo?.[0] as PerfilPele["tipo"]) ?? "Normal",
    sensivel: r.sensibilidade?.[0] === "Sensível",
    subtom: r.subtom?.[0],
    preocupacoes: r.preocupacoes ?? [],
    ativos: r.ativos ?? [],
    clima: r.clima?.[0],
  };
}
export function respostasDoPerfil(p: PerfilPele): RespostasPele {
  return {
    tipo: [p.tipo],
    sensibilidade: [p.sensivel ? "Sensível" : "Não sensível"],
    subtom: p.subtom ? [p.subtom] : [],
    preocupacoes: p.preocupacoes,
    ativos: p.ativos,
    clima: p.clima ? [p.clima] : [],
  };
}

export function tagsDaPele(p: PerfilPele): string[] {
  return [
    `Pele ${p.tipo.toLowerCase()}`,
    ...(p.sensivel ? ["Sensível"] : []),
    ...p.preocupacoes,
    p.ativos.length ? "Uso de ácido" : "Não uso ácido",
  ];
}

// "Parecida" = mesmo tipo de pele ou alguma preocupação em comum.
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
export type PassoRotina = { nome: string; produtoId?: string; cor: string };
export const rotinaExemplo: { manha: PassoRotina[]; noite: PassoRotina[] } = {
  manha: [
    { nome: "Sabonete facial", cor: "#D8F3FB" },
    { nome: "Fenty Skin · Fat Water", produtoId: "fenty-fat-water", cor: "#F1E4DF" },
    { nome: "Protetor solar", cor: "#FFF1C9" },
  ],
  noite: [
    { nome: "Sabonete facial", cor: "#D8F3FB" },
    { nome: "Ácido salicílico", cor: "#F3D3D3" },
    { nome: "Hidratante", cor: "#E6E0F5" },
  ],
};

// Semana atual: true = feito, "pausa" = dia de descanso, null = ainda não chegou.
export const semanaExemplo: (true | "pausa" | "hoje" | null)[] = [true, true, true, "pausa", "hoje", null, null];
export const sequenciaExemplo = 7;

// ---- Grupos, ranking semanal e desafio (exemplo) ----
// Ranking pelo percentual da rotina cumprida na semana: mais justo para quem entrou depois.
export type MembroGrupo = { usuarioId: string; apelido: string; feitos: number; possiveis: number; sequencia: number };
export type Grupo = {
  id: string;
  nome: string;
  desafio: { titulo: string; dia: number; total: number };
  adminId: string;
  conviteAtivo: boolean;
  membros: MembroGrupo[]; // em ordem de entrada: o primeiro é o mais antigo
};

// Regras combinadas: até 5 grupos por pessoa; um check-in vale em todos.
// Quem cria é admin; só entra por convite; admin remove, passa a administração e desativa o link;
// qualquer um sai quando quiser; se o admin sai, o membro mais antigo vira admin.
export const LIMITE_GRUPOS = 5;

export const grupos: Grupo[] = [
  {
    id: "pele-mista",
    nome: "Projeto pele mista",
    desafio: { titulo: "30 dias de protetor solar", dia: 12, total: 30 },
    adminId: "ana",
    conviteAtivo: true,
    membros: [
      { usuarioId: "ana", apelido: "Ana P.", feitos: 13, possiveis: 14, sequencia: 21 },
      { usuarioId: "sergio", apelido: "Sergio S.", feitos: 11, possiveis: 14, sequencia: 7 },
      { usuarioId: "brenda", apelido: "Brenda G.", feitos: 6, possiveis: 8, sequencia: 3 },
      { usuarioId: "lu", apelido: "Lu M.", feitos: 9, possiveis: 14, sequencia: 2 },
      { usuarioId: "rafa", apelido: "Rafa T.", feitos: 7, possiveis: 14, sequencia: 1 },
    ],
  },
  {
    id: "trabalho",
    nome: "Firma do glow",
    desafio: { titulo: "Rotina da noite por 21 dias", dia: 5, total: 21 },
    adminId: "sergio",
    conviteAtivo: true,
    membros: [
      { usuarioId: "sergio", apelido: "Sergio S.", feitos: 11, possiveis: 14, sequencia: 7 },
      { usuarioId: "brenda", apelido: "Brenda G.", feitos: 12, possiveis: 14, sequencia: 9 },
      { usuarioId: "caio", apelido: "Caio R.", feitos: 8, possiveis: 14, sequencia: 4 },
      { usuarioId: "nina", apelido: "Nina F.", feitos: 5, possiveis: 14, sequencia: 0 },
    ],
  },
];

export const percentual = (m: MembroGrupo) => Math.round((m.feitos / m.possiveis) * 100);
