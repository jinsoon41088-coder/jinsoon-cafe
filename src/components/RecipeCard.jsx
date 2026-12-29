import Button from './Button'

export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <div className="recipe-emoji">
        {recipe.emoji || '☕'}
      </div>
      <h2>{recipe.title}</h2>
      <p>{recipe.description}</p>

      <Button to={`/recipes/${recipe.id}`}>
        자세히 보기
      </Button>
    </article>
  )
}
