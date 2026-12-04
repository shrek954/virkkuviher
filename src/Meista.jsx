import "./App.css";
import bannerImage from "./assets/banner.jpg";

function Meista({ setPage }) {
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

  <span>Meistä</span>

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

      <section className="about-page">
        <div className="about-content">

          <div className="about-text">
            <h1>Meidän tarinamme</h1>

            <p>
              Virkkuviher syntyi halusta yhdistää kasvit,
              käsityöt ja kodin viihtyisyys. Ensimmäiset
              ruukunsuojat valmistettiin omiin kasveihin,
              mutta pian tuotteita alettiin tehdä myös
              muille kasvien ystäville.
            </p>

            <p>
              Nykyään valmistamme ruukunsuojia,
              kasvikoristeita ja lahjapaketteja pienissä
              erissä. Haluamme tuoda kotiin lämpöä,
              persoonallisuutta ja ripauksen vihreyttä.
            </p>

            <button
  className="about-button"
  onClick={() => setPage("kauppa")}
>
  Tutustu tuotteisiin
</button>
          </div>

          <div className="about-image">
            <img
              src={bannerImage}
              alt="Virkkuviher"
            />
          </div>

        </div>
      </section>

      <section className="values-section">

        <h2>Arvomme</h2>

        <div className="values-grid">

          <div className="value-card">
            <div className="value-icon">🧶</div>

            <h3>Käsityö</h3>

            <p>
              Jokainen tuote valmistetaan
              huolellisesti käsityönä.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">♻️</div>

            <h3>Vastuullisuus</h3>

            <p>
              Suosimme laadukkaita ja
              pitkäikäisiä materiaaleja.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">🌿</div>

            <h3>Kasvien ehdoilla</h3>

            <p>
              Tuotteet suunnitellaan
              kasvien hyvinvointi edellä.
            </p>
          </div>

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

export default Meista;