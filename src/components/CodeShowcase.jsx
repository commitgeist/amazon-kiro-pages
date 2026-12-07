import { useState } from "react";
import CodeBlock from "./CodeBlock";
import Reveal from "./Reveal";

const TABS = [
  {
    id: "requirements",
    label: "requirements.md",
    code: `# Requirement 1: Upload de fotos

**User Story:** Como pessoa usuária, quero enviar fotos
para o meu perfil, para que meu perfil fique completo.

## Acceptance Criteria

1. WHEN uma foto for selecionada THEN o sistema SHALL
   validar formato JPG, PNG ou WebP.
2. IF o arquivo exceder 5 MB THEN o sistema SHALL
   exibir uma mensagem de erro clara.
3. WHEN o upload terminar THEN o sistema SHALL
   atualizar a miniatura em até 1 segundo.`,
  },
  {
    id: "design",
    label: "design.md",
    code: `# Design: Upload de fotos

## Visão geral
Upload direto para o S3 via URL pré-assinada,
processamento assíncrono com Lambda.

## Componentes
- PhotoUploader  → UI e validação no cliente
- signedUrl      → rota POST /photos/sign
- ThumbnailJob   → fila SQS + Lambda + Sharp

## Decisões
- Não proxyar arquivos pela API (custo e escala)
- Limite de 5 MB validado no cliente e no servidor
- Eventos de domínio: photo.uploaded, photo.rejected`,
  },
  {
    id: "tasks",
    label: "tasks.md",
    code: `# Tarefas

- [x] 1. Criar rota POST /photos/sign
- [x] 2. Implementar PhotoUploader com validação
- [ ] 3. Configurar bucket S3 e política CORS
- [ ] 4. Criar Lambda de geração de miniaturas
- [ ] 5. Publicar eventos photo.uploaded
- [ ] 6. Escrever testes E2E do fluxo

_Referências: Requirement 1 · Design §Componentes_`,
  },
  {
    id: "hook",
    label: "revisar.kiro.hook",
    code: `{
  "name": "Revisar ao salvar",
  "version": "1",
  "when": {
    "type": "fileSaved",
    "patterns": ["src/**/*.ts", "src/**/*.tsx"]
  },
  "then": {
    "type": "askAgent",
    "prompt": "Revise o arquivo salvo seguindo o steering e aponte riscos."
  }
}`,
  },
  {
    id: "steering",
    label: "steering/stack.md",
    code: `# Padrões do projeto

- TypeScript estrito, sem any implícito.
- Componentes funcionais e hooks.
- Testes com Vitest e Testing Library.
- Erros de API no formato { code, message }.
- Nunca logar dados pessoais.

# Fora de escopo

- Novas dependências sem aprovação no design.`,
  },
];

export default function CodeShowcase() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((item) => item.id === active) || TABS[0];

  return (
    <section className="section section--code" id="codigo">
      <div className="container">
        <Reveal>
          <div className="section__head section__head--center">
            <span className="eyebrow">No repositório</span>
            <h2>A spec é código. O contexto também.</h2>
            <p className="lede">
              Nada de configuração escondida em um chat que desaparece. Specs, hooks e steering são
              arquivos que entram no code review como todo o resto.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="code-shell">
            <div className="tabs" role="tablist" aria-label="Arquivos de exemplo">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === active}
                  className={`tab ${item.id === active ? "tab--active" : ""}`}
                  onClick={() => setActive(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <CodeBlock code={tab.code} name={tab.label} />

            <p className="code-shell__foot">
              Exemplo ilustrativo de um fluxo de upload de fotos. São os mesmos artefatos que o
              agente lê e atualiza durante a implementação.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
