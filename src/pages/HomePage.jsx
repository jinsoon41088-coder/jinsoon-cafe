import Button from '../components/Button'

export default function HomePage() {
  return (
    <section id="center">
      <div className="hero">
        <span style={{ fontSize: '100px' }}>☕</span>
      </div>

      <div>
        <h1>Jinsoon Cafe</h1>
        <p>
          저만의 따뜻하고 향기로운 홈카페 레시피 공간입니다.
        </p>
      </div>

      <Button to="/recipes">
        ☕ 나만의 커피 레시피
      </Button>
    </section>
  )
}
