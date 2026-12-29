import { Link } from 'react-router-dom'

export default function Button({
  children,
  to,
  onClick,
  type = 'button',
  disabled = false
}) {
  if (to && !disabled) {
    return (
      <Link to={to} className="recipe-button">
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className="recipe-button"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
