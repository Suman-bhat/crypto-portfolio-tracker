import React from 'react'

const Navbar = ({ activeTab, setActiveTab }) => {
    return (
        <nav style={styles.nav}>
            <div style={styles.brand}>
                📈 CryptoTracker
            </div>
            <div style={styles.tabs}>
                {['Dashboard', 'Portfolio'].map(tab => (
                    <button
                        key={tab}
                        style={{
                            ...styles.tab,
                            background: activeTab === tab ? '#3b82f6' : 'transparent',
                            color: activeTab === tab ? '#fff' : '#94a3b8',
                        }}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>
        </nav>
    )
}

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        background: '#1e293b',
        borderBottom: '1px solid #334155',
        position: 'sticky',
        top: 0,
        zIndex: 100,
    },
    brand: {
        color: '#f1f5f9',
        fontSize: '20px',
        fontWeight: 700,
    },
    tabs: { display: 'flex', gap: '8px' },
    tab: {
        border: 'none',
        borderRadius: '8px',
        padding: '8px 20px',
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: '14px',
        transition: 'all 0.2s',
    },
}

export default Navbar
