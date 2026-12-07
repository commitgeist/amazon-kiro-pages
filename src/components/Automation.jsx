import CodeBlock from "./CodeBlock";
import Icon from "./Icon";
import Reveal from "./Reveal";

const HOOK_CODE = `{
  "name": "Testes ao salvar",
  "version": "1",
  "when": {
    "type": "fileSaved",
    "patterns": ["src/**/*.test.ts"]
  },
  "then": {
    "type": "runCommand",
    "command": "npm test -- --run"
  }
}`;

const STEERING_CODE = `# .kiro/steering/api.md

## Contratos
- Toda rota nova precisa de schema Zod.
- Respostas de erro: { code, message, details }.
- Nunca retornar stack traces em produção.

## Estilo
- Funções puras primeiro, efeitos nas bordas.
- Comentários apenas para decisões não óbvias.

## Testes
- Um teste de integração por rota.
- Cobertura mínima de 80% no domínio.`;

export default function Automation() {
  return (
    <section className="section" id="automacao">
      <div className="container">
        <Reveal>
          <div className="section__head">
            <span className="eyebrow">Automação com contexto</span>
            <h2>O agente não espera você lembrar</h2>
            <p className="lede">
              Hooks reagem a eventos do editor. Steering mantém o padrão do time vivo em cada
              interação. Juntos, eliminam o ritual de repetir instruções a cada prompt.
            </p>
          </div>
        </Reveal>

        <div className="automation-grid">
          <Reveal delay={60}>
            <article className="automation-card">
              <div className="automation-card__head">
                <div className="feature__icon">
                  <Icon name="bolt" size={22} />
                </div>
                <div>
                  <h3>Agent hooks</h3>
                  <p>Quando um arquivo é salvo, criado ou removido, o agente entra em ação.</p>
                </div>
              </div>
              <CodeBlock code={HOOK_CODE} name="testes.kiro.hook" />
              <ul className="automation-card__list">
                <li>Disparo por evento, não por lembrança</li>
                <li>Ações de agente ou comandos de terminal</li>
                <li>Configuração versionada no projeto</li>
              </ul>
            </article>
          </Reveal>

          <Reveal delay={140}>
            <article className="automation-card">
              <div className="automation-card__head">
                <div className="feature__icon">
                  <Icon name="compass" size={22} />
                </div>
                <div>
                  <h3>Steering files</h3>
                  <p>Regras, padrões e limites que acompanham o agente em todas as tarefas.</p>
                </div>
              </div>
              <CodeBlock code={STEERING_CODE} name="steering/api.md" />
              <ul className="automation-card__list">
                <li>Inclusão sempre, por padrão de arquivo ou manual</li>
                <li>Ideal para convenções e decisões de arquitetura</li>
                <li>Contexto compartilhado por todo o time</li>
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
