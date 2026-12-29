export default function EmptyState({
  title,
  message
}) {
  return (
    <div className="status-box">
      <div className="recipe-emoji">📭</div>
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  )
}
