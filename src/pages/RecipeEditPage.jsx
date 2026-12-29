
import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { getRecipeById, updateRecipe } from '../lib/recipes'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import FormInput from '../components/FormInput'
import FormTextarea from '../components/FormTextarea'
import Button from '../components/Button'

export default function RecipeEditPage({
  uid,
  authLoading,
  authError
}) {
  const { id } = useParams()
  const [result, setResult] = useState(null)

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
          setResult({
            id,
            uid,
            recipe: null,
            error: err.message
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

  return (
    <section className="page">
      <h1>✏️ 레시피 수정</h1>

      <p>기존 홈카페 레시피를 수정하는 공간입니다.</p>

      {authLoading ? (
        <Loading message="사용자 인증 중입니다..." />
      ) : authError ? (
        <ErrorMessage message={`인증 오류: ${authError}`} />
      ) : !uid ? (
        <ErrorMessage message="인증 정보가 없습니다." />
      ) : !currentResult ? (
        <Loading message="기존 레시피를 불러오는 중입니다..." />
      ) : currentResult.error ? (
        <ErrorMessage
          message={`레시피를 불러오지 못했습니다. ${currentResult.error}`}
        />
      ) : !currentResult.recipe ? (
        <EmptyState
          title="레시피를 찾을 수 없습니다."
          message="레시피 목록에서 다시 선택해 주세요."
        />
      ) : (
        <RecipeEditForm
          key={`${uid}:${id}`}
          recipe={currentResult.recipe}
          id={id}
          uid={uid}
        />
      )}

      <p>
        <Link to={`/recipes/${id}`}>
          상세 페이지로 돌아가기
        </Link>
      </p>
    </section>
  )
}

function RecipeEditForm({ recipe, id, uid }) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: recipe.name ?? '',
    ingredients: recipe.ingredients ?? '',
    instructions: recipe.instructions ?? ''
  })

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: ''
    }))

    setSubmitError('')
  }

  function validate() {
    const nextErrors = {}

    if (!form.name.trim()) {
      nextErrors.name = '레시피 이름을 입력해 주세요.'
    }

    if (!form.ingredients.trim()) {
      nextErrors.ingredients = '재료를 입력해 주세요.'
    }

    if (!form.instructions.trim()) {
      nextErrors.instructions = '만드는 방법을 입력해 주세요.'
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) {
      return
    }

    setSubmitError('')

    if (!validate()) {
      return
    }

    setSubmitting(true)

    try {
      await updateRecipe(id, form, uid)
      navigate(`/recipes/${id}`)
    } catch (err) {
      setSubmitError(
        '레시피 수정에 실패했습니다. ' + err.message
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      className="recipe-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <fieldset disabled={submitting}>
        <FormInput
          label="레시피 이름"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          required
        />

        <FormTextarea
          label="재료"
          name="ingredients"
          value={form.ingredients}
          onChange={handleChange}
          error={errors.ingredients}
          rows={4}
          required
        />

        <FormTextarea
          label="만드는 방법"
          name="instructions"
          value={form.instructions}
          onChange={handleChange}
          error={errors.instructions}
          rows={6}
          required
        />

        <Button
          type="submit"
          disabled={submitting}
        >
          {submitting
            ? '수정 중...'
            : '레시피 수정하기'}
        </Button>
      </fieldset>

      {submitting && (
        <Loading message="변경 내용을 저장하고 있습니다..." />
      )}

      {submitError && (
        <ErrorMessage message={submitError} />
      )}
    </form>
  )
}
