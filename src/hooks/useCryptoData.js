import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTopCoins } from '../services/cryptoAPI'
import { setCoins, setLoading, setError } from '../features/cryptoSlice'

const MOCK_COINS = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: 'https://assets.coincap.io/assets/icons/btc@2x.png', current_price: 67000, price_change_percentage_24h: 2.4, market_cap: 1300000000000, total_volume: 28000000000 },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: 'https://assets.coincap.io/assets/icons/eth@2x.png', current_price: 3500, price_change_percentage_24h: -1.2, market_cap: 420000000000, total_volume: 15000000000 },
    { id: 'solana', name: 'Solana', symbol: 'SOL', image: 'https://assets.coincap.io/assets/icons/sol@2x.png', current_price: 180, price_change_percentage_24h: 5.1, market_cap: 78000000000, total_volume: 4000000000 },
    { id: 'binancecoin', name: 'BNB', symbol: 'BNB', image: 'https://assets.coincap.io/assets/icons/bnb@2x.png', current_price: 580, price_change_percentage_24h: 0.8, market_cap: 85000000000, total_volume: 2000000000 },
    { id: 'cardano', name: 'Cardano', symbol: 'ADA', image: 'https://assets.coincap.io/assets/icons/ada@2x.png', current_price: 0.45, price_change_percentage_24h: -0.5, market_cap: 16000000000, total_volume: 500000000 },
]

const useCryptoData = () => {
    const dispatch = useDispatch()
    const { coins, loading, error } = useSelector(state => state.crypto)

    const loadCoins = async () => {
        try {
            dispatch(setLoading(true))
            console.log('Fetching live prices...')
            const data = await fetchTopCoins()
            console.log('Live data received:', data)
            dispatch(setCoins(data))
        } catch (err) {
            console.error('API failed, using mock data:', err.message)
            dispatch(setCoins(MOCK_COINS))
        } finally {
            dispatch(setLoading(false))
        }
    }

    useEffect(() => {
        loadCoins()
        const interval = setInterval(loadCoins, 60000)
        return () => clearInterval(interval)
    }, [])

    return { coins, loading, error }
}

export default useCryptoData
