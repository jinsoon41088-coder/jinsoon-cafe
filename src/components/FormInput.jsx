
export default function FormInput({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  required = false,
  disabled = false
}) {
  return (
    <div className="form-field form-group">
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${name}-error` : undefined
        }
      />

      {error && (
        <small
          id={`${name}-error`}
          className="field-error form-error"
          role="alert"
        >
          {error}
        </small>
      )}
    </div>
  )
}
