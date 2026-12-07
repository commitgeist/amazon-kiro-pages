import Icon from "./Icon";
import Reveal from "./Reveal";

const STEPS = [
  {
    number: "01",
    icon: "doc",
    title: "Requisitos",
    subtitle: "O quê e por quê",
    text: "O agente converte o pedido em user stories e critérios de aceite no formato EARS: testáveis e sem ambiguidade.",
    items: [
      "User stories com escopo explícito",
      "Critérios WHEN / IF / THEN",
      "Revisão de produto antes do código",
    ],
    file: "requirements.md",
  },
  {
    number: "02",
    icon: "layers",
    title: "Design",
    subtitle: "Como fazer",
    text: "Arquitetura, componentes, contratos e trade-offs documentados antes da implementação começar.",
    items: [
      "Componentes e responsabilidades",
      "Decisões e alternativas descartadas",
      "Integrações e fluxos de dados",
    ],
    file: "design.md",
  },
  {
    number: "03",
    icon: "check",
    title: "Tarefas",
    subtitle: "Em que ordem",
    text: "Um checklist executável, com cada tarefa ligada a um requisito e a uma parte do design.",
    items: [
      "Passos pequenos e verificáveis",
      "Rastreabilidade de requisito para tarefa",
      "Progresso visível no repositório",
    ],
    file: "tasks.md",
  },
];

export default function SpecFlow() {
  return (
    <section className="section" id="specs">
      <div className="container">
        <Reveal>
          <div className="section__head">
            <span className="eyebrow">Spec-driven development</span>
            <h2>Antes do código, o acordo</h2>
            <p className="lede">
              Uma spec do Kiro vive em <code className="inline-code">.kiro/specs/</code> e evolui como
              qualquer outro artefato do projeto. Você aprova o plano; o agente implementa o plano.
            </p>
          </div>
        </Reveal>

        <div className="spec-flow">
          {STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <article className="spec-card">
                <div className="spec-card__top">
                  <span className="spec-card__number">{step.number}</span>
                  <div className="spec-card__icon">
                    <Icon name={step.icon} size={19} />
                  </div>
                </div>
                <h3>{step.title}</h3>
                <span className="spec-card__subtitle">{step.subtitle}</span>
                <p>{step.text}</p>
                <ul>
                  {step.items.map((item) => (
                    <li key={item}>
                      <span className="check-dot">
                        <Icon name="check" size={11} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="spec-card__file">{step.file}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
