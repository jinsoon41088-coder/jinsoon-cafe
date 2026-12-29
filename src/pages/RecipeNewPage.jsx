
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createRecipe } from '../lib/recipes'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import FormInput from '../components/FormInput'
import FormTextarea from '../components/FormTextarea'
import Button from '../components/Button'

export default function RecipeNewPage({
  uid,
  authLoading,
  authError
}) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    ingredients: '',
    instructions: ''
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

    if (submitting || authLoading) {
      return
    }

    setSubmitError('')

    if (authError || !uid) {
      setSubmitError('사용자 인증 정보를 확인해 주세요.')
      return
    }

    if (!validate()) {
      return
    }

    setSubmitting(true)

    try {
      await createRecipe(form, uid)
      navigate('/recipes')
    } catch (error) {
      setSubmitError(
        '레시피 등록에 실패했습니다. ' + error.message
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="page">
      <h1>➕ 레시피 등록</h1>

      <p>새로운 홈카페 레시피를 등록하는 공간입니다.</p>

      {authLoading ? (
        <Loading message="사용자 인증 중입니다..." />
      ) : authError ? (
        <ErrorMessage message={`인증 오류: ${authError}`} />
      ) : !uid ? (
        <ErrorMessage message="인증 정보가 없습니다." />
      ) : null}

      <form
        className="recipe-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <fieldset
          disabled={
            submitting ||
            authLoading ||
            Boolean(authError) ||
            !uid
          }
        >
          <FormInput
            label="레시피 이름"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="예: 달콤한 연유라떼"
            required
          />

          <FormTextarea
            label="재료"
            name="ingredients"
            value={form.ingredients}
            onChange={handleChange}
            error={errors.ingredients}
            placeholder="예: 우유, 커피, 연유"
            rows={4}
            required
          />

          <FormTextarea
            label="만드는 방법"
            name="instructions"
            value={form.instructions}
            onChange={handleChange}
            error={errors.instructions}
            placeholder="레시피 만드는 방법을 입력하세요."
            rows={6}
            required
          />

          <Button
            type="submit"
            disabled={
              submitting ||
              authLoading ||
              Boolean(authError) ||
              !uid
            }
          >
            {submitting
              ? '등록 중...'
              : '레시피 등록하기'}
          </Button>
        </fieldset>

        {submitting && (
          <Loading message="레시피를 등록하고 있습니다..." />
        )}

        {submitError && (
          <ErrorMessage message={submitError} />
        )}
      </form>

      {!submitting && (
        <p>
          <Link to="/recipes">
            목록으로 돌아가기
          </Link>
        </p>
      )}
    </section>
  )
}
