import { useState } from 'react';

const campaign = {
  raised: 1360,
  percentage: 38.9,
};

const milestones = [
  {
    title: 'Aportación inicial',
    description: 'Mi punto de partida para poner en marcha la operación.',
    amount: 1350,
    label: 'Inicio de la campaña',
    type: 'owner',
  },
  {
    title: 'Martín y Luca',
    description: '¡Gracias por sumar vuestro primer empujón a la bicicleta!',
    amount: 10,
    label: 'Aportación verificada',
    type: 'friend',
  },
] as const;

const euros = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

function App() {
  const [notice, setNotice] = useState('');

  const handleBizum = () => {
    setNotice(
      'El número se habilitará mediante una consulta segura cuando conectemos el backend.',
    );
  };

  return (
    <>
      <header className="site-header shell">
        <a className="brand" href="#inicio" aria-label="Volver al inicio">
          Operación <span>Bici</span>
        </a>
        <a className="header-link" href="#aportar">
          Quiero colaborar
        </a>
      </header>

      <main id="inicio">
        <section className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">Cumpleaños · 9 de enero de 2027</p>
            <h1>
              Este año,
              <br />
              regálame <em>kilómetros.</em>
            </h1>
            <p className="intro">
              Este año tengo un capricho bastante concreto: una 3T Ultra² Italia.
              Si te apetece participar en mi regalo de cumpleaños, puedes aportar tu
              granito de arena desde 1 €.
            </p>
            <div className="tags" aria-label="Detalles de la bicicleta">
              <span>3T Ultra² Italia</span>
              <span>Talla XS</span>
              <span>9 enero 2027</span>
              <span>Desde 1 €</span>
            </div>
            <a className="button button-primary" href="#aportar">
              Quiero colaborar <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="bike-frame">
            <img
              src={`${import.meta.env.BASE_URL}bicicleta-3t-avorio.jpg`}
              alt="Bicicleta blanca 3T Ultra² Italia Avorio elegida para el regalo"
            />
            <div className="bike-caption">
              <span>3T Ultra² Italia · Avorio White</span>
              <strong>Más aventura. Menos excusas.</strong>
            </div>
          </div>
        </section>

        <section className="progress-section">
          <div className="shell progress-grid">
            <div>
              <p className="eyebrow">Así va la operación</p>
              <h2>Cada empujón<br />nos acerca.</h2>
            </div>
            <div className="progress-card">
              <div className="progress-meta">
                <div>
                  <span>Acumulado</span>
                  <strong>{euros.format(campaign.raised)}</strong>
                </div>
                <b>{campaign.percentage.toLocaleString('es-ES')} %</b>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Progreso de la campaña"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={campaign.percentage}
              >
                <span style={{ width: `${campaign.percentage}%` }} />
              </div>
              <p>
                Incluye mi aportación inicial de 1.350 €. El objetivo económico se
                mantendrá privado en el servidor.
              </p>
            </div>
          </div>
        </section>

        <section className="contribute shell" id="aportar">
          <div className="section-heading">
            <p className="eyebrow">Tu regalo, a tu manera</p>
            <h2>¿Te sumas al pelotón?</h2>
            <p>
              No hay compromiso ni cantidad mínima especial. Lo importante es
              compartir el detalle.
            </p>
          </div>

          <div className="action-grid">
            <article className="action-card featured">
              <span className="card-number">01</span>
              <div>
                <p className="eyebrow">Aportación por Bizum</p>
                <h3>Rápido, directo y sin intermediarios.</h3>
                <p>
                  Cuando conectemos el backend, el número solo se solicitará al pulsar
                  el botón. No procesamos ni simulamos pagos.
                </p>
              </div>
              <button className="button button-dark" type="button" onClick={handleBizum}>
                Aportar por Bizum <span aria-hidden="true">→</span>
              </button>
              {notice && <p className="notice" role="status">{notice}</p>}
            </article>

            <article className="action-card">
              <span className="card-number">02</span>
              <div>
                <p className="eyebrow">Concepto recomendado</p>
                <h3>“Cumple Bici + tu nombre”</h3>
                <p>
                  Escribe “Cumple Bici” seguido de tu nombre. Así podré identificar
                  fácilmente la aportación y añadirla al progreso una vez verificada.
                </p>
              </div>
              <span className="concept">Cumple Bici · Tu nombre</span>
            </article>
          </div>
        </section>

        <section className="wall">
          <div className="shell">
            <div className="timeline-heading">
              <p className="eyebrow">Cronología de la operación</p>
              <h3>Así empezó a rodar.</h3>
            </div>
            <ol className="timeline" aria-label="Cronología de aportaciones verificadas">
              {milestones.map((milestone, index) => (
                <li key={`${milestone.type}-${index}`}>
                  <span className="timeline-marker" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="timeline-content">
                    <div>
                      <span className="timeline-label">{milestone.label}</span>
                      <h4>{milestone.title}</h4>
                      <p>{milestone.description}</p>
                    </div>
                    <strong>{euros.format(milestone.amount)}</strong>
                  </div>
                </li>
              ))}
              <li className="timeline-next">
                <span className="timeline-marker" aria-hidden="true">+</span>
                <div className="timeline-content">
                  <div>
                    <span className="timeline-label">Siguiente hito</span>
                    <h4>La próxima aportación verificada</h4>
                    <p>Aparecerá aquí automáticamente cuando conectemos el backend.</p>
                  </div>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="closing shell">
          <p className="eyebrow">Promesa de ciclista</p>
          <h2>Cuando llegue el momento, habrá presentación oficial.</h2>
          <p>
            Gracias por formar parte de esta pequeña gran aventura. Prometo kilómetros,
            fotos y una vuelta inaugural para todos los patrocinadores.
          </p>
          <a className="button button-primary" href="#aportar">Quiero colaborar</a>
        </section>
      </main>

      <footer className="shell">
        <span>Operación: Bicicleta nueva</span>
        <span>Hecha con cariño y ganas de pedalear.</span>
      </footer>
    </>
  );
}

export default App;
