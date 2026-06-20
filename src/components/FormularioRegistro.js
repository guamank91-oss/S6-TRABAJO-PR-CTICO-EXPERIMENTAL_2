

import React, { useState } from 'react';
import InputField from './InputField';
import PasswordInput from './PasswordInput';
import {
  validateNombre,
  validateCorreo,
  validateContrasena,
} from '../utils/validators';


const ESTADO_INICIAL = {
  nombre: { value: '', error: '', touched: false },
  correo: { value: '', error: '', touched: false },
  contrasena: { value: '', error: '', touched: false },
};

const FormularioRegistro = () => {

  const [campos, setCampos] = useState(ESTADO_INICIAL);


  const [estadoEnvio, setEstadoEnvio] = useState('idle');


  const validadores = {
    nombre:    validateNombre,
    correo:    validateCorreo,
    contrasena: validateContrasena,
  };




  const handleChange = (campo) => (e) => {
    const nuevoValor = e.target.value;
    setCampos((prev) => ({
      ...prev,
      [campo]: {
        ...prev[campo],
        value: nuevoValor,
        error: prev[campo].touched ? validadores[campo](nuevoValor) : '',
      },
    }));
  };


  const handleBlur = (campo) => () => {
    const error = validadores[campo](campos[campo].value);
    setCampos((prev) => ({
      ...prev,
      [campo]: { ...prev[campo], touched: true, error },
    }));
  };


  const validarTodo = () => {
    const nuevosCampos = { ...campos };
    let esValido = true;

    Object.keys(campos).forEach((campo) => {
      const error = validadores[campo](campos[campo].value);
      nuevosCampos[campo] = { ...campos[campo], touched: true, error };
      if (error) esValido = false;
    });

    setCampos(nuevosCampos);
    return esValido;
  };


  const formularioValido = () =>
    Object.keys(campos).every(
      (campo) => campos[campo].value && !campos[campo].error
    );


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validarTodo()) return;

    setEstadoEnvio('enviando');


    setTimeout(() => {
      setEstadoEnvio('exito');
    }, 1500);
  };


  const handleReset = () => {
    setCampos(ESTADO_INICIAL);
    setEstadoEnvio('idle');
  };


  if (estadoEnvio === 'exito') {
    return (
      <div className="text-center py-4">
        <div className="mb-4">
          <div
            className="mx-auto d-flex align-items-center justify-content-center rounded-circle bg-success bg-opacity-10"
            style={{ width: '80px', height: '80px' }}
          >
            <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '2.5rem' }}></i>
          </div>
        </div>
        <h3 className="fw-bold text-success mb-2">¡Registro exitoso!</h3>
        <p className="text-muted mb-1">
          Bienvenido, <strong>{campos.nombre.value}</strong>.
        </p>
        <p className="text-muted mb-4">
          Te enviamos un correo de confirmación a{' '}
          <strong>{campos.correo.value}</strong>.
        </p>
        <button
          id="btn-nuevo-registro"
          className="btn btn-outline-primary rounded-pill px-4"
          onClick={handleReset}
        >
          <i className="bi bi-arrow-counterclockwise me-2"></i>
          Nuevo registro
        </button>
      </div>
    );
  }


  return (
    <form
      id="formulario-registro"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de registro de usuario"
    >

      <InputField
        id="input-nombre"
        label="Nombre completo"
        type="text"
        value={campos.nombre.value}
        placeholder="Ej: Juan Pérez"
        error={campos.nombre.error}
        touched={campos.nombre.touched}
        iconClass="bi-person"
        onChange={handleChange('nombre')}
        onBlur={handleBlur('nombre')}
      />


      <InputField
        id="input-correo"
        label="Correo electrónico"
        type="email"
        value={campos.correo.value}
        placeholder="usuario@dominio.com"
        error={campos.correo.error}
        touched={campos.correo.touched}
        iconClass="bi-envelope"
        onChange={handleChange('correo')}
        onBlur={handleBlur('correo')}
      />


      <PasswordInput
        id="input-contrasena"
        value={campos.contrasena.value}
        error={campos.contrasena.error}
        touched={campos.contrasena.touched}
        onChange={handleChange('contrasena')}
        onBlur={handleBlur('contrasena')}
      />


      <hr className="my-4 text-light" />


      <div className="d-grid">
        <button
          id="btn-registrar"
          type="submit"
          className="btn btn-primary btn-lg rounded-pill"
          disabled={estadoEnvio === 'enviando'}
          aria-label="Registrar cuenta"
        >
          {estadoEnvio === 'enviando' ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Registrando…
            </>
          ) : (
            <>
              <i className="bi bi-person-plus-fill me-2"></i>
              Crear cuenta
            </>
          )}
        </button>
      </div>


      {!formularioValido() &&
        (campos.nombre.touched ||
          campos.correo.touched ||
          campos.contrasena.touched) && (
          <p className="text-muted text-center small mt-3 mb-0">
            <i className="bi bi-info-circle me-1"></i>
            Completa todos los campos correctamente para activar el registro.
          </p>
        )}
    </form>
  );
};

export default FormularioRegistro;
