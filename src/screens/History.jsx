import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const History = ({ onBack }) => {
    const { sessions } = useApp();
    const [selectedSession, setSelectedSession] = useState(null);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-md)' }}>

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
                <button
                    onClick={onBack}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '1.5rem',
                        cursor: 'pointer'
                    }}
                >
                    ←
                </button>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Training Logs</h2>
            </div>

            {/* Content Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {selectedSession ? (
                    // Detail View
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s' }}>
                        <button
                            onClick={() => setSelectedSession(null)}
                            style={{
                                alignSelf: 'flex-start',
                                marginBottom: '16px',
                                color: 'var(--primary)',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            Back to List
                        </button>

                        <div style={{
                            padding: '24px',
                            backgroundColor: 'var(--bg-card)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            flex: 1,
                            overflowY: 'auto'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '24px' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{selectedSession.moduleConfig?.title || 'Unknown Module'}</h3>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{selectedSession.dateString}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                                        {selectedSession.ideas?.length || 0} Ideas
                                    </div>
                                    <div style={{ fontSize: '0.9rem' }}>
                                        Fun: {selectedSession.evaluation?.fun}/5
                                    </div>
                                </div>
                            </div>

                            {/* Coach Feedback if exists */}
                            {selectedSession.evaluation?.feedback && selectedSession.evaluation.feedback.length > 0 && (
                                <div style={{
                                    padding: '16px',
                                    backgroundColor: 'rgba(123, 97, 255, 0.1)',
                                    borderRadius: 'var(--radius-sm)',
                                    marginBottom: '24px',
                                    borderLeft: '4px solid var(--primary)'
                                }}>
                                    {selectedSession.evaluation.feedback.map((msg, i) => (
                                        <p key={i} style={{ fontSize: '0.9rem', marginBottom: '4px', lineHeight: '1.5' }}>{msg}</p>
                                    ))}
                                </div>
                            )}

                            <h4 style={{ marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Ideas</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {selectedSession.ideas?.map((idea, idx) => (
                                    <div key={idx} style={{
                                        padding: '12px',
                                        backgroundColor: 'var(--bg-input)',
                                        borderRadius: 'var(--radius-sm)'
                                    }}>
                                        {idea.content}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    // List View
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {sessions.length === 0 ? (
                            <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '40px' }}>
                                No training data yet.
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {sessions.map((session) => (
                                    <div
                                        key={session.id}
                                        onClick={() => setSelectedSession(session)}
                                        style={{
                                            padding: '16px',
                                            backgroundColor: 'var(--bg-card)',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1px solid var(--border-color)',
                                            cursor: 'pointer',
                                            transition: 'transform 0.2s, box-shadow 0.2s',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}
                                        className="history-card"
                                    >
                                        <div>
                                            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                                                {session.moduleConfig?.title || 'Training Session'}
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                {session.dateString}
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
                                                {session.ideas?.length} Ideas
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                Rank: {session.evaluation?.fun >= 4 ? 'S' : session.evaluation?.fun >= 3 ? 'A' : 'B'}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
            <style>{`
                .history-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                    border-color: var(--primary);
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default History;
