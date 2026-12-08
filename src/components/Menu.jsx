import "../styles/Menu.css";

export default function Menu() {
  return (
    <section id="menu" className="menu">
      <h2>Nosso Menu</h2>

      <p className="menu-description">
        Descubra os sabores que fizeram do La Vigna uma tradição italiana em Pouso Alegre.
      </p>

      <h3 className="menu-category">1. Pratos de Entrada</h3>

      <div className="menu-grid menu-grid-entradas">
        <div className="menu-card">
          <img src="/brusqueta.jpg" alt="Bruschetta al Pomodoro" loading="lazy" />
          <h3>Bruschetta al Pomodoro</h3>
          <p>
            Quatro fatias de pão italiano tostadas na brasa, esfregadas com alho e cobertas com tomates frescos, manjericão e um fio de azeite extravirgem.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 34,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/insalata.jpg" alt="Insalata Caprese" loading="lazy" />
          <h3>Insalata Caprese</h3>
          <p>
            Rodelas de tomate maduro intercaladas com mozzarella de búfala e folhas de manjericão, finalizadas com azeite extravirgem e sal grosso.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 49,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/carpaccio.jpg" alt="Carpaccio di Manzo" loading="lazy" />
          <h3>Carpaccio di Manzo</h3>
          <p>
            Finas lâminas de filé-mignon cru temperadas com limão, azeite, alcaparras e lascas de parmesão, servidas com rúcula fresca.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 65,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/arancini.jpg" alt="Arancini Siciliani" loading="lazy" />
          <h3>Arancini Siciliani</h3>
          <p>
            Seis bolinhos de risoto recheados com ragù de carne e muçarela, empanados e fritos até ficarem dourados e crocantes por fora.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 a 3 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 48,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/vitello.jpg" alt="Vitello Tonnato" loading="lazy" />
          <h3>Vitello Tonnato</h3>
          <p>
            Clássico do Piemonte: fatias finas de vitela cozida lentamente, cobertas com cremoso molho de atum, alcaparras e anchovas.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 62,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/burrata.jpg" alt="Burrata con Pomodorini" loading="lazy" />
          <h3>Burrata con Pomodorini</h3>
          <p>
            Burrata cremosa de massa fresca servida com tomatinhos confitados, tomates secos e um toque de azeite e manjericão.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 65,00</span>
          </div>
        </div>

      </div>

      <h3 className="menu-category">2. Pratos Principais</h3>

      <div className="menu-grid">

        <div className="menu-card">
          <img src="/lasagna.jpg" alt="Lasagna della Casa" />
          <h3>Lasagna della Casa</h3>
          <p>
            Delicadas camadas de massa artesanal intercaladas com molho
            bolonhesa, molho béchamel e uma generosa cobertura de queijo
            gratinado ao forno.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 pessoa</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 72,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/tagliatelle.jpg" alt="Tagliatelle al Ragù" />
          <h3>Tagliatelle al Ragù</h3>
          <p>
            Massa fresca preparada diariamente, servida com o tradicional
            molho ragù italiano, cozido lentamente para realçar todos os
            sabores.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 pessoa</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 68,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/ossobuco.jpg" alt="Osso Buco alla Milanese" />
          <h3>Osso Buco alla Milanese</h3>
          <p>
            Corte bovino braseado lentamente em vinho branco, ervas aromáticas
            e legumes frescos, garantindo maciez e sabor incomparáveis.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 149,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/risoto.jpg" alt="Risotto ai Funghi" />
          <h3>Risotto ai Funghi</h3>
          <p>
            Tradicional risoto italiano preparado com arroz arbóreo,
            cogumelos selecionados, parmesão e manteiga, resultando em uma
            textura extremamente cremosa.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 pessoa</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 77,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/pizza.jpeg" alt="Pizza La Vigna" />
          <h3>Pizza La Vigna</h3>
          <p>
            Pizza de fermentação lenta, assada em forno de alta temperatura,
            preparada com molho artesanal, muçarela, tomates frescos e
            manjericão.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 2 a 3 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 79,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/carbonara.jpg" alt="Spaghetti alla Carbonara" />
          <h3>Spaghetti alla Carbonara</h3>
          <p>
            Receita clássica de Roma preparada com espaguete, ovos,
            queijo pecorino, pancetta crocante e pimenta-do-reino moída na
            hora.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 pessoa</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 70,00</span>
          </div>
        </div>

      </div>

      <h3 className="menu-category menu-category-dolci">3. Desserts / I Dolci</h3>

      <div className="menu-grid menu-grid-dolci">
        <div className="menu-card">
          <img src="/tiramisu.jpg" alt="Tiramisù" loading="lazy" />
          <h3>Tiramisù</h3>
          <p>
            Camadas de biscoito champanhe embebido em café espresso, creme de mascarpone e cacau em pó, preparado diariamente na casa.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 pessoa</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 34,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/panacota.jpg" alt="Panna Cotta ai Frutti Rossi" loading="lazy" />
          <h3>Panna Cotta ai Frutti Rossi</h3>
          <p>
            Creme cozido de nata e baunilha, delicado e aveludado, servido com calda artesanal de frutas vermelhas.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 pessoa</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 32,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/cannoli.jpg" alt="Cannoli Siciliani" loading="lazy" />
          <h3>Cannoli Siciliani</h3>
          <p>
            Dois canudos crocantes de massa frita recheados com creme de ricota doce, gotas de chocolate e cereja, à moda da Sicília.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 a 2 pessoas</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 36,00</span>
          </div>
        </div>

        <div className="menu-card">
          <img src="/affogato.jpg" alt="Affogato al Caffè" loading="lazy" />
          <h3>Affogato al Caffè</h3>
          <p>
            Bola de gelato de creme “afogada” em uma dose de espresso quente, servida com biscoito amaretto.
          </p>
          <div className="menu-info">
            <span><strong>Porção:</strong> serve 1 pessoa</span>
            <span className="menu-price"><strong>Valor:</strong> R$ 28,00</span>
          </div>
        </div>

      </div>
    </section>
  );
}