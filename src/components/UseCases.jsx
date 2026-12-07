import Reveal from "./Reveal";

const CASES = [
  {
    tag: "Onboarding",
    title: "Entender uma base legada",
    prompt: "Mapeie o fluxo de autenticação deste repositório e documente entradas, sessões e dependências externas.",
    result:
      "O agente lê o repositório, gera um design com o fluxo atual e uma lista de riscos. O time ganha um mapa revisável em vez de um resumo solto no chat.",
    stack: "steering · design.md · contexto do repo",
  },
  {
    tag: "API nova",
    title: "Criar um endpoint com contrato",
    prompt: "Implemente POST /invoices com validação Zod, erros padronizados e testes de integração.",
    result:
      "Requisitos definem status e validações, o design registra o contrato e as tarefas quebram a entrega em passos pequenos com teste em cada etapa.",
    stack: "requirements.md · design.md · tasks.md",
  },
  {
    tag: "Bug",
    title: "Corrigir com critério de regressão",
    prompt: "O total do carrinho ignora cupons expirados. Corrija e garanta que o caso não volte.",
    result:
      "A spec nasce com um critério WHEN/THEN de regressão. O hook de testes roda ao salvar e confirma que a correção não quebrou outros cenários.",
    stack: "spec de bug · hook runCommand",
  },
  {
    tag: "Migração",
    title: "Trocar uma dependência com segurança",
    prompt: "Substitua moment por date-fns sem alterar o comportamento das telas.",
    result:
      "O steering limita a entrada de novas dependências. As tarefas migram módulo por módulo e cada passo aponta para o requisito que precisa continuar funcionando.",
    stack: "steering · tasks incrementais",
  },
  {
    tag: "Documentação",
    title: "Manter docs e ADRs em dia",
    prompt: "Atualize o README e registre a decisão de cache ao alterar o módulo de relatórios.",
    result:
      "O agente atualiza a documentação junto com o código. A decisão técnica fica no repositório e aparece no review, não se perde em uma conversa.",
    stack: "design.md · docs/SPEC.md",
  },
  {
    tag: "Refatoração",
    title: "Separar regra de negócio da borda",
    prompt: "Extraia as regras do handler de pedidos para funções puras e mantenha os testes passando.",
    result:
      "O plano descreve o antes e o depois, lista os arquivos afetados e executa a refatoração em tarefas verificáveis com o mesmo contrato de entrada.",
    stack: "design · tasks · testes",
  },
];

export default function UseCases() {
  return (
    <section className="section" id="exemplos">
      <div className="container">
        <Reveal>
          <div className="section__head">
            <span className="eyebrow">Casos de uso</span>
            <h2>Exemplos para copiar e adaptar</h2>
            <p className="lede">
              Seis situações comuns em qualquer repositório. Repare que o valor não está no prompt
              bonito, mas no plano que o agente produz antes de mexer no código.
            </p>
          </div>
        </Reveal>

        <div className="usecase-grid">
          {CASES.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <article className="usecase">
                <span className="usecase__tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="usecase__prompt">{item.prompt}</p>
                <p className="usecase__result">{item.result}</p>
                <span className="usecase__stack">{item.stack}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
