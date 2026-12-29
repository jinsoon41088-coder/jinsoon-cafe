export default function Loading({
  message = '불러오는 중입니다...'
}) {
  return (
    <div className="status-box" role="status">
      <div className="loading-spinner" />
      <p>{message}</p>
    </div>
  )
}
