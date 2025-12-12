import React from 'react';
import { useApp } from '../context/AppContext';

const StatCard = ({ label, value, color }) => (
    <div style={{
        backgroundColor: 'var(--bg-input)',
        padding: 'var(--spacing-md)',
        borderRadius: 'var(--radius-sm)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        border: '1px solid var(--border-color)'
    }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</span>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: color || 'white' }}>{value}</span>
    </div>
);

const Home = ({ onStart, onHistory }) => {
    const { user, sessions } = useApp();

    // Calculate streak (mock logic for now, or simple date check)
    const streak = user?.stats?.consecutiveDays || 0;
    const totalIdeas = user?.stats?.totalIdeas || 0;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
            {/* Greetings Section */}
            <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-sm)' }}>
                        Hello, <span style={{ color: 'var(--primary)' }}>{user.name}</span>.
                    </h2>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Ready to flex your imagination muscles?
                    </p>
                </div>
                <button
                    onClick={onHistory}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: 'var(--bg-input)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-muted)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.9rem',
                        cursor: 'pointer'
                    }}
                >
                    History
                </button>
            </section>

            {/* Stats Row */}
            <section style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                <StatCard label="Streak" value={`${streak} Days`} color="var(--secondary)" />
                <StatCard label="Total Ideas" value={totalIdeas} color="var(--primary)" />
            </section>

            {/* Main Action - Hero Card */}
            <section style={{
                marginTop: 'var(--spacing-md)',
                padding: 'var(--spacing-lg)',
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(22,22,30,1) 0%, rgba(28,28,40,1) 100%)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
            }}>
                <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Random Training</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--spacing-lg)', fontSize: '0.9rem' }}>
                    Random Module • 5 Minutes • Intense
                </p>

                <button
                    onClick={onStart}
                    style={{
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        border: 'none',
                        padding: '16px 40px',
                        fontSize: '1.1rem',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: 'bold',
                        boxShadow: '0 0 15px var(--primary-glow)',
                        transition: 'transform 0.2s',
                        cursor: 'pointer'
                    }}>
                    START SESSION
                </button>
            </section>

            {/* Recent Activity Mini-List */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                    <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>RECENT ACTIVITY</h4>
                </div>
                {sessions.length === 0 ? (
                    <div style={{ padding: 'var(--spacing-md)', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center' }}>
                        No recording yet. Let's make history!
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                        {sessions.slice(0, 3).map(session => (
                            <div key={session.id} style={{
                                padding: 'var(--spacing-md)',
                                backgroundColor: 'var(--bg-card)',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border-color)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{session.moduleConfig?.title || 'Training'}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{session.ideas.length} Ideas</div>
                                </div>
                                <div style={{ fontSize: '1.2rem' }}>
                                    {session.evaluation?.fun >= 4 ? '🔥' : '📝'}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
