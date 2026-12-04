import "./App.css";

import { useState } from "react";

import Kauppa from "./Kauppa.jsx";
import Meista from "./Meista.jsx";
import Yhteystiedot from "./Yhteystiedot.jsx";

import heroImage from "./assets/hero.jpg";
import sammalImage from "./assets/sammal.jpg";
import aaltoImage from "./assets/aalto.jpg";
import lehtiImage from "./assets/lehti.jpg";
import lahjaImage from "./assets/lahja-pieni.jpg";
import bannerImage from "./assets/banner.jpg";

function App() {
  const [page, setPage] = useState("home");

  if (page === "kauppa") {
    return <Kauppa setPage={setPage} />;
  }

  if (page === "meista") {
    return <Meista setPage={setPage} />;
  }

  if (page === "yhteystiedot") {
    return <Yhteystiedot setPage={setPage} />;
  }

  return (
    <>
      <header className="navbar">
        <div className="logo">
          🌿 Virkkuviher
        </div>

        <nav className="nav-links">

  <button
    className="nav-button"
    onClick={() => setPage("kauppa")}
  >
    Kauppa
  </button>

  <button
    className="nav-button"
    onClick={() => setPage("meista")}
  >
    Meistä
  </button>

  <button
    className="nav-button"
    onClick={() => setPage("yhteystiedot")}
  >
    Yhteystiedot
  </button>

</nav>

        <div className="cart">
          🛒
        </div>
      </header>

      <section
        className="hero"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>
            Käsintehtyä lämpöä
            <br />
            kasveillesi
          </h1>

          <p>
            Virkatut ruukunsuojat ja kasvikoristeet
            tuovat persoonallisuutta kotiisi.
          </p>

          <div className="buttons">
            <button
  className="primary"
  onClick={() => setPage("kauppa")}
>
  Tutustu tuotteisiin
</button>

            <button
  className="secondary"
  onClick={() => setPage("meista")}
>
  Meidän tarinamme
</button>
          </div>
        </div>
      </section>

      <section className="products" id="tuotteet">
        <h2>Suosituimmat tuotteet</h2>

        <div className="product-grid">

          <div className="product-card">
            <img
              src={sammalImage}
              alt="Sammal-ruukunsuoja"
            />

            <h3>Sammal-ruukunsuoja</h3>

            <p className="price">
              19,90 €
            </p>

            <button>
              Lisää ostoskoriin
            </button>
          </div>

          <div className="product-card">
            <img
              src={aaltoImage}
              alt="Aalto-ruukunsuoja"
            />

            <h3>Aalto-ruukunsuoja</h3>

            <p className="price">
              22,90 €
            </p>

            <button>
              Lisää ostoskoriin
            </button>
          </div>

          <div className="product-card">
            <img
              src={lehtiImage}
              alt="Lehti-koriste"
            />

            <h3>Lehti-koriste</h3>

            <p className="price">
              12,90 €
            </p>

            <button>
              Lisää ostoskoriin
            </button>
          </div>

          <div className="product-card">
            <img
              src={lahjaImage}
              alt="Lahjapaketti Pieni"
            />

            <h3>Lahjapaketti Pieni</h3>

            <p className="price">
              29,90 €
            </p>

            <button>
              Lisää ostoskoriin
            </button>
          </div>

        </div>
      </section>
      <section className="why" id="meista">
  <h2>Miksi Virkkuviher?</h2>

  <div className="why-grid">
    <div className="why-card">
      <h3>🌿 Käsintehty Suomessa</h3>
      <p>
        Jokainen tuote valmistetaan huolellisesti käsin, yksityiskohtia arvostaen.
      </p>
    </div>

    <div className="why-card">
      <h3>♻️ Kestävät materiaalit</h3>
      <p>
        Käytämme laadukkaita ja pitkäikäisiä materiaaleja, jotka kestävät aikaa.
      </p>
    </div>

    <div className="why-card">
      <h3>🎁 Täydellinen lahjaksi</h3>
      <p>
        Virkkuviher-tuotteet sopivat kauniiksi lahjoiksi kasvien ystäville.
      </p>
    </div>
  </div>
</section>
<section
  className="banner"
  style={{
    backgroundImage: `url(${bannerImage})`,
  }}
>
  <div className="banner-overlay"></div>

  <h2>
    Kasvit tekevät kodin
  </h2>
</section>


<footer className="footer" id="yhteystiedot">
  <div className="footer-content">

    <div className="footer-brand">
  <span className="footer-logo">🌿</span>
  <h2>Virkkuviher</h2>
</div>

    <div className="footer-links">
  <button
    className="nav-button"
    onClick={() =>
      alert(
        "Toimitusaika 3–7 arkipäivää.\nToimituskulut 5,90 €.\nYli 50 € tilaukset toimitetaan veloituksetta."
      )
    }
  >
    Toimitustiedot
  </button>

  <button
    className="nav-button"
    onClick={() =>
      alert(
        "Virkkuviher käsittelee yhteystietoja vain asiakaspalvelua ja tilausten käsittelyä varten. Tietoja ei luovuteta kolmansille osapuolille."
      )
    }
  >
    Tietosuojaseloste
  </button>
</div>
    <div className="footer-social">
      <p>🪴 Kasvi-ideat</p>
      <p>🧶 Virkkausvinkit</p>
      <p>🎁 Lahjaideat</p>
    </div>

  </div>
</footer>

</>
  );
}

export default App;