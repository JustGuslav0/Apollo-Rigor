// Tokens de cor — resolvidos via CSS variables (ver index.css), para que Light/Dark
// funcionem sem que cada componente precise saber qual tema está ativo.
export const C = {
  bg:         'var(--bg)',
  bgElevated: 'var(--bg-elevated)',
  card:       'var(--card)',
  sidebar:    'var(--sidebar)',
  sidebarText:'var(--sidebar-text)',
  inputBg:    'var(--input-bg)',
  border:     'var(--border)',
  borderSoft: 'var(--border-soft)',
  gold:       'var(--gold)',
  goldDim:    'var(--gold-dim)',
  goldText:   'var(--gold-text)',
  goldStrong: 'var(--gold-strong)',
  text:       'var(--text)',
  textSub:    'var(--text-sub)',
  textMuted:  'var(--text-muted)',
  shadow:     'var(--shadow)',
  fontDisplay:'var(--font-display)',
  fontSans:   'var(--font-sans)',
};

// ── Status de estoque (Módulo 4) ──────────────────────────────
export const STATUS_MAP = {
  'Disponível':   { color: 'var(--status-green-fg)',  bg: 'var(--status-green-bg)',  border: 'var(--status-green-border)' },
  'Alugado':      { color: 'var(--status-orange-fg)', bg: 'var(--status-orange-bg)', border: 'var(--status-orange-border)' },
  'Em Ajuste':    { color: 'var(--status-yellow-fg)', bg: 'var(--status-yellow-bg)', border: 'var(--status-yellow-border)' },
  'Indisponível': { color: 'var(--status-red-fg)',    bg: 'var(--status-red-bg)',    border: 'var(--status-red-border)' },
  'Vendido':      { color: 'var(--status-grey-fg)',   bg: 'var(--status-grey-bg)',   border: 'var(--status-grey-border)' },
  'Misto':        { color: 'var(--status-blue-fg)',   bg: 'var(--status-blue-bg)',   border: 'var(--status-blue-border)' },
};

export const AJUSTE_MAP = {
  'Pendente':   { color: 'var(--status-grey-fg)', bg: 'var(--status-grey-bg)', border: 'var(--status-grey-border)' },
  'Em costura': { color: 'var(--status-blue-fg)', bg: 'var(--status-blue-bg)', border: 'var(--status-blue-border)' },
  'Concluído':  { color: 'var(--status-green-fg)',bg: 'var(--status-green-bg)',border: 'var(--status-green-border)' },
};

export const CONTRATO_MAP = {
  'Rascunho':                      { color: 'var(--status-grey-fg)',  bg: 'var(--status-grey-bg)',  border: 'var(--status-grey-border)' },
  'Aguardando assinatura loja':    { color: 'var(--status-orange-fg)',bg: 'var(--status-orange-bg)',border: 'var(--status-orange-border)' },
  'Aguardando assinatura cliente': { color: 'var(--status-blue-fg)',  bg: 'var(--status-blue-bg)',  border: 'var(--status-blue-border)' },
  'Confirmado':                    { color: 'var(--status-green-fg)', bg: 'var(--status-green-bg)', border: 'var(--status-green-border)' },
};

export const stockInfo = (qtd) => {
  if (qtd === 0) return { color: 'var(--status-red-fg)',    bg: 'var(--status-red-bg)',    border: 'var(--status-red-border)',    label: 'Esgotado' };
  if (qtd <= 2)  return { color: 'var(--status-orange-fg)', bg: 'var(--status-orange-bg)', border: 'var(--status-orange-border)', label: 'Baixo' };
                 return { color: 'var(--status-green-fg)',  bg: 'var(--status-green-bg)',  border: 'var(--status-green-border)',  label: 'Normal' };
};

// ── Catálogo (Módulo 1) ────────────────────────────────────────
export const CATEGORIAS = ['Terno', 'Vestido', 'Sapato', 'Gravata', 'Camisa', 'Acessório'];
export const COLECOES   = ['Clássica', 'Verão 2026', 'Inverno 2026', 'Noivos Premium', 'Black Tie'];
export const TECIDOS    = ['Lã Fria', 'Linho', 'Algodão', 'Poliéster', 'Seda', 'Couro', 'Renda'];
export const LINHAS     = ['Padronizada', 'Premium'];

// ordem de tamanhos para a grade e para a lógica de flexibilidade do ateliê
export const NUMERIC_SIZES = Array.from({ length: 24 }, (_, i) => String(34 + i)); // 34..57
export const LETTER_SIZES  = ['PP', 'P', 'M', 'G', 'GG', 'XG'];
export const TAM_OPTIONS   = [...LETTER_SIZES, ...NUMERIC_SIZES];

export function sizeFamily(tam) {
  return LETTER_SIZES.includes(tam) ? LETTER_SIZES : NUMERIC_SIZES;
}

// tamanhos maiores que `tam`, na mesma família, em ordem crescente de proximidade
export function largerSizes(tam) {
  const fam = sizeFamily(tam);
  const idx = fam.indexOf(tam);
  if (idx === -1) return [];
  return fam.slice(idx + 1);
}

export const fmt     = (v) => Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
export const fmtDate = (d) => d ? new Date(d + 'T12:00:00').toLocaleDateString('pt-BR') : '—';

const UNS = 'https://images.unsplash.com/photo';

// ── Dados iniciais ──────────────────────────────────────────────
// Cada produto é um MODELO/COLEÇÃO único (nome + cor). O estoque por tamanho vive em
// `variantes`: [{ tam, qtd }]. Isso evita cadastrar o mesmo modelo várias vezes — o
// tamanho vira apenas mais uma linha da grade do produto, com sua própria quantidade.
export const PRODUTOS_INIT = [
  { id: 1, nome: 'Terno Oxford Slim',      categoria: 'Terno',   colecao: 'Clássica',       tecido: 'Lã Fria',   cor: 'Azul Marinho', linha: 'Padronizada', aluguel: 180, venda: 850,
    foto: `${UNS}-1507679799987-c73779587ccf?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'PP', qtd: 1 }, { tam: 'P', qtd: 2 }, { tam: 'M', qtd: 4 }, { tam: 'G', qtd: 2 }, { tam: 'GG', qtd: 0 }] },
  { id: 2, nome: 'Smoking Black Tie',       categoria: 'Terno',   colecao: 'Black Tie',      tecido: 'Lã Fria',   cor: 'Preto',         linha: 'Premium',      aluguel: 280, venda: 1200,
    foto: `${UNS}-1598808503746-f34cfaefab78?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'P', qtd: 1 }, { tam: 'M', qtd: 2 }, { tam: 'G', qtd: 2 }, { tam: 'GG', qtd: 1 }] },
  { id: 3, nome: 'Terno Casamento Marfim',  categoria: 'Terno',   colecao: 'Noivos Premium', tecido: 'Linho',     cor: 'Off-White',     linha: 'Premium',      aluguel: 220, venda: 1100,
    foto: `${UNS}-1583864697784-a0efc8379f70?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'PP', qtd: 5 }, { tam: 'P', qtd: 3 }, { tam: 'M', qtd: 3 }] },
  { id: 4, nome: 'Terno Cinza Oxford',      categoria: 'Terno',   colecao: 'Clássica',       tecido: 'Lã Fria',   cor: 'Cinza Claro',   linha: 'Padronizada', aluguel: 160, venda: 780,
    foto: `${UNS}-1617127365659-c47fa864d8bc?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'P', qtd: 0 }, { tam: 'M', qtd: 1 }, { tam: 'G', qtd: 0 }] },
  { id: 5, nome: 'Conjunto Padrinho Royal', categoria: 'Terno',   colecao: 'Noivos Premium', tecido: 'Lã Fria',   cor: 'Azul Royal',    linha: 'Padronizada', aluguel: 150, venda: 680,
    foto: `${UNS}-1626497764746-6dc36546b388?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'P', qtd: 1 }, { tam: 'M', qtd: 1 }, { tam: 'G', qtd: 3 }, { tam: 'GG', qtd: 1 }] },
  { id: 6, nome: 'Terno Palazzo Classic',   categoria: 'Terno',   colecao: 'Clássica',       tecido: 'Poliéster', cor: 'Preto',         linha: 'Padronizada', aluguel: 200, venda: 950,
    foto: `${UNS}-1593030761757-71fae45fa0e7?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'P', qtd: 2 }, { tam: 'M', qtd: 3 }, { tam: 'G', qtd: 1 }] },
  { id: 7, nome: 'Vestido Madrinha Ilhéu',  categoria: 'Vestido', colecao: 'Verão 2026',     tecido: 'Seda',      cor: 'Verde Sálvia',  linha: 'Premium',      aluguel: 240, venda: 980,
    foto: `${UNS}-1595777457583-95e059d581b8?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'PP', qtd: 1 }, { tam: 'P', qtd: 2 }, { tam: 'M', qtd: 1 }] },
  { id: 8, nome: 'Sapato Social Verniz',    categoria: 'Sapato',  colecao: 'Black Tie',      tecido: 'Couro',     cor: 'Preto',         linha: 'Premium',      aluguel: 60,  venda: 420,
    foto: `${UNS}-1614252369475-531eba835eb1?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: '39', qtd: 2 }, { tam: '40', qtd: 3 }, { tam: '41', qtd: 4 }, { tam: '42', qtd: 2 }] },
  { id: 9, nome: 'Gravata Seda Bordô',      categoria: 'Gravata', colecao: 'Clássica',       tecido: 'Seda',      cor: 'Bordô',         linha: 'Padronizada', aluguel: 25,  venda: 120,
    foto: `${UNS}-1624378439575-d8705ad7ae80?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: 'Único', qtd: 8 }] },
  { id: 10, nome: 'Camisa Social Verde',    categoria: 'Camisa',  colecao: 'Clássica',       tecido: 'Algodão',   cor: 'Verde',         linha: 'Padronizada', aluguel: 45,  venda: 220,
    foto: `${UNS}-1596755094514-f87e34085b2c?w=480&h=640&fit=crop&q=80`,
    variantes: [{ tam: '43', qtd: 3 }, { tam: '44', qtd: 2 }, { tam: '45', qtd: 0 }, { tam: '46', qtd: 1 }, { tam: '47', qtd: 2 }] },
];

// tipo: 'venda' | 'locacao_avulsa' | 'locacao_padronizada'
// referência ao item alugado/vendido agora é (produtoId, tam) — não mais um id de linha por tamanho.
export const TRANS_INIT = [
  {
    id: 1, tipo: 'locacao_avulsa', produtoId: 2, tamPedido: 'G', tamEntregue: 'G',
    cliente: 'Carlos Eduardo Mello', tel: '(11) 98765-4321', documento: '123.456.789-00',
    retirada: '2026-08-14', devolucao: '2026-08-22', valor: 280,
    data: '2026-08-05', devolvido: false, avarias: '',
    contrato: 'Confirmado', noivos: '', dataEvento: '', integrantes: [],
  },
  {
    id: 2, tipo: 'venda', produtoId: 5, tamPedido: 'G', tamEntregue: 'G',
    cliente: 'João Paulo Ferreira', tel: '(11) 91234-5678', documento: '987.654.321-00',
    retirada: null, devolucao: null, valor: 680,
    data: '2026-07-28', devolvido: null, avarias: '',
    contrato: 'Confirmado', noivos: '', dataEvento: '', integrantes: [],
  },
  {
    id: 3, tipo: 'locacao_avulsa', produtoId: 1, tamPedido: 'M', tamEntregue: 'M',
    cliente: 'Rafael Augusto Lima', tel: '(11) 99876-5432', documento: '111.222.333-44',
    retirada: '2026-07-20', devolucao: '2026-07-27', valor: 180,
    data: '2026-07-18', devolvido: true, avarias: 'Nenhuma avaria identificada.',
    contrato: 'Confirmado', noivos: '', dataEvento: '', integrantes: [],
  },
  {
    id: 4, tipo: 'locacao_padronizada', produtoId: null, tamPedido: '', tamEntregue: '',
    cliente: 'Cerimonial Silva & Andrade', tel: '(11) 93333-2222', documento: '',
    retirada: '2026-09-10', devolucao: '2026-09-16', valor: 1350,
    data: '2026-08-01', devolvido: false, avarias: '',
    contrato: 'Aguardando assinatura cliente',
    noivos: 'Marcos Silva & Ana Andrade', dataEvento: '2026-09-13',
    integrantes: [
      { nome: 'Marcos Silva',  documento: '222.333.444-55', produtoId: 3, tam: 'PP', papel: 'Noivo',    tamEntregue: 'PP', devolvido: false, avarias: '' },
      { nome: 'Pedro Andrade', documento: '333.444.555-66', produtoId: 5, tam: 'G',  papel: 'Padrinho', tamEntregue: 'G',  devolvido: false, avarias: '' },
      { nome: 'Sr. Andrade',   documento: '444.555.666-77', produtoId: 6, tam: 'M',  papel: 'Pai',      tamEntregue: 'M',  devolvido: false, avarias: '' },
    ],
  },
];

// status: 'Pendente' | 'Em costura' | 'Concluído'
export const AJUSTES_INIT = [
  { id: 1, produtoId: 4, transId: null, desc: 'Ajuste na cintura e bainha das calças', tamOriginal: 'M', tamEntregue: 'M', entrega: '2026-08-20', status: 'Em costura' },
];
