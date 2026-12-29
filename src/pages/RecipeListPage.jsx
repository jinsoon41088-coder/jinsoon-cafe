
import PageTitle from '../components/PageTitle'
import Button from '../components/Button'
import RecipeCard from '../components/RecipeCard'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import useRecipes from '../hooks/useRecipes'

export default function RecipeListPage({
  uid,
  authLoading,
  authError
}) {
  const { recipes, loading, error, refresh } = useRecipes(uid)

  return (
    <section className="page">
      <PageTitle
        title="📚 레시피 목록"
        subtitle="나만의 홈카페 레시피를 모아 보세요."
      />

      <Button to="/recipes/new">
        새 레시피 등록
      </Button>

      {authLoading ? (
        <Loading message="사용자 인증 중입니다..." />
      ) : authError ? (
        <ErrorMessage message={`인증 오류: ${authError}`} />
      ) : !uid ? (
        <ErrorMessage message="인증 정보가 없습니다." />
      ) : loading ? (
        <Loading message="레시피를 불러오는 중입니다..." />
      ) : error ? (
        <ErrorMessage
          message={`레시피를 불러오지 못했습니다. ${error}`}
          onRetry={refresh}
        />
      ) : recipes.length === 0 ? (
        <EmptyState
          title="아직 등록된 레시피가 없습니다."
          message="첫 번째 홈카페 레시피를 등록해 보세요."
        />
      ) : (
        <div className="recipe-list">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={{
                ...recipe,
                title: recipe.name,
                description: recipe.ingredients,
                emoji: '☕'
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}
