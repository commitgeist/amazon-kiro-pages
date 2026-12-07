import Icon from "./Icon";
import Reveal from "./Reveal";

export default function CallToAction() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="cta">
            <span className="eyebrow eyebrow--center">Comece agora</span>
            <h2>Pronto para codar com intenção?</h2>
            <p className="lede">
              Instale o Kiro, descreva a primeira feature e veja requisitos, design e tarefas
              nascerem antes do primeiro commit.
            </p>
            <div className="cta__actions">
              <a className="btn btn--primary" href="/docs">
                Abrir docs do dev
                <Icon name="arrow" size={16} />
              </a>
              <a className="btn btn--ghost" href="https://kiro.dev" target="_blank" rel="noreferrer">
                Conhecer o Kiro
              </a>
            </div>
            <p className="cta__note">Disponível para macOS, Windows e Linux.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
