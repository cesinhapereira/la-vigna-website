import '../styles/Contact.css';

// Dados fictícios do restaurante (troque pelos reais quando tiver)
function Contact() {
    return (
        <section id="contato" className="contact">

            <h2>Contatos</h2>

            <div className="contact-block">
                <p>
                    <strong>E-mail:</strong>{" "}
                    <a href="mailto:contato@lavigna.com.br">contato@lavigna.com.br</a>
                </p>
                <p className="contact-phone">
                    <strong>Telefone / WhatsApp:</strong>{" "}
                    <a href="https://wa.me/553534211962" target="_blank" rel="noreferrer">(35) 3421-1962</a>
                </p>
                <p className="contact-address">Rua Adolfo Olinto, nº 400 · Pouso Alegre - MG</p>
            </div>

            <div className="contact-block">
                <h3>Horários de Atendimento</h3>
                <p>Seg. a Qui. 12h às 15h e 18h às 23h</p>
                <p>Sex. 12h às 15h e 18h às 00h</p>
                <p>Sáb. 12h às 00h</p>
                <p>Dom. 12h às 22h</p>
            </div>

        </section>
    );
}

export default Contact;
