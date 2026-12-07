import Reveal from "../components/Reveal";
import specUrl from "../../docs/SPEC.md?url";

const DECISIONS = [
  {
    id: "ADR-001",
    title: "Vite + React sem framework de UI",
    text: "A página é pequena e estática. Vite entrega build rápido e React cobre a interatividade dos exemplos. Um design system externo adicionaria peso sem ganho real.",
  },
  {
    id: "ADR-002",
    title: "CSS puro com tokens da marca",
    text: "As cores e a tipografia vivem em variáveis CSS. Isso mantém a identidade GotoBiz em um único lugar e evita dependências de runtime para estilos.",
  },
  {
    id: "ADR-003",
    title: "Rota /docs sem react-router",
    text: "A decisão de rota é feita por window.location.pathname. São duas páginas, então um router completo não se paga. O servidor precisa de fallback para index.html.",
  },
  {
    id: "ADR-004",
    title: "Conteúdo em componentes",
    text: "Textos e exemplos ficam em constantes nos componentes. Não há CMS nem API. A troca de conteúdo é feita por pull request e passa pelo mesmo review do código.",
  },
  {
    id: "ADR-005",
    title: "Fonte Carlito com fallback local",
    text: "Carlito é carregada via Google Fonts e cai para Calibri ou sans-serif. Se a rede falhar, a página continua legível sem mudar o layout de forma relevante.",
  },
  {
    id: "ADR-006",
    title: "Build estático para CDN",
    text: "O resultado do build são arquivos estáticos. O deploy pode ser em S3, CloudFront, Netlify ou qualquer CDN, sem processo Node em produção.",
  },
];

const DOC_LINKS = [
  ["visao-geral", "Visão geral"],
  ["objetivos", "Objetivos"],
  ["stack", "Stack"],
  ["arquitetura", "Arquitetura"],
  ["estrutura", "Estrutura"],
  ["rotas", "Rotas"],
  ["design-system", "Design system"],
  ["decisoes", "Decisões técnicas"],
  ["qualidade", "Qualidade"],
  ["deploy", "Deploy"],
  ["roadmap", "Roadmap"],
];

export default function Docs() {
  return (
    <div className="docs">
      <div className="container">
        <Reveal>
          <header className="docs__head">
            <span className="docs__badge">Spec de desenvolvimento</span>
            <h1>Kiro: documentação técnica</h1>
            <p>
              Esta é a especificação de engenharia da página. O objetivo é servir de contrato para
              desenvolvimento, revisão e automação. Um agente devops pode usar as seções de
              qualidade e deploy como fonte de verdade para validar o projeto.
            </p>
            <div className="docs__meta">
              <span>versão 1.0</span>
              <span>status: ativo</span>
              <span>stack: vite + react</span>
              <span>atualizado em 2026-11</span>
            </div>
          </header>
        </Reveal>

        <div className="docs__layout">
          <aside className="docs__side">
            <p>Nesta página</p>
            <nav className="docs__nav" aria-label="Índice da documentação">
              {DOC_LINKS.map(([id, label]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="docs__body">
            <Reveal>
              <section className="docs__section" id="visao-geral">
                <h2>Visão geral</h2>
                <p>
                  A página apresenta o Kiro como um IDE agêntico e reúne exemplos práticos de uso
                  em um repositório. Ela é independente e educacional, sem vínculo oficial com a
                  AWS.
                </p>
                <p>
                  A entrega é uma aplicação estática de duas páginas: a landing page em{" "}
                  <code>/</code> e a documentação de desenvolvimento em <code>/docs</code>. Não há
                  autenticação, banco de dados nem chamadas de API em runtime.
                </p>
                <div className="callout">
                  <p>
                    <strong>Escopo do produto:</strong> explicar o fluxo spec-driven, mostrar
                    exemplos de uso e publicar a spec de dev para revisão e automação.
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="objetivos">
                <h2>Objetivos e não objetivos</h2>
                <h3>Objetivos</h3>
                <ul>
                  <li>Apresentar o Kiro com linguagem clara e exemplos concretos por cenário.</li>
                  <li>Aplicar a identidade visual GotoBiz de forma consistente em todas as telas.</li>
                  <li>Publicar uma spec de dev navegável em <code>/docs</code>.</li>
                  <li>Manter o build estático, leve e sem dependências de backend.</li>
                  <li>Garantir acessibilidade básica e respeito a <code>prefers-reduced-motion</code>.</li>
                </ul>
                <h3>Não objetivos</h3>
                <ul>
                  <li>Reproduzir a interface oficial do Kiro.</li>
                  <li>Simular o produto ou executar comandos reais no navegador.</li>
                  <li>Ter CMS, painel administrativo ou autenticação.</li>
                  <li>Coletar dados pessoais ou usar analytics de terceiros.</li>
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="stack">
                <h2>Stack técnica</h2>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Camada</th>
                        <th>Tecnologia</th>
                        <th>Motivo</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Build</td>
                        <td>Vite 5</td>
                        <td>Dev server rápido e build estático simples.</td>
                      </tr>
                      <tr>
                        <td>UI</td>
                        <td>React 18</td>
                        <td>Componentes reutilizáveis e estado local para abas.</td>
                      </tr>
                      <tr>
                        <td>Estilo</td>
                        <td>CSS puro</td>
                        <td>Tokens da marca sem dependência de runtime.</td>
                      </tr>
                      <tr>
                        <td>Fonte</td>
                        <td>Carlito</td>
                        <td>Equivalente métrico do Calibri, com fallback local.</td>
                      </tr>
                      <tr>
                        <td>Roteamento</td>
                        <td>Pathname</td>
                        <td>Duas rotas, sem necessidade de router completo.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Não há variáveis de ambiente obrigatórias. O build só precisa de acesso à rede
                  para baixar as dependências do npm.
                </p>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="arquitetura">
                <h2>Arquitetura</h2>
                <p>
                  A aplicação é uma árvore de componentes React montada em <code>src/main.jsx</code>.
                  O componente <code>App</code> decide qual página renderizar com base no pathname.
                  A landing page é composta por seções independentes que recebem dados de constantes
                  locais.
                </p>
                <ul>
                  <li><strong>Shell:</strong> Navbar fixa, main e Footer compartilhados.</li>
                  <li><strong>Landing:</strong> Hero, Features, UseCases, SpecFlow, CodeShowcase, Automation, Workflow, Comparison e CallToAction.</li>
                  <li><strong>Docs:</strong> página isolada com índice lateral e seções de especificação.</li>
                  <li><strong>Animação:</strong> componente Reveal com IntersectionObserver e fallback para movimento reduzido.</li>
                </ul>
                <div className="callout">
                  <p>
                    <strong>Contrato de estado:</strong> o único estado persistente é o pathname. O
                    restante é estado local de UI, como a aba ativa do CodeShowcase.
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="estrutura">
                <h2>Estrutura de pastas</h2>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Caminho</th>
                        <th>Responsabilidade</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>index.html</td>
                        <td>Documento raiz, metadados e carregamento da fonte.</td>
                      </tr>
                      <tr>
                        <td>src/main.jsx</td>
                        <td>Ponto de entrada do React.</td>
                      </tr>
                      <tr>
                        <td>src/App.jsx</td>
                        <td>Seleção de página e composição do shell.</td>
                      </tr>
                      <tr>
                        <td>src/styles.css</td>
                        <td>Tokens, layout, componentes e responsividade.</td>
                      </tr>
                      <tr>
                        <td>src/components</td>
                        <td>Seções da landing e primitivas compartilhadas.</td>
                      </tr>
                      <tr>
                        <td>src/pages/Docs.jsx</td>
                        <td>Página de documentação técnica em /docs.</td>
                      </tr>
                      <tr>
                        <td>docs/SPEC.md</td>
                        <td>Versão em Markdown da spec, para automação.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="rotas">
                <h2>Rotas e navegação</h2>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Rota</th>
                        <th>Conteúdo</th>
                        <th>Observação</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>/</td>
                        <td>Landing page com exemplos e fluxo.</td>
                        <td>Âncoras internas para as seções.</td>
                      </tr>
                      <tr>
                        <td>/docs</td>
                        <td>Spec de desenvolvimento.</td>
                        <td>Requer fallback de SPA no servidor.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Os links de navegação usam caminhos absolutos, como <code>/#exemplos</code>, para
                  funcionar a partir das duas páginas. Não há deep linking além dessas duas rotas.
                </p>
                <div className="callout">
                  <p>
                    <strong>Atenção no deploy:</strong> a rota <code>/docs</code> precisa devolver{" "}
                    <code>index.html</code> com status 200. Sem o fallback, o acesso direto resulta
                    em 404.
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="design-system">
                <h2>Design system</h2>
                <p>
                  A identidade vem de tokens declarados em <code>:root</code>. Nenhum componente
                  deve criar cores fora da lista. A proporção visual busca cerca de 70% de branco e
                  lavanda, 25% de roxo e 5% de laranja.
                </p>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Token</th>
                        <th>Uso</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>--gb-roxo</td>
                        <td>Títulos, links, botão primário, cabeçalho de tabela e KPIs.</td>
                      </tr>
                      <tr>
                        <td>--gb-roxo-claro</td>
                        <td>Hover, estados secundários e ícones de apoio.</td>
                      </tr>
                      <tr>
                        <td>--gb-laranja</td>
                        <td>Acento: linha do header, borda lateral de card, numeração e marcadores.</td>
                      </tr>
                      <tr>
                        <td>--gb-lavanda</td>
                        <td>Cards, callouts, seções alternadas e linhas zebradas.</td>
                      </tr>
                      <tr>
                        <td>--gb-linha</td>
                        <td>Bordas, divisores e linhas de tabela.</td>
                      </tr>
                      <tr>
                        <td>--gb-texto</td>
                        <td>Corpo de texto. Preto puro não é usado.</td>
                      </tr>
                      <tr>
                        <td>--gb-cinza</td>
                        <td>Metadados, legendas, placeholders e rodapé.</td>
                      </tr>
                      <tr>
                        <td>--gb-branco</td>
                        <td>Fundo geral da página.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Tipografia em Carlito, com fallback Calibri e sans-serif. A hierarquia parte do
                  corpo em 1rem: título em 2.2rem, seção em 1.5rem, tabela em 0.9rem e legenda em
                  0.85rem.
                </p>
                <p>
                  Não são permitidos gradientes, sombras coloridas ou variações de tom. Estados de
                  hover usam roxo claro ou lavanda.
                </p>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="decisoes">
                <h2>Decisões técnicas</h2>
                <p>
                  Cada decisão abaixo tem contexto suficiente para ser auditada por outro time ou
                  por um agente. Mudanças devem gerar uma nova decisão, não reescrever o histórico.
                </p>
                <div className="decision-grid">
                  {DECISIONS.map((item) => (
                    <article className="decision" key={item.id}>
                      <span className="decision__id">{item.id}</span>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </article>
                  ))}
                </div>
                <div className="callout">
                  <p>
                    <strong>Consequência conhecida:</strong> a rota por pathname exige configuração
                    de fallback no host. É um custo aceito para evitar uma dependência de router em
                    um projeto de duas páginas.
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="qualidade">
                <h2>Qualidade e critérios de aceite</h2>
                <h3>Comandos</h3>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Comando</th>
                        <th>Resultado esperado</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>npm install</td>
                        <td>Dependências instaladas sem erro.</td>
                      </tr>
                      <tr>
                        <td>npm run dev</td>
                        <td>Servidor local servindo / e /docs.</td>
                      </tr>
                      <tr>
                        <td>npm run build</td>
                        <td>Build concluído em dist sem warnings bloqueantes.</td>
                      </tr>
                      <tr>
                        <td>npm run preview</td>
                        <td>Prévia do build com as duas rotas funcionando.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <h3>Critérios de aceite</h3>
                <ul>
                  <li>A landing carrega em / com todas as seções e âncoras válidas.</li>
                  <li>A página /docs carrega por acesso direto e por link interno.</li>
                  <li>Nenhum texto usa travessão.</li>
                  <li>Somente as cores da paleta aparecem na interface.</li>
                  <li>O layout funciona em 360px, 768px e 1280px de largura.</li>
                  <li>O build de produção não depende de servidor Node.</li>
                  <li>Com movimento reduzido, as animações são desativadas.</li>
                </ul>
                <h3>Checklist de revisão</h3>
                <ol>
                  <li>Rodar o build e abrir a prévia.</li>
                  <li>Conferir as rotas / e /docs, inclusive com recarregamento.</li>
                  <li>Validar contraste de texto e foco visível nos links e botões.</li>
                  <li>Revisar a paleta e a ausência de gradientes.</li>
                  <li>Confirmar que os exemplos e a spec continuam coerentes.</li>
                </ol>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="deploy">
                <h2>Deploy e operação</h2>
                <p>
                  O build gera arquivos estáticos em <code>dist/</code>. A recomendação é publicar
                  em um host com CDN e configurar o fallback de SPA para <code>index.html</code>.
                </p>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Definição</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Artefato</td>
                        <td>Conteúdo de dist/ após npm run build.</td>
                      </tr>
                      <tr>
                        <td>Runtime</td>
                        <td>Apenas arquivos estáticos. Nenhum processo Node em produção.</td>
                      </tr>
                      <tr>
                        <td>Fallback</td>
                        <td>Qualquer rota desconhecida devolve index.html com status 200.</td>
                      </tr>
                      <tr>
                        <td>Cache</td>
                        <td>Assets com hash podem ter cache longo. index.html deve ser revalidado.</td>
                      </tr>
                      <tr>
                        <td>Variáveis</td>
                        <td>Nenhuma obrigatória.</td>
                      </tr>
                      <tr>
                        <td>Saúde</td>
                        <td>Verificação simples por status 200 em / e /docs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="callout">
                  <p>
                    <strong>Para o agente devops:</strong> valide o build, publique o artefato,
                    configure o fallback e teste as duas rotas com recarregamento completo. Um 404
                    em /docs indica fallback ausente.
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section className="docs__section" id="roadmap">
                <h2>Roadmap</h2>
                <ul>
                  <li>Adicionar mais exemplos de uso por tipo de time.</li>
                  <li>Criar testes de fumaça para as rotas no pipeline.</li>
                  <li>Versionar a spec em Markdown junto da página.</li>
                  <li>Revisar acessibilidade com leitor de tela e navegação por teclado.</li>
                  <li>Avaliar um índice de busca dentro de /docs.</li>
                </ul>
                <div className="docs__cta">
                  <p>
                    A spec também existe em Markdown para consumo por automação e agentes.
                  </p>
                  <a className="btn btn--primary btn--sm" href={specUrl} download="SPEC.md">
                    Baixar SPEC.md
                  </a>
                </div>
              </section>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
