import PageTitle from '../components/PageTitle'
import Button from '../components/Button'

export default function NotFoundPage() {
  return (
    <section className="page">
      <PageTitle
        title="404"
        subtitle="페이지를 찾을 수 없습니다."
      />
      <p>주소를 다시 확인해 주세요.</p>
      <Button to="/">홈으로 돌아가기</Button>
    </section>
  )
}
