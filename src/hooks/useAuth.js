import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth'
import { auth } from '../lib/firebase'

let signInPromise = null

export default function useAuth() {
    const [user, setUser] = useState(null)
    const [loading, setLoadding] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        let active = true
        const unsubscribe = onAuthStateChanged(auth, async (currenUser) => {
            if (!active) return
            if (currenUser) {
                setUser(currenUser)
                setError('')
                setLoadding(false)
                return
            }
            setUser(null)
            setLoadding(true)
            try {
                if (!signInPromise) {
                    signInPromise = signInAnonymously(auth)
                        .finally(() => {
                            signInPromise = null
                        })

                }
                await signInPromise
            } catch (err) {
                if (active) {
                    setError(err.message)
                    setLoadding(false)
                }

            }
        }, (err) => {
            if (active) {
                setError(err.message)
                setLoadding(false)

            }
        })
        return () => {
            active = false
            unsubscribe()
        }
    }, [])
    return { user, uid: user?.uid ?? null, loading, error }
}