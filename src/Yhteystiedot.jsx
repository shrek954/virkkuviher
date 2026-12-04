import { useState } from "react";
import "./App.css";

function Yhteystiedot({ setPage }) {
    const [sent, setSent] = useState(false);
  return (
    <>
      <header className="navbar">
        <div className="logo">
          🌿 Virkkuviher
        </div>

        <nav className="nav-links">

  <button
    className="nav-button"
    onClick={() => setPage("home")}
  >
    Kauppa
  </button>

  <button
    className="nav-button"
    onClick={() => setPage("meista")}
  >
    Meistä
  </button>

  <span>Yhteystiedot</span>

</nav>

        <div className="cart">🛒</div>
      </header>

      <section className="contact-page">
        <div className="contact-grid">

          <div className="contact-form">
            <h2>Lähetä viesti</h2>

            <label>Nimi</label>
            <input type="text" />

            <label>Sähköposti</label>
            <input type="email" />

            <label>Viesti</label>
            <textarea rows="6"></textarea>

            <button
            className="contact-button"
         onClick={() => setSent(true)}
            >
          Lähetä viesti
            </button>

            {sent && (
            <p className="success-message">
              ✅ Kiitos yhteydenotostasi!</p>
)}

</div>

          <div className="contact-info">
            <h1>Yhteystiedot</h1>

            <p>
              Kysyttävää tuotteista tai haluatko
              yksilöllisen ruukunsuojan?
              Ota rohkeasti yhteyttä.
            </p>

            <div className="info-item">
              📧 info@virkkuviher.fi
            </div>

            <div className="info-item">
              📍 Helsinki, Suomi
            </div>

            <div className="info-item">
              🕒 Ma–Pe 9–17
            </div>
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

export default Yhteystiedot;