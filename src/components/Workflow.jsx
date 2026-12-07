import Reveal from "./Reveal";

const STEPS = [
  {
    number: "1",
    title: "Descreva",
    text: "Explique a feature em linguagem natural, no chat ou direto no editor.",
  },
  {
    number: "2",
    title: "Revise os requisitos",
    text: "Ajuste user stories e critérios de aceite antes de qualquer código.",
  },
  {
    number: "3",
    title: "Valide o design",
    text: "Confirme arquitetura e trade-offs com o time e registre as decisões.",
  },
  {
    number: "4",
    title: "Execute as tarefas",
    text: "O agente implementa tarefa por tarefa, marcando o progresso na spec.",
  },
  {
    number: "5",
    title: "Revise o diff",
    text: "Cada mudança chega rastreável, com testes e contexto para o review.",
  },
];

export default function Workflow() {
  return (
    <section className="section section--tint" id="fluxo">
      <div className="container">
        <Reveal>
          <div className="section__head section__head--center">
            <span className="eyebrow">Na prática</span>
            <h2>O ciclo de desenvolvimento com Kiro</h2>
            <p className="lede">
              Você continua no controle das decisões. O agente cuida do trabalho mecânico de
              planejar, implementar e manter a documentação em dia.
            </p>
          </div>
        </Reveal>

        <div className="flow">
          {STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 70}>
              <div className="flow__step">
                <span className="flow__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
