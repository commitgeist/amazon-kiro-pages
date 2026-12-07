import Icon from "./Icon";
import Reveal from "./Reveal";

const SPECS = [
  { label: "requirements", detail: "6 critérios EARS", tone: "violet" },
  { label: "design", detail: "3 decisões registradas", tone: "cyan" },
  { label: "tasks", detail: "6 tarefas rastreáveis", tone: "orange" },
];

const HIGHLIGHTS = [
  "Requisitos versionados no Git",
  "Exemplos reais por cenário",
  "Automação por eventos do editor",
];

export default function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal>
            <span className="hero__badge">
              <span className="hero__badge-dot" />
              Guia prático do Kiro
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1>
              Planeje antes de gerar código, com <span className="hero__highlight">contexto que não se perde</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero__lede">
              O Kiro transforma pedidos em requisitos, arquitetura e tarefas antes da primeira linha
              de código. Aqui você encontra o fluxo explicado e exemplos concretos para aplicar no
              seu repositório.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#exemplos">
                Ver exemplos de uso
                <Icon name="arrow" size={16} />
              </a>
              <a className="btn btn--ghost" href="#specs">
                Entender o fluxo
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="hero__checks">
              {HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <span className="check-dot">
                    <Icon name="check" size={12} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={180} className="hero__visual">
          <div className="terminal">
            <div className="terminal__bar">
              <div className="dots">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
              <span className="terminal__title">kiro · ~/projeto</span>
            </div>

            <div className="terminal__body">
              <p className="term-line">
                <span className="term-prompt">❯</span> Criar sistema de upload de fotos com
                miniaturas
              </p>
              <p className="term-line term-line--muted">analisando repositório e steering ...</p>

              {SPECS.map((spec) => (
                <p className="term-line term-line--spec" key={spec.label}>
                  <span className={`term-chip term-chip--${spec.tone}`}>◆ {spec.label}</span>
                  <span className="term-detail">{spec.detail}</span>
                </p>
              ))}

              <p className="term-line term-line--run">
                <span className="term-caret">▍</span> Executando tarefa 2 de 6 · PhotoUploader
              </p>

              <div className="terminal__progress">
                <span />
              </div>

              <p className="terminal__hint">
                <span>Autopilot ativo</span>
                <span>Claude via Bedrock</span>
              </p>
            </div>
          </div>

          <div className="floating-chip floating-chip--one">spec-driven</div>
          <div className="floating-chip floating-chip--two">agent hooks</div>
        </Reveal>
      </div>

      <div className="container">
        <Reveal delay={120}>
          <div className="stats">
            <div className="stat">
              <strong>3</strong>
              <span>artefatos por spec</span>
            </div>
            <div className="stat">
              <strong>6</strong>
              <span>cenários de uso nesta página</span>
            </div>
            <div className="stat">
              <strong>100%</strong>
              <span>versionado no repositório</span>
            </div>
            <div className="stat">
              <strong>2</strong>
              <span>modos de execução</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
