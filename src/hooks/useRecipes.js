
import { useEffect, useState } from 'react'
import { getRecipes } from '../lib/recipes'

export default function useRecipes(uid) {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)

    useEffect(() => {
        let active = true

        async function loadRecipes() {
            setLoading(true)
            setError('')
            setRecipes([])

            if (!uid) {
                setLoading(false)
                return
            }

            try {
                const data = await getRecipes(uid)

                if (active) {
                    setRecipes(data)
                }
            } catch (err) {
                if (active) {
                    setError(err.message)
                }
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        loadRecipes()

        return () => {
            active = false
        }
    }, [uid, refreshKey])

    function refresh() {
        setRefreshKey((prev) => prev + 1)
    }

    return {
        recipes,
        loading,
        error,
        refresh
    }
}
