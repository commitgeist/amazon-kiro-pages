import Icon from "./Icon";
import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: "doc",
    title: "Specs como contrato",
    text: "Requisitos, design e tarefas viram arquivos versionados. O agente segue o plano e o time revisa o plano, não só o diff.",
    tag: ".kiro/specs",
  },
  {
    icon: "bolt",
    title: "Agent hooks",
    text: "Automações disparadas por eventos do editor. Salvou um arquivo, o agente revisa, roda testes ou atualiza a documentação.",
    tag: "eventos",
  },
  {
    icon: "compass",
    title: "Steering files",
    text: "Ensine padrões, stack e limites do projeto uma vez. Todo prompt passa a nascer com o contexto certo.",
    tag: ".kiro/steering",
  },
  {
    icon: "shield",
    title: "Autopilot e Supervised",
    text: "Deixe o agente executar de ponta a ponta ou aprove cada passo. O nível de controle fica com você.",
    tag: "modos",
  },
  {
    icon: "search",
    title: "Contexto do repositório",
    text: "O chat entende a base inteira: imports, convenções, testes e dependências antes de propor mudanças.",
    tag: "repo-aware",
  },
  {
    icon: "cloud",
    title: "Nascido na AWS",
    text: "Integração com Bedrock, MCP e serviços da AWS, sem colar contexto externo a cada mensagem.",
    tag: "bedrock",
  },
];

export default function Features() {
  return (
    <section className="section" id="recursos">
      <div className="container">
        <Reveal>
          <div className="section__head section__head--center">
            <span className="eyebrow">O que muda na prática</span>
            <h2>Um IDE que pensa em sistema, não em snippets</h2>
            <p className="lede">
              O Kiro combina edição de código com um agente que planeja, documenta e executa. Cada
              recurso existe para reduzir retrabalho e alucinação de escopo.
            </p>
          </div>
        </Reveal>

        <div className="feature-grid">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <article className="feature">
                <div className="feature__icon">
                  <Icon name={feature.icon} size={21} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <span className="feature__tag">{feature.tag}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
