import React from 'react';

const PreStart = ({ moduleConfig, onStartSession, onBack }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--spacing-lg)',
            marginTop: 'var(--spacing-xl)'
        }}>
            <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
                    Ready?
                </h2>
                <p style={{ color: 'var(--text-muted)' }}>
                    今回のトレーニングメニューはこちらです。
                </p>
            </div>

            <div style={{
                width: '100%',
                padding: '32px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--primary)',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 0 20px rgba(123, 97, 255, 0.1)',
                animation: 'fadeIn 0.5s ease-out',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    color: 'var(--secondary)',
                    marginBottom: '16px',
                    letterSpacing: '2px',
                    fontWeight: 'bold'
                }}>
                    MISSION
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '16px' }}>
                    {moduleConfig.title}
                </div>
                <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    {moduleConfig.instruction}
                </div>
            </div>

            <div style={{
                marginTop: 'var(--spacing-xl)',
                display: 'flex',
                gap: 'var(--spacing-md)',
                width: '100%'
            }}>
                <button
                    onClick={onBack}
                    style={{
                        flex: 1,
                        backgroundColor: 'transparent',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-muted)',
                        padding: '16px',
                        borderRadius: 'var(--radius-sm)'
                    }}
                >
                    戻る
                </button>
                <button
                    onClick={() => onStartSession()}
                    style={{
                        flex: 2,
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        fontWeight: 'bold',
                        padding: '16px',
                        boxShadow: '0 0 15px var(--primary-glow)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '1.1rem'
                    }}
                >
                    スタート
                </button>
            </div>

            <style>
                {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
            </style>
        </div>
    );
};

export default PreStart;
