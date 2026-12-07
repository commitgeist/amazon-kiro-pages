export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="logo__mark logo__mark--sm" aria-hidden="true">
            K
          </span>
          <div>
            <strong>Kiro</strong>
            <p>Do pedido à produção, com especificações.</p>
          </div>
        </div>

        <div className="footer__links">
          <a href="/#recursos">Recursos</a>
          <a href="/#exemplos">Exemplos</a>
          <a href="/#specs">Specs</a>
          <a href="/docs">Docs do dev</a>
          <a href="https://kiro.dev" target="_blank" rel="noreferrer">
            kiro.dev
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>Página independente, criada para fins educacionais.</span>
        <span>Amazon Kiro é um produto da AWS.</span>
      </div>
    </footer>
  );
}
