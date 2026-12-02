import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useLang } from './context/LangContext';

function App() {
  const [searchParams] = useSearchParams();
  const { t, changeLanguage, locale } = useLang();

  useEffect(() => {
    const trackingToken = searchParams.get('ref');
    if (trackingToken) {
      localStorage.setItem('cv_tracker_token', trackingToken);
      
      // Modificación exacta en tu src/App.tsx para conectar con TrackerController
axios.post('https://localhost:7021/api/tracker/log', {
  refParam: trackingToken // Enviamos la propiedad mapeando exactamente el DTO del backend
})
    //   axios.post('https://localhost:7021/api/analytics/track', {
    //     token: trackingToken
    //   })
      .then(response => console.log('Tracking exitoso:', response.data))
      .catch(error => console.error('Error tracking:', error));
     }
  }, [searchParams]);

  return (
    <div className="bg-light min-vh-100 d-flex flex-column" style={{ fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      
      {/* BARRA DE NAVEGACIÓN Y SELECTOR DE IDIOMAS */}
      <nav className="navbar navbar-dark bg-dark shadow-sm py-3" style={{ borderBottom: '3px solid #0d6efd' }}>
        <div className="container">
          <span className="navbar-brand fw-bold text-uppercase" style={{ fontSize: '1.1rem', letterSpacing: '1px' }}>
            <span className="text-primary">//</span> FullStack Portfolio
          </span>
          <div className="d-flex gap-1 bg-secondary bg-opacity-25 p-1 rounded border border-secondary border-opacity-50">
            {['es', 'en', 'it'].map((lang) => (
              <button
                key={lang}
                className={`btn btn-sm fw-bold px-3 ${locale === lang ? 'btn-primary shadow-sm' : 'btn-link text-light text-decoration-none'}`}
                style={{ fontSize: '0.75rem', borderRadius: '4px' }}
                onClick={() => changeLanguage(lang as 'es' | 'en' | 'it' )}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>
      {/* 2. CONTENEDOR PRINCIPAL */}
      <div className="container my-5 flex-grow-1" style={{ maxWidth: '960px' }}>
        
        {/* Encabezado Principal */}
        <header className="text-center mb-5 p-5 bg-white rounded shadow-sm border border-light" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, #0d6efd 0%, #198754 100%)' }}></div>
          <h1 className="display-4 fw-extrabold text-dark mb-2" style={{ letterSpacing: '-1px' }}>{t('cv.title')}</h1>
          <p className="lead text-primary fw-bold mb-4" style={{ fontSize: '1.25rem' }}>{t('cv.subtitle')}</p>
          
                    {/* Botón de Descarga Física Especificando Formato Europass */}
          <div className="mt-3">
            <a href="/cv_europass.pdf" download="CV_Europass_FullStack_Developer.pdf" className="btn btn-success fw-bold px-4 py-2 shadow-sm d-inline-flex align-items-center gap-2" style={{ borderRadius: '8px' }}>
              <svg xmlns="http://w3.org" width="16" height="16" fill="currentColor" className="bi bi-file-earmark-pdf-fill" viewBox="0 0 16 16">
                <path d="M5.523 12.424c.14-.082.293-.162.459-.238a7.878 7.878 0 0 1-.45.606c-.28.337-.498.516-.635.508-.077-.004-.115-.053-.14-.115-.031-.077-.024-.22.166-.76Zm8.017-9.333L10.13 0H4.5A1.5 1.5 0 0 0 3 1.5v13A1.5 1.5 0 0 0 4.5 16h7a1.5 1.5 0 0 0 1.5-1.5v-11a1.5 1.5 0 0 0-.46-1.066ZM8.5 4.653c0-.851.45-1.264.836-1.264.307 0 .55.187.55.518 0 .59-.356 1.154-.897 1.637-.14-.228-.344-.543-.49-.891Zm-1.39 4.053c.477-.18.937-.368 1.359-.553.302.528.546 1.033.691 1.456-.456.132-.901.216-1.314.216-.427 0-.755-.09-1-.252-.04-.024-.04-.047-.03-.067.114-.168.455-.472.294-.799Zm-3.765 4.18c-.082.294-.07.515.035.62.061.06.13.086.23.086.417 0 1.21-.494 2.132-1.41a6.34 6.34 0 0 0-.455-.456c-.77.656-1.514 1.14-1.942 1.161Z"/>
              </svg>
              <span>Download Europass CV (PDF)</span>
            </a>
          </div>


        </header>

        {/* Grilla Asimétrica */}
        <div className="row g-4">
          
          {/* COLUMNA IZQUIERDA: SIDEBAR TÉCNICA Y DE IDIOMAS */}
          <div className="col-12 col-md-4">
            <div className="card h-100 shadow-sm border-0 p-4 bg-white" style={{ borderRadius: '12px' }}>
              
              {/* COMPETENCIAS TÉCNICAS CORE */}
              <div className="d-flex align-items-center gap-2 border-bottom pb-2 mb-3">
                <div style={{ width: '6px', height: '14px', backgroundColor: '#0d6efd', borderRadius: '2px' }}></div>
                <h3 className="h6 fw-bold text-dark text-uppercase m-0" style={{ letterSpacing: '0.5px', fontSize: '0.85rem' }}>{t('cv.skills')}</h3>
              </div>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {['.NET Core 8', 'ASP.NET Web API', 'C#', 'PostgreSQL', 'SignalR', 'React', 'TypeScript', 'Bootstrap'].map(skill => (
                  <span key={skill} className="badge bg-light text-dark border p-2 fw-semibold" style={{ fontSize: '0.75rem', borderRadius: '6px' }}>
                    {skill}
                  </span>
                ))}
              </div>

              {/* ARQUITECTURA Y PATRONES (Muestra criterio Senior) */}
              <div className="d-flex align-items-center gap-2 border-bottom pb-2 mb-3">
                <div style={{ width: '6px', height: '14px', backgroundColor: '#6c757d', borderRadius: '2px' }}></div>
                <h3 className="h6 fw-bold text-dark text-uppercase m-0" style={{ letterSpacing: '0.5px', fontSize: '0.85rem' }}>{t('cv.architecture')}</h3>
              </div>
              <ul className="list-unstyled small text-secondary lh-base mb-4" style={{ fontSize: '0.85rem' }}>
                <li className="mb-2">✔ Clean Architecture / DDD</li>
                <li className="mb-2">✔ Microservicios Desacoplados</li>
                <li className="mb-2">✔ Patrón Repositorio y Unit of Work</li>
                <li className="mb-2">✔ Programación Asíncrona Concurrente</li>
              </ul>

              {/* INFRAESTRUCTURA */}
              <div className="d-flex align-items-center gap-2 border-bottom pb-2 mb-3">
                <div style={{ width: '6px', height: '14px', backgroundColor: '#198754', borderRadius: '2px' }}></div>
                <h3 className="h6 fw-bold text-dark text-uppercase m-0" style={{ letterSpacing: '0.5px', fontSize: '0.85rem' }}>{t('cv.infra')}</h3>
              </div>
              <div className="d-flex flex-wrap gap-1 mb-4">
                {['Docker', 'Git / GitHub', 'CI/CD Pipelines', 'Nginx', 'Vercel / Netlify'].map(infra => (
                  <span key={infra} className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25 p-2" style={{ fontSize: '0.75rem', borderRadius: '4px' }}>
                    {infra}
                  </span>
                ))}
              </div>

              {/* IDIOMAS CORREGIDOS (Tu configuración real para Torino) */}
              <div className="d-flex align-items-center gap-2 border-bottom pb-2 mb-3">
                <div style={{ width: '6px', height: '14px', backgroundColor: '#ffc107', borderRadius: '2px' }}></div>
                <h3 className="h6 fw-bold text-dark text-uppercase m-0" style={{ letterSpacing: '0.5px', fontSize: '0.85rem' }}>{t('cv.languages')}</h3>
              </div>
              <ul className="list-unstyled small text-dark ps-1 mb-0" style={{ fontSize: '0.85rem', letterSpacing: '0.2px' }}>
                <li className="mb-2 d-flex justify-content-between"><span>Español</span> <span className="badge bg-dark text-white">Nativo</span></li>
                <li className="mb-2 d-flex justify-content-between"><span>Inglés</span> <span className="badge bg-primary bg-opacity-10 text-primary">C1 - Avanzado</span></li>
                <li className="mb-2 d-flex justify-content-between"><span>Italiano</span> <span className="badge bg-success bg-opacity-10 text-success">B1 - Intermedio</span></li>
              </ul>

            </div>
          </div>

          {/* Columna Derecha: Experiencia y Proyectos */}
          <div className="col-12 col-md-8">
            
            {/* Tarjeta de Experiencia */}
            <div className="card shadow-sm border-0 p-4 mb-4 bg-white" style={{ borderRadius: '12px' }}>
              <div className="d-flex align-items-center gap-2 border-bottom pb-3 mb-3">
                <div style={{ width: '8px', height: '18px', backgroundColor: '#198754', borderRadius: '2px' }}></div>
                <h3 className="h6 fw-bold text-dark text-uppercase m-0" style={{ letterSpacing: '0.5px' }}>{t('cv.experience')}</h3>
              </div>
              <div className="ps-2">
                <h4 className="h6 fw-bold text-dark mb-1" style={{ fontSize: '1rem' }}>{t('exp.title1')}</h4>
                <p className="text-primary small fw-semibold mb-2" style={{ fontSize: '0.85rem' }}>{t('exp.company1')}</p>
                <p className="text-secondary small lh-base mb-0" style={{ fontSize: '0.9rem' }}>{t('exp.desc1')}</p>
              </div>
            </div>

            {/* SECCIÓN DE TARJETAS DE PROYECTOS (ESTRUCTURA DE TU CAPTURA) */}
            <div className="card shadow-sm border-0 p-4 bg-white" style={{ borderRadius: '12px' }}>
              <div className="d-flex align-items-center gap-2 border-bottom pb-3 mb-4">
                <div style={{ width: '8px', height: '18px', backgroundColor: '#6f42c1', borderRadius: '2px' }}></div>
                <h3 className="h6 fw-bold text-dark text-uppercase m-0" style={{ letterSpacing: '0.5px' }}>{t('cv.projects')}</h3>
              </div>
              
              {/* Grilla de Tarjetas Paralelas */}
              <div className="row g-4">
                
                {/* Cuadrante Rojo 1: AI ChatHub */}
                <div className="col-12 col-sm-6">
                  <div className="card h-100 border border-light shadow-sm overflow-hidden" style={{ borderRadius: '8px' }}>
                    <img 
                      src="/images/chathub_preview.png" 
                      className="card-img-top border-bottom" 
                      alt="AI ChatHub Preview" 
                      style={{ height: '140px', objectFit: 'cover', backgroundColor: '#eaeaea' }}
                    />
                    <div className="card-body d-flex flex-column p-3">
                      <h4 className="card-title h6 fw-bold text-dark mb-2">{t('proj.chat.title')}</h4>
                      <p className="card-text text-secondary small lh-base flex-grow-1" style={{ fontSize: '0.8rem' }}>{t('proj.chat.desc')}</p>
                      <div className="d-flex gap-2 mt-3">
                        <a href="https://tu-demo-chathub.com" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary w-50 fw-bold" style={{ fontSize: '0.75rem' }}>
                          Live Demo
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-dark w-50 fw-bold" style={{ fontSize: '0.75rem' }}>
                          GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cuadrante Rojo 2: Dashboard */}
                <div className="col-12 col-sm-6">
                  <div className="card h-100 border border-light shadow-sm overflow-hidden" style={{ borderRadius: '8px' }}>
                    <img 
                      src="/images/dashboard_preview.png" 
                      className="card-img-top border-bottom" 
                      alt="Dashboard Preview" 
                      style={{ height: '140px', objectFit: 'cover', backgroundColor: '#eaeaea' }}
                    />
                    <div className="card-body d-flex flex-column p-3">
                      <h4 className="card-title h6 fw-bold text-dark mb-2">{t('proj.dash.title')}</h4>
                      <p className="card-text text-secondary small lh-base flex-grow-1" style={{ fontSize: '0.8rem' }}>{t('proj.dash.desc')}</p>
                      <div className="d-flex gap-2 mt-3">
                        <a href="https://tu-demo-dashboard.com" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary w-50 fw-bold" style={{ fontSize: '0.75rem' }}>
                          Live Demo
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-dark w-50 fw-bold" style={{ fontSize: '0.75rem' }}>
                          GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separador inferior para SignalR */}
                <div className="col-12 text-center py-3 bg-light rounded border border-dashed border-secondary border-opacity-25 mt-4" style={{ borderStyle: 'dashed' }}>
                  <span className="text-muted fw-semibold small d-inline-flex align-items-center gap-2" style={{ fontSize: '0.8rem' }}>
                    <span className="spinner-grow spinner-grow-sm text-primary" role="status" style={{ width: '8px', height: '8px' }}></span>
                    [ ChatBox Inteligente con SignalR & Ollama - Próximo Sprint ]
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 3. PIE DE PÁGINA */}
      <footer className="bg-dark text-white text-center py-4 mt-auto" style={{ borderTop: '1px solid #2d3238' }}>
        <div className="container">
          <p className="small mb-1 fw-semibold">&copy; 2026 Full Stack Portfolio. All rights reserved.</p>
          <p className="text-muted m-0" style={{ fontSize: '11px', letterSpacing: '0.3px' }}>
            GDPR Compliant Analytics System actively logging to secure PostgreSQL instance via Kestrel API.
          </p>
        </div>



        {/* BLOQUE DE MAPA COMPLEMENTARIO: Visualización de telemetría de reclutadores en tiempo real */}
<div className="container my-4">
  <div className="card shadow-sm border-0 p-4 bg-white" style={{ borderRadius: '12px' }}>
    <h3 className="h6 fw-bold text-dark text-uppercase mb-3">// Localización de Accesos Recientes</h3>
    <p className="text-muted small mb-3">Mapeo geográfico de terminales de reclutamiento basado en la telemetría de IP de Kestrel.</p>
    
    {/* El contenedor del mapa dinámico se integrará aquí para pintar los pines de Torino o Berlín */}
    <div style={{ height: '300px', backgroundColor: '#e9ecef', borderRadius: '8px' }} className="d-flex align-items-center justify-content-center border">
      <span className="text-secondary small fw-semibold">🔄 Conectando con el visor de mapas interactivo...</span>
    </div>
  </div>
</div>

      </footer>

    </div>
  );
}

export default App;
