import "../styles/Visit.css";

function Visit() {
  return (
    <section className="visit">      <h2 className="visit-title">
        <img src="/uva-marcador.svg" alt="" className="visit-uva" />
        Aguardamos sua visita!
        <img src="/uva-marcador.svg" alt="" className="visit-uva visit-uva-direita" />
      </h2>

      <p>
        Temos certeza de que nosso estabelecimento acolhedor e pitoresco irá
        agradar não apenas aos seus olhos, mas você se sentirá em casa.
        Faça-nos uma visita! Estaremos te esperando de braços abertos.
      </p>

      <a
        className="visit-button"
        href="https://wa.me/553534211962?text=Ol%C3%A1!%20Gostaria%20de%20reservar%20uma%20mesa%20no%20La%20Vigna."
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.8-1.9-5.9C5 9.9 9.9 5.2 16 5.2s11 4.7 11 10.6-4.9 10.6-11 10.6zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.6-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 2.9 1.1 3.4.9 4.1.8.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/>
        </svg>
        Reserve sua mesa
      </a>
    </section>
  );
}

export default Visit;
