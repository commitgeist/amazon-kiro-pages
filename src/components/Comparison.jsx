import Reveal from "./Reveal";

const ROWS = [
  {
    dimension: "Escopo",
    chat: "Some no meio da conversa",
    kiro: "Vira requisito versionado",
  },
  {
    dimension: "Contexto",
    chat: "Recomeça a cada sessão",
    kiro: "Steering + repositório inteiro",
  },
  {
    dimension: "Entrega",
    chat: "Um patch gigante e opaco",
    kiro: "Tarefas pequenas e revisáveis",
  },
  {
    dimension: "Automação",
    chat: "Totalmente manual",
    kiro: "Agent hooks por evento",
  },
  {
    dimension: "Qualidade",
    chat: "Depende do prompt do dia",
    kiro: "Critérios de aceite verificáveis",
  },
];

export default function Comparison() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="section__head">
            <span className="eyebrow">Por que spec-driven</span>
            <h2>Menos improviso, mais engenharia</h2>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="compare-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Dimensão</th>
                  <th scope="col">Chat genérico</th>
                  <th scope="col" className="compare__kiro">
                    Kiro
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <th scope="row">{row.dimension}</th>
                    <td className="compare__chat">{row.chat}</td>
                    <td className="compare__kiro">{row.kiro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
