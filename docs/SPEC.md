# Spec de Desenvolvimento: Kiro

Versão: 1.0
Status: ativo
Stack: Vite 5 + React 18 + CSS puro
Atualizado em: 2026-11

## 1. Visão geral

Esta é a especificação de engenharia da página Kiro. O projeto é uma aplicação estática com duas rotas:

- `/`: landing page com apresentação, exemplos de uso e fluxo spec-driven.
- `/docs`: documentação técnica navegável.

Não há autenticação, banco de dados, CMS ou chamadas de API em runtime. O conteúdo vive em constantes nos componentes e é alterado por pull request.

## 2. Objetivos

- Apresentar o Kiro com linguagem clara e exemplos concretos por cenário.
- Aplicar a identidade visual GotoBiz em todas as telas.
- Publicar a spec de dev em `/docs`.
- Manter build estático, leve e sem backend.
- Garantir acessibilidade básica e suporte a `prefers-reduced-motion`.

### Não objetivos

- Reproduzir a interface oficial do Kiro.
- Simular o produto ou executar comandos reais no navegador.
- Ter CMS, painel administrativo ou autenticação.
- Coletar dados pessoais ou usar analytics de terceiros.

## 3. Stack técnica

| Camada | Tecnologia | Motivo |
| --- | --- | --- |
| Build | Vite 5 | Dev server rápido e build estático simples. |
| UI | React 18 | Componentes reutilizáveis e estado local para abas. |
| Estilo | CSS puro | Tokens da marca sem dependência de runtime. |
| Fonte | Carlito | Equivalente métrico do Calibri, com fallback local. |
| Roteamento | Pathname | Duas rotas, sem necessidade de router completo. |

Não há variáveis de ambiente obrigatórias.

## 4. Arquitetura

- `src/main.jsx`: ponto de entrada do React.
- `src/App.jsx`: decide a página pelo pathname e compõe o shell.
- `src/components`: seções da landing e primitivas compartilhadas.
- `src/pages/Docs.jsx`: página de documentação técnica.
- `src/styles.css`: tokens, layout, componentes e responsividade.

A landing é composta por Hero, Features, UseCases, SpecFlow, CodeShowcase, Automation, Workflow, Comparison e CallToAction. O único estado persistente é o pathname. O restante é estado local de UI.

## 5. Estrutura de pastas

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Documento raiz, metadados e carregamento da fonte. |
| `src/main.jsx` | Ponto de entrada do React. |
| `src/App.jsx` | Seleção de página e composição do shell. |
| `src/styles.css` | Tokens, layout, componentes e responsividade. |
| `src/components` | Seções da landing e componentes compartilhados. |
| `src/pages/Docs.jsx` | Página de documentação em `/docs`. |
| `docs/SPEC.md` | Esta especificação, para revisão e automação. |

## 6. Rotas

| Rota | Conteúdo | Observação |
| --- | --- | --- |
| `/` | Landing page com exemplos e fluxo. | Âncoras internas para as seções. |
| `/docs` | Spec de desenvolvimento. | Requer fallback de SPA no servidor. |

Os links de navegação usam caminhos absolutos, como `/#exemplos`, para funcionar nas duas páginas.

## 7. Design system

### Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--gb-roxo` | `#5E1FAB` | Títulos, links, botão primário, cabeçalho de tabela e KPIs. |
| `--gb-roxo-claro` | `#B48CE8` | Hover, estados secundários e ícones de apoio. |
| `--gb-laranja` | `#FF7300` | Acento: linha do header, borda lateral de card e marcadores. |
| `--gb-lavanda` | `#F5F0FC` | Cards, callouts, seções alternadas e linhas zebradas. |
| `--gb-linha` | `#E2D6F5` | Bordas, divisores e linhas de tabela. |
| `--gb-texto` | `#4A4A4A` | Corpo de texto. Preto puro não é usado. |
| `--gb-cinza` | `#8A8A8A` | Metadados, legendas, placeholders e rodapé. |
| `--gb-branco` | `#FFFFFF` | Fundo geral da página. |

Status: `#2E9C8F` (ótimo), `#7CC3B9` (bom), `#FFA526` (atenção), `#FF7300` (alerta) e `#D9534F` (crítico). Usar apenas para indicar estado.

### Regras

- Proporção aproximada: 70% branco e lavanda, 25% roxo, 5% laranja.
- Sem gradientes, sombras coloridas ou tons fora da lista.
- Hover usa roxo claro ou lavanda.
- Laranja e cinza não são usados em texto pequeno de leitura.
- Cores de status nunca são decoração.
- Textos não usam travessão.

### Tipografia

Carlito, com fallback Calibri e sans-serif. Hierarquia a partir do corpo em 1rem:

- Título: 2.2rem
- Seção: 1.5rem
- Corpo: 1rem
- Tabela: 0.9rem
- Legenda: 0.85rem

## 8. Decisões técnicas

### ADR-001: Vite + React sem framework de UI

A página é pequena e estática. Vite entrega build rápido e React cobre a interatividade dos exemplos. Um design system externo adicionaria peso sem ganho real.

### ADR-002: CSS puro com tokens da marca

As cores e a tipografia vivem em variáveis CSS. Isso mantém a identidade em um único lugar e evita dependências de runtime para estilos.

### ADR-003: Rota /docs sem react-router

A decisão de rota é feita por `window.location.pathname`. São duas páginas, então um router completo não se paga. O servidor precisa de fallback para `index.html`.

### ADR-004: Conteúdo em componentes

Textos e exemplos ficam em constantes nos componentes. A troca de conteúdo é feita por pull request e passa pelo mesmo review do código.

### ADR-005: Fonte Carlito com fallback local

Carlito é carregada via Google Fonts e cai para Calibri ou sans-serif. Se a rede falhar, a página continua legível.

### ADR-006: Build estático para CDN

O resultado do build são arquivos estáticos. O deploy pode ser em S3, CloudFront, Netlify ou qualquer CDN, sem processo Node em produção.

### Consequência conhecida

A rota por pathname exige configuração de fallback no host. É um custo aceito para evitar uma dependência de router em um projeto de duas páginas.

## 9. Qualidade

### Comandos

| Comando | Resultado esperado |
| --- | --- |
| `npm install` | Dependências instaladas sem erro. |
| `npm run dev` | Servidor local servindo `/` e `/docs`. |
| `npm run build` | Build concluído em `dist` sem warnings bloqueantes. |
| `npm run preview` | Prévia do build com as duas rotas funcionando. |

### Critérios de aceite

- A landing carrega em `/` com todas as seções e âncoras válidas.
- A página `/docs` carrega por acesso direto e por link interno.
- Nenhum texto usa travessão.
- Somente as cores da paleta aparecem na interface.
- O layout funciona em 360px, 768px e 1280px de largura.
- O build de produção não depende de servidor Node.
- Com movimento reduzido, as animações são desativadas.

### Checklist de revisão

1. Rodar o build e abrir a prévia.
2. Conferir as rotas `/` e `/docs`, inclusive com recarregamento.
3. Validar contraste de texto e foco visível nos links e botões.
4. Revisar a paleta e a ausência de gradientes.
5. Confirmar que os exemplos e a spec continuam coerentes.

## 10. Deploy e operação

O build gera arquivos estáticos em `dist/`. A recomendação é publicar em um host com CDN e configurar fallback de SPA para `index.html`.

| Item | Definição |
| --- | --- |
| Artefato | Conteúdo de `dist/` após `npm run build`. |
| Runtime | Apenas arquivos estáticos. Nenhum processo Node em produção. |
| Fallback | Qualquer rota desconhecida devolve `index.html` com status 200. |
| Cache | Assets com hash podem ter cache longo. `index.html` deve ser revalidado. |
| Variáveis | Nenhuma obrigatória. |
| Saúde | Verificação simples por status 200 em `/` e `/docs`. |

Para o agente devops: valide o build, publique o artefato, configure o fallback e teste as duas rotas com recarregamento completo. Um 404 em `/docs` indica fallback ausente.

## 11. Roadmap

- Adicionar mais exemplos de uso por tipo de time.
- Criar testes de fumaça para as rotas no pipeline.
- Versionar a spec em Markdown junto da página.
- Revisar acessibilidade com leitor de tela e navegação por teclado.
- Avaliar um índice de busca dentro de `/docs`.
