import React from 'react'
import CoinCard from '../components/CoinCard'
import useCryptoData from '../hooks/useCryptoData'

const Dashboard = () => {
    const { coins, loading, error } = useCryptoData()

    if (loading) return (
        <div style={styles.center}>
            <p style={styles.message}>Loading live prices...</p>
        </div>
    )

    if (error) return (
        <div style={styles.center}>
            <p style={{ ...styles.message, color: '#dc2626' }}>{error}</p>
        </div>
    )

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Crypto Portfolio Tracker</h1>
                <p style={styles.subtitle}>
                    Live prices · Auto-refreshes every 60s
                </p>
            </div>
            <div style={styles.grid}>
                {coins.map(coin => (
                    <CoinCard key={coin.id} coin={coin} />
                ))}
            </div>
        </div>
    )
}

const styles = {
    container: {
        minHeight: '100vh',
        background: '#0f172a',
        padding: '32px 24px',
    },
    header: { marginBottom: '32px' },
    title: {
        color: '#f1f5f9',
        fontSize: '28px',
        fontWeight: 700,
        margin: 0,
    },
    subtitle: { color: '#94a3b8', marginTop: '6px' },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
    },
    center: {
        minHeight: '100vh',
        background: '#0f172a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    message: { color: '#94a3b8', fontSize: '18px' },
}

export default Dashboard
