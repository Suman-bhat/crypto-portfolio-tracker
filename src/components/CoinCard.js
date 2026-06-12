import React from 'react'
import { useDispatch } from 'react-redux'
import { addToPortfolio } from '../features/cryptoSlice'

const CoinCard = ({ coin }) => {
    const dispatch = useDispatch()
    const isPositive = coin.price_change_percentage_24h >= 0

    return (
        <div style={styles.card}>
            <div style={styles.header}>
                <img src={coin.image} alt={coin.name} style={styles.icon} />
                <div>
                    <h3 style={styles.name}>{coin.name}</h3>
                    <span style={styles.symbol}>{coin.symbol.toUpperCase()}</span>
                </div>
            </div>

            <div style={styles.priceRow}>
                <span style={styles.price}>
                    ${coin.current_price.toLocaleString()}
                </span>
                <span style={{
                    ...styles.change,
                    color: isPositive ? '#16a34a' : '#dc2626'
                }}>
                    {isPositive ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                </span>
            </div>

            <div style={styles.stats}>
                <div>
                    <span style={styles.label}>Market Cap</span>
                    <span style={styles.value}>
                        ${(coin.market_cap / 1e9).toFixed(2)}B
                    </span>
                </div>
                <div>
                    <span style={styles.label}>Volume 24h</span>
                    <span style={styles.value}>
                        ${(coin.total_volume / 1e9).toFixed(2)}B
                    </span>
                </div>
            </div>

            <button
                style={styles.button}
                onClick={() => dispatch(addToPortfolio(coin))}
            >
                + Add to Portfolio
            </button>
        </div>
    )
}

const styles = {
    card: {
        background: '#1e293b',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        border: '1px solid #334155',
    },
    header: { display: 'flex', alignItems: 'center', gap: '12px' },
    icon: { width: '40px', height: '40px', borderRadius: '50%' },
    name: { margin: 0, color: '#f1f5f9', fontSize: '16px', fontWeight: 600 },
    symbol: { color: '#94a3b8', fontSize: '13px' },
    priceRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    price: { color: '#f1f5f9', fontSize: '20px', fontWeight: 700 },
    change: { fontSize: '14px', fontWeight: 600 },
    stats: { display: 'flex', justifyContent: 'space-between' },
    label: { display: 'block', color: '#94a3b8', fontSize: '12px' },
    value: { display: 'block', color: '#f1f5f9', fontSize: '13px', fontWeight: 500 },
    button: {
        background: '#3b82f6',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        padding: '10px',
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: '14px',
    },
}

export default CoinCard