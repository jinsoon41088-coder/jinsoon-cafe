import PageTitle from '../components/PageTitle'
import Button from '../components/Button'

export default function AboutPage() {
  return (
    <section className="page">
      <PageTitle
        title="☕ Jinsoon Cafe 소개"
        subtitle="따뜻하고 달콤한 홈카페 레시피 기록 공간"
      />
      <p>
        React와 Firebase를 활용하여 만드는 홈카페 프로젝트입니다.
      </p>
      <Button to="/">홈으로 돌아가기</Button>
    </section>
  )
}
