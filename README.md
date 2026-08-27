# Apollo Rigor — Sistema de Gestão

Sistema React + Vite de gestão de estoque, locação e ateliê para a Apollo Rigor
(https://www.apollorigor.com.br), com identidade visual própria (Light & Dark) e 6 módulos
integrados.

## Novidades desta versão

- **Modo Claro / Escuro** — alternador global no cabeçalho, persistido em `localStorage`
  via Context API (`src/ThemeContext.jsx`). O tema claro usa a paleta da própria Apollo
  Rigor (preto acinzentado, creme quente e dourado); o escuro é uma variação premium da
  mesma identidade — nenhuma cor é redefinida por componente, tudo vem de variáveis CSS
  em `src/index.css`.
- **Tipografia** — Playfair Display (serifada) para títulos e nomes de modelo, Inter
  (sem serifa) para dados, tabelas e formulários.
- **Estoque por grade de tamanhos** — um modelo (nome + cor) é cadastrado **uma única vez**
  e guarda um array `variantes: [{ tam, qtd }]`. Alterar a quantidade de um tamanho não
  duplica o cadastro; é só mais uma linha da grade. Toda a lógica de disponibilidade,
  aluguel, venda e ajustes passou a operar por `(produtoId, tamanho)`.
- **Estoque redesenhado (`Estoque.jsx`)** — visão em cards espaçados ou tabela, com filtros
  ágeis (categoria, coleção, status, busca por nome/cor). Nada de formulário sempre aberto:
  edição, grade de tamanhos e exclusão só aparecem ao clicar no modelo, em um painel lateral
  (Drawer) com transição suave — a tela principal fica limpa e focada em consulta.
- **Sem marca d'água de geração por IA** — removida do rodapé; o rodapé agora só traz um
  toque de marca discreto.

## Módulos

1. Catálogo & Estoque — cadastro por modelo/coleção + grade de tamanhos com contadores de
   total, disponível, alugado e em ajuste em tempo real, coloridos (verde/laranja/amarelo/
   vermelho).
2. Vendas e Locações — Venda Avulsa, Locação Avulsa e Locação Padronizada (noivos,
   padrinhos, pais), com checagem obrigatória de disponibilidade no Anuário antes de gerar
   o contrato, e fluxo de assinatura (loja assina → cliente é notificado para assinar).
3. Anuário — agenda em visualização diária, semanal e mensal.
4. Ateliê — painel Pendente / Em costura / Concluído + devoluções com campo de avarias. A
   flexibilidade de tamanho é automática: se o tamanho pedido está esgotado mas há um maior
   disponível na grade do mesmo modelo, a locação é liberada e o item some diretamente para
   o ateliê.
5. Dashboard — métricas gerais, faturamento total, últimas transações e próximos eventos.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente http://localhost:5173).

Build de produção:

```bash
npm run build
npm run preview
```

## Observações

- Dados em memória (React state) — recarregar a página volta aos dados de exemplo em
  `src/constants.js`. Próximo passo natural para produção: um backend com banco de dados.
- Lógica de negócio centralizada em `src/logic.js` (disponibilidade por tamanho, status de
  estoque, flexibilidade de grade).
- Tokens de tema em `src/index.css` (`:root`/`[data-theme='light']` e `[data-theme='dark']`);
  os componentes consomem `C.*` de `src/constants.js`, que apenas referenciam essas variáveis.
