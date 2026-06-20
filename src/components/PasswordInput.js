

import React, { useState } from 'react';
import { calcularFortaleza } from '../utils/validators';

const PasswordInput = ({ id, value, error, touched, onChange, onBlur }) => {

  const [mostrar, setMostrar] = useState(false);

  const fortaleza = calcularFortaleza(value);

  const getInputClass = () => {
    if (!touched) return 'form-control border-start-0';
    return error
      ? 'form-control border-start-0 is-invalid'
      : 'form-control border-start-0 is-valid';
  };


  const porcentaje = fortaleza.nivel ? (fortaleza.nivel / 5) * 100 : 0;

  return (
    <div className="mb-4">
      <label htmlFor={id} className="form-label fw-semibold text-secondary">
        Contraseña
      </label>


      <div className="input-group">

        <span className="input-group-text bg-light border-end-0">
          <i className="bi bi-lock text-muted"></i>
        </span>


        <input
          id={id}
          type={mostrar ? 'text' : 'password'}
          className={getInputClass()}
          value={value}
          placeholder="Mínimo 8 caracteres"
          onChange={onChange}
          onBlur={onBlur}
          aria-describedby={`${id}-feedback ${id}-fortaleza`}
          autoComplete="new-password"
        />


        <button
          type="button"
          className="btn btn-outline-secondary border-start-0"
          onClick={() => setMostrar((prev) => !prev)}
          aria-label={mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          title={mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        >
          <i className={`bi ${mostrar ? 'bi-eye-slash' : 'bi-eye'}`}></i>
        </button>


        {touched && error && (
          <div id={`${id}-feedback`} className="invalid-feedback d-block">
            <i className="bi bi-exclamation-circle me-1"></i>
            {error}
          </div>
        )}
      </div>


      {touched && !error && (
        <div className="valid-feedback d-block text-success small">
          <i className="bi bi-check-circle me-1"></i>
          ¡Contraseña segura!
        </div>
      )}


      {value.length > 0 && (
        <div id={`${id}-fortaleza`} className="mt-2">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <small className="text-muted">Fortaleza:</small>
            <small className={`fw-semibold text-${fortaleza.color || 'muted'}`}>
              {fortaleza.etiqueta}
            </small>
          </div>
          <div
            className="progress"
            style={{ height: '6px' }}
            role="progressbar"
            aria-valuenow={porcentaje}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className={`progress-bar bg-${fortaleza.color || 'secondary'}`}
              style={{ width: `${porcentaje}%`, transition: 'width 0.4s ease' }}
            ></div>
          </div>


          <ul className="list-unstyled mt-2 mb-0 small">
            <RequisitoItem
              cumplido={value.length >= 8}
              texto="Al menos 8 caracteres"
            />
            <RequisitoItem
              cumplido={/[A-Z]/.test(value)}
              texto="Al menos una mayúscula (A-Z)"
            />
            <RequisitoItem
              cumplido={/[0-9]/.test(value)}
              texto="Al menos un número (0-9)"
            />
            <RequisitoItem
              cumplido={/[^a-zA-Z0-9]/.test(value)}
              texto="Carácter especial (!@#$…) — recomendado"
            />
          </ul>
        </div>
      )}
    </div>
  );
};


const RequisitoItem = ({ cumplido, texto }) => (
  <li className={`d-flex align-items-center gap-1 ${cumplido ? 'text-success' : 'text-muted'}`}>
    <i className={`bi ${cumplido ? 'bi-check-circle-fill' : 'bi-circle'} small`}></i>
    <span>{texto}</span>
  </li>
);

export default PasswordInput;
