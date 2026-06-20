import React from 'react';
import FormularioRegistro from './components/FormularioRegistro';
import './App.css';

function App() {
  return (
    <div className="min-vh-100 d-flex align-items-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <div className="card shadow-lg border-0 rounded-4 overflow-hidden">

              <div
                className="card-header text-white text-center py-4 border-0"
                style={{
                  background: 'linear-gradient(135deg, #0d6efd 0%, #6610f2 100%)',
                }}
              >
                <div
                  className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-white bg-opacity-25"
                  style={{ width: '64px', height: '64px' }}
                >
                  <i className="bi bi-person-fill-add" style={{ fontSize: '2rem' }}></i>
                </div>
                <h1 className="h3 fw-bold mb-1">Crear cuenta</h1>
                <p className="mb-0 opacity-75 small">
                  Completa el formulario para registrarte
                </p>
              </div>

              <div className="card-body p-4 p-md-5">
                <FormularioRegistro />
              </div>
              <div className="card-footer bg-transparent text-center py-3 border-top">
                <small className="text-muted">
                  ¿Ya tienes una cuenta?{' '}
                  <a
                    href="#iniciar-sesion"
                    className="text-primary text-decoration-none fw-semibold"
                    onClick={(e) => e.preventDefault()}
                  >
                    Inicia sesión
                  </a>
                </small>
              </div>
            </div>

            <p className="text-center text-muted small mt-3 mb-0">
              <i className="bi bi-shield-check me-1 text-success"></i>
              Tu información está protegida y no será compartida.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
