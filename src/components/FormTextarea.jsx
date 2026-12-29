
export default function FormTextarea({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  rows = 5,
  required = false,
  disabled = false
}) {
  return (
    <div className="form-field form-group">
      <label htmlFor={name}>{label}</label>

      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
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
