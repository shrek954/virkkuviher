import { useState } from "react";
import "./App.css";

import sammalImage from "./assets/sammal.jpg";
import aaltoImage from "./assets/aalto.jpg";
import lehtiImage from "./assets/lehti.jpg";
import lahjaImage from "./assets/lahja-pieni.jpg";

function Kauppa({ setPage }) {
  const [activeFilter, setActiveFilter] = useState("Kaikki");

  return (
    <>
      <header className="navbar">
        <div className="logo">
          🌿 Virkkuviher
        </div>

        <nav className="nav-links">
          <span>Kauppa</span>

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

        <div className="cart">🛒</div>
      </header>

      <section className="shop-page">

        <h1>Kaikki tuotteet</h1>

        <p className="shop-description">
          Jokainen tuote on virkattu käsin pehmeästä
          puuvillalangasta. Valitse koko ja väri
          kasvisi mukaan.
        </p>

        <div className="product-filters">

          <button
            className={activeFilter === "Kaikki" ? "active" : ""}
            onClick={() => setActiveFilter("Kaikki")}
          >
            Kaikki
          </button>

          <button
            className={activeFilter === "Ruukunsuojat" ? "active" : ""}
            onClick={() => setActiveFilter("Ruukunsuojat")}
          >
            Ruukunsuojat
          </button>

          <button
            className={activeFilter === "Kasvikoristeet" ? "active" : ""}
            onClick={() => setActiveFilter("Kasvikoristeet")}
          >
            Kasvikoristeet
          </button>

          <button
            className={activeFilter === "Lahjapaketit" ? "active" : ""}
            onClick={() => setActiveFilter("Lahjapaketit")}
          >
            Lahjapaketit
          </button>

        </div>

        <div className="shop-grid">

          {(activeFilter === "Kaikki" ||
            activeFilter === "Ruukunsuojat") && (
            <div className="shop-card">
              <img src={sammalImage} alt="Sammal" />

              <div className="shop-info">
                <h3>Sammal-ruukunsuoja</h3>

                <p className="price">19,90 €</p>

                <button>Lisää ostoskoriin</button>
              </div>
            </div>
          )}

          {(activeFilter === "Kaikki" ||
            activeFilter === "Ruukunsuojat") && (
            <div className="shop-card">
              <img src={aaltoImage} alt="Aalto" />

              <div className="shop-info">
                <h3>Aalto-ruukunsuoja</h3>

                <p className="price">22,90 €</p>

                <button>Lisää ostoskoriin</button>
              </div>
            </div>
          )}

          {(activeFilter === "Kaikki" ||
            activeFilter === "Kasvikoristeet") && (
            <div className="shop-card">
              <img src={lehtiImage} alt="Lehti" />

              <div className="shop-info">
                <h3>Lehti-koriste</h3>

                <p className="price">12,90 €</p>

                <button>Lisää ostoskoriin</button>
              </div>
            </div>
          )}

          {(activeFilter === "Kaikki" ||
            activeFilter === "Lahjapaketit") && (
            <div className="shop-card">
              <img src={lahjaImage} alt="Lahjapaketti" />

              <div className="shop-info">
                <h3>Lahjapaketti Pieni</h3>

                <p className="price">29,90 €</p>

                <button>Lisää ostoskoriin</button>
              </div>
            </div>
          )}

        </div>

      </section>

      <footer className="footer">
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

export default Kauppa;