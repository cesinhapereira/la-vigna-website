import "../styles/About.css";

function About() {
  return (
    <section id="sobre" className="about">

      <div className="intro">
        <h1>
          <img src="/la-vigna-logo.svg" alt="La Vigna" className="intro-logo" />
        </h1>
      </div>

      <div className="about-content">
        <h2>Nossa História</h2>

        <p>
          Em 1962, o jovem italiano Antonio Carlone deixou a região de
          Brescia e veio ao Brasil em busca de recomeço, trazendo consigo
          apenas algumas receitas de família e a forte influência de seu
          avô, Matteo, que lhe ensinou a valorizar a comida como parte da
          memória e da tradição. Ao chegar em Pouso Alegre, Minas Gerais,
          em 2002, abriu um pequeno restaurante chamado <strong>La Vigna</strong>,
          sem imaginar que aquele espaço modesto, movido pela autenticidade
          dos pratos e pelo cuidado em cada preparo, se tornaria uma das
          principais referências da culinária italiana da cidade,
          preservando até hoje o legado e a essência de suas origens.
        </p>

      </div>
      {/* Nova seção */}
<div className="location-content">
  <h2>Onde Estamos Localizados</h2>

  <p>
    O La Vigna está localizado no coração de Pouso Alegre - MG, Brasil, na Rua
    Adolfo Olinto, nº 400. Oferecendo um ambiente acolhedor, inspirado nas 
    tradicionais cantinas italianas.
  </p>

  <img
    src="/fachada_restaurante.png"
    alt="Fachada do Restaurante La Vigna"
    className="location-image"
  />
    <img
    src="/local_street_view.png"
    alt="Vista da rua onde está localizado o Restaurante La Vigna"
    className="location-image"
  />
</div>

    </section>
  );
}

export default About;