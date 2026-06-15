import axios from 'axios'

const BASE_URL = 'https://api.coingecko.com/api/v3'

export const fetchTopCoins = async () => {
    const response = await axios.get(`${BASE_URL}/coins/markets`, {
        params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 20,
            page: 1,
            sparkline: false,
        },
        headers: {
            'x-cg-demo-api-key': 'CG-GwctjcftCme6CJ7Hf9dBaRD6'
        }
    })
    return response.data
}

export const fetchCoinHistory = async (coinId) => {
    const response = await axios.get(
        `${BASE_URL}/coins/${coinId}/market_chart`,
        {
            params: {
                vs_currency: 'usd',
                days: 7,
                interval: 'daily',
            },
            headers: {
                'x-cg-demo-api-key': 'CG-GwctjcftCme6CJ7Hf9dBaRD6'
            }
        }
    )
    return response.data
}