import { createSlice } from '@reduxjs/toolkit'

const cryptoSlice = createSlice({
    name: 'crypto',
    initialState: {
        coins: [],
        portfolio: [],
        loading: false,
        error: null,
    },
    reducers: {
        setCoins: (state, action) => {
            state.coins = action.payload
        },
        addToPortfolio: (state, action) => {
            const existing = state.portfolio.find(
                item => item.id === action.payload.id
            )
            if (!existing) {
                state.portfolio.push(action.payload)
            }
        },
        removeFromPortfolio: (state, action) => {
            state.portfolio = state.portfolio.filter(
                item => item.id !== action.payload
            )
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        },
    },
})

export const {
    setCoins,
    addToPortfolio,
    removeFromPortfolio,
    setLoading,
    setError,
} = cryptoSlice.actions

export default cryptoSlice.reducer