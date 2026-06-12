import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromPortfolio } from '../features/cryptoSlice'
import { fetchCoinHistory } from '../services/cryptoAPI'
import {
    LineChart, Line, XAxis, YAxis,
    Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts'

const Portfolio = () => {
    const dispatch = useDispatch()
    const { portfolio } = useSelector(state => state.crypto)
    const [selectedCoin, setSelectedCoin] = useState(null)
    const [chartData, setChartData] = useState([])
    const [chartLoading, setChartLoading] = useState(false)

    const totalValue = portfolio.reduce(
        (sum, coin) => sum + coin.current_price, 0
    )

    useEffect(() => {
        if (!selectedCoin) return
        const loadChart = async () => {
            try {
                setChartLoading(true)
                const data = await fetchCoinHistory(selectedCoin.id)
                const formatted = data.prices.map(([timestamp, price]) => ({
                    date: new Date(timestamp).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric'
                    }),
                    price: parseFloat(price.toFixed(2)),
                }))
                setChartData(formatted)
            } catch (err) {
                console.error('Chart load failed', err)
            } finally {
                setChartLoading(false)
            }
        }
        loadChart()
    }, [selectedCoin])

    if (portfolio.length === 0) {
        return (
            <div style={styles.empty}>
                <p style={styles.emptyText}>
                    No coins in portfolio yet. Add some from the dashboard!
                </p>
            </div>
        )
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>My Portfolio</h2>
                <div style={styles.totalBadge}>
                    Total Value: ${totalValue.toLocaleString()}
                </div>
            </div>

            {/* Coin List */}
            <div style={styles.list}>
                {portfolio.map(coin => (
                    <div
                        key={coin.id}
                        style={{
                            ...styles.coinRow,
                            background: selectedCoin?.id === coin.id
                                ? '#1d4ed8' : '#1e293b',
                        }}
                    >
                        <div style={styles.coinInfo}>
                            <img src={coin.image} alt={coin.name} style={styles.icon} />
                            <div>
                                <p style={styles.coinName}>{coin.name}</p>
                                <p style={styles.coinPrice}>
                                    ${coin.current_price.toLocaleString()}
                                </p>
                            </div>
                        </div>
                        <div style={styles.actions}>
                            <button
                                style={styles.chartBtn}
                                onClick={() => setSelectedCoin(coin)}
                            >
                                📈 Chart
                            </button>
                            <button
                                style={styles.removeBtn}
                                onClick={() => {
                                    dispatch(removeFromPortfolio(coin.id))
                                    if (selectedCoin?.id === coin.id) setSelectedCoin(null)
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Chart */}
            {selectedCoin && (
                <div style={styles.chartContainer}>
                    <h3 style={styles.chartTitle}>
                        {selectedCoin.name} — 7 Day Price Chart
                    </h3>
                    {chartLoading ? (
                        <p style={styles.loadingText}>Loading chart...</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={280}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }}
                                    tickFormatter={v => `$${v.toLocaleString()}`} />
                                <Tooltip
                                    contentStyle={{
                                        background: '#1e293b',
                                        border: '1px solid #334155',
                                        borderRadius: '8px',
                                        color: '#f1f5f9'
                                    }}
                                    formatter={v => [`$${v.toLocaleString()}`, 'Price']}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="price"
                                    stroke="#3b82f6"
                                    strokeWidth={2.5}
                                    dot={{ fill: '#3b82f6', r: 4 }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>
            )}
        </div>
    )
}

const styles = {
    container: { padding: '24px 0' },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    title: { color: '#f1f5f9', fontSize: '22px', fontWeight: 700, margin: 0 },
    totalBadge: {
        background: '#1e293b',
        color: '#3b82f6',
        padding: '8px 16px',
        borderRadius: '8px',
        fontWeight: 700,
        border: '1px solid #334155',
    },
    list: { display: 'flex', flexDirection: 'column', gap: '10px' },
    coinRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 18px',
        borderRadius: '10px',
        border: '1px solid #334155',
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
    coinInfo: { display: 'flex', alignItems: 'center', gap: '12px' },
    icon: { width: '36px', height: '36px', borderRadius: '50%' },
    coinName: { color: '#f1f5f9', margin: 0, fontWeight: 600 },
    coinPrice: { color: '#94a3b8', margin: 0, fontSize: '13px' },
    actions: { display: 'flex', gap: '8px' },
    chartBtn: {
        background: '#1d4ed8',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        padding: '7px 12px',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 600,
    },
    removeBtn: {
        background: '#7f1d1d',
        color: '#fca5a5',
        border: 'none',
        borderRadius: '6px',
        padding: '7px 12px',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 600,
    },
    chartContainer: {
        marginTop: '28px',
        background: '#1e293b',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid #334155',
    },
    chartTitle: { color: '#f1f5f9', margin: '0 0 20px', fontWeight: 600 },
    loadingText: { color: '#94a3b8', textAlign: 'center' },
    empty: {
        padding: '40px',
        textAlign: 'center',
        background: '#1e293b',
        borderRadius: '12px',
        border: '1px solid #334155',
    },
    emptyText: { color: '#94a3b8', fontSize: '16px' },
}

export default Portfolio;
