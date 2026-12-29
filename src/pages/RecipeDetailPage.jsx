
import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { getRecipeById, deleteRecipe } from '../lib/recipes'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'

export default function RecipeDetailPage({
  uid,
  authLoading,
  authError
}) {
  const { id } = useParams()
  const navigate = useNavigate()

  const [result, setResult] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  useEffect(() => {
    if (authLoading || authError || !uid || !id) {
      return
    }

    let active = true

    async function loadRecipe() {
      try {
        const data = await getRecipeById(id, uid)

        if (active) {
          setResult({
            id,
            uid,
            recipe: data,
            error: ''
          })
        }
      } catch (err) {
        if (active) {
          const isUnavailable =
            err.code === 'permission-denied' ||
            err.code === 'not-found' ||
            err.message === '레시피를 찾을 수 없습니다.' ||
            err.message === '조회 권한이 없습니다.'

          setResult({
            id,
            uid,
            recipe: null,
            error: isUnavailable
              ? ''
              : err.message || '알 수 없는 오류가 발생했습니다.'
          })
        }
      }
    }

    loadRecipe()

    return () => {
      active = false
    }
  }, [id, uid, authLoading, authError])

  const currentResult =
    result?.id === id && result?.uid === uid
      ? result
      : null

  const recipe = currentResult?.recipe
  const error = currentResult?.error

  async function handleDelete() {
    if (
      deleting ||
      authLoading ||
      authError ||
      !uid ||
      !id ||
      !recipe
    ) {
      return
    }

    const confirmed = window.confirm(
      `"${recipe.name}" 레시피를 정말 삭제하시겠습니까?`
    )

    if (!confirmed) {
      return
    }

    setDeleting(true)
    setDeleteError('')

    try {
      await deleteRecipe(id, uid)
      navigate('/recipes', { replace: true })
    } catch (err) {
      setDeleteError(
        '레시피 삭제에 실패했습니다. ' + err.message
      )
    } finally {
      setDeleting(false)
    }
  }

  return (
    <section className="page">
      <h1>🔍 레시피 상세</h1>

      {authLoading ? (
        <Loading message="사용자 인증 중입니다..." />
      ) : authError ? (
        <ErrorMessage message={`인증 오류: ${authError}`} />
      ) : !uid ? (
        <ErrorMessage message="인증 정보가 없습니다." />
      ) : !currentResult ? (
        <Loading message="레시피를 불러오는 중입니다..." />
      ) : error ? (
        <ErrorMessage
          message={`레시피를 불러오지 못했습니다. ${error}`}
        />
      ) : !recipe ? (
        <EmptyState
          title="레시피를 찾을 수 없습니다."
          message="삭제되었거나 접근 권한이 없는 레시피입니다. 목록에서 다시 선택해 주세요."
        />
      ) : (
        <>
          <div className="recipe-card">
            <div className="recipe-emoji">☕</div>

            <h2>{recipe.name}</h2>

            <h3>🥛 재료</h3>
            <p style={{ whiteSpace: 'pre-wrap' }}>
              {recipe.ingredients}
            </p>

            <h3>📝 만드는 방법</h3>
            <p style={{ whiteSpace: 'pre-wrap' }}>
              {recipe.instructions}
            </p>
          </div>

          {!deleting && (
            <p>
              <Link
                to={`/recipes/${id}/edit`}
                className="recipe-button"
              >
                레시피 수정
              </Link>
            </p>
          )}

          <p>
            <button
              type="button"
              className="recipe-button"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? '삭제 중...' : '레시피 삭제'}
            </button>
          </p>

          {deleting && (
            <Loading message="레시피를 삭제하고 있습니다..." />
          )}

          {deleteError && (
            <ErrorMessage message={deleteError} />
          )}
        </>
      )}

      {!deleting && (
        <p>
          <Link to="/recipes">
            목록으로 돌아가기
          </Link>
        </p>
      )}
    </section>
  )
}
