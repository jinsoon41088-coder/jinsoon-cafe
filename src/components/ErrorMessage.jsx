export default function ErrorMessage({
  message,
  onRetry
}) {
  return (
    <div className="status-box error-message" role="alert">
      <p>⚠️ {message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          다시 시도
        </button>
      )}
    </div>
  )
}
