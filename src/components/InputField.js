import React from 'react';

const InputField = ({
  id,
  label,
  type = 'text',
  value,
  placeholder,
  error,
  touched,
  iconClass,
  onChange,
  onBlur,
}) => {
  const getInputClass = () => {
    if (!touched) return 'form-control';
    return error ? 'form-control is-invalid' : 'form-control is-valid';
  };

  return (
    <div className="mb-4">
      <label htmlFor={id} className="form-label fw-semibold text-secondary">
        {label}
      </label>

      <div className="input-group">
        {iconClass && (
          <span className="input-group-text bg-light border-end-0">
            <i className={`bi ${iconClass} text-muted`}></i>
          </span>
        )}

        <input
          id={id}
          type={type}
          className={`${getInputClass()} ${iconClass ? 'border-start-0' : ''}`}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          aria-describedby={`${id}-feedback`}
          autoComplete={type === 'email' ? 'email' : 'off'}
        />

        {touched && !error && (
          <span className="input-group-text bg-success bg-opacity-10 border-success text-success">
            <i className="bi bi-check-circle-fill"></i>
          </span>
        )}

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
          ¡Campo válido!
        </div>
      )}
    </div>
  );
};

export default InputField;
