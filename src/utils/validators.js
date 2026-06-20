


export const validateNombre = (value) => {
  if (!value || value.trim() === '') {
    return 'El nombre es obligatorio.';
  }
  if (value.trim().length < 3) {
    return 'El nombre debe tener al menos 3 caracteres.';
  }
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) {
    return 'El nombre solo puede contener letras y espacios.';
  }
  return '';
};


export const validateCorreo = (value) => {
  if (!value || value.trim() === '') {
    return 'El correo electrónico es obligatorio.';
  }
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(value.trim())) {
    return 'Ingresa un correo electrónico válido (ej: usuario@dominio.com).';
  }
  return '';
};


export const validateContrasena = (value) => {
  if (!value) {
    return 'La contraseña es obligatoria.';
  }
  if (value.length < 8) {
    return 'La contraseña debe tener al menos 8 caracteres.';
  }
  if (!/[A-Z]/.test(value)) {
    return 'La contraseña debe contener al menos una letra mayúscula.';
  }
  if (!/[0-9]/.test(value)) {
    return 'La contraseña debe contener al menos un número.';
  }
  return '';
};


export const calcularFortaleza = (value) => {
  if (!value) return { nivel: 0, etiqueta: '', color: '' };

  let puntos = 0;
  if (value.length >= 8)  puntos++;
  if (value.length >= 12) puntos++;
  if (/[A-Z]/.test(value)) puntos++;
  if (/[0-9]/.test(value)) puntos++;
  if (/[^a-zA-Z0-9]/.test(value)) puntos++;

  if (puntos <= 1) return { nivel: 1, etiqueta: 'Muy débil', color: 'danger' };
  if (puntos === 2) return { nivel: 2, etiqueta: 'Débil',     color: 'warning' };
  if (puntos === 3) return { nivel: 3, etiqueta: 'Media',     color: 'info' };
  if (puntos === 4) return { nivel: 4, etiqueta: 'Fuerte',    color: 'primary' };
  return              { nivel: 5, etiqueta: 'Muy fuerte', color: 'success' };
};
