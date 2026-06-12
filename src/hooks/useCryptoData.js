import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTopCoins } from '../services/cryptoAPI'
import { setCoins, setLoading, setError } from '../features/cryptoSlice'

const useCryptoData = () => {
    const dispatch = useDispatch()
    const { coins, loading, error } = useSelector(state => state.crypto)

    const loadCoins = async () => {
        try {
            dispatch(setLoading(true))
            const data = await fetchTopCoins()
            dispatch(setCoins(data))
        } catch (err) {
            dispatch(setError('Failed to fetch crypto data'))
        } finally {
            dispatch(setLoading(false))
        }
    }

    useEffect(() => {
        loadCoins()
        // Auto refresh every 60 seconds
        const interval = setInterval(loadCoins, 60000)
        return () => clearInterval(interval)
    }, [])

    return { coins, loading, error }
}

export default useCryptoData