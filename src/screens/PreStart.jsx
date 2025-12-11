import React, { useState, useEffect } from 'react';
import { CONSTRAINTS, getRandomItems } from '../data/static';

const PreStart = ({ onStartSession, onBack }) => {
    const [dailyConstraints, setDailyConstraints] = useState([]);

    useEffect(() => {
        // In a real app, this might be seeded by the date so it's consistent all day
        setDailyConstraints(getRandomItems(CONSTRAINTS, 2));
    }, []);

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--spacing-lg)',
            marginTop: 'var(--spacing-xl)'
        }}>
            <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>Prepare Context</h2>
                <p style={{ color: 'var(--text-muted)' }}>Absorb these constraints before you begin.</p>
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                {dailyConstraints.map((c, index) => (
                    <div key={c.id} style={{
                        padding: '20px',
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--primary)',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: '0 0 10px rgba(123, 97, 255, 0.1)',
                        animation: `fadeIn 0.5s ease-out ${index * 0.2}s backwards` // Simple inline animation hook
                    }}>
                        <div style={{
                            fontSize: '0.8rem',
                            textTransform: 'uppercase',
                            color: 'var(--secondary)',
                            marginBottom: '4px',
                            letterSpacing: '1px'
                        }}>
                            Constraint #{index + 1}
                        </div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                            {c.text}
                        </div>
                    </div>
                ))}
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
                        padding: '16px'
                    }}
                >
                    Back
                </button>
                <button
                    onClick={() => onStartSession(dailyConstraints)}
                    style={{
                        flex: 2,
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        fontWeight: 'bold',
                        padding: '16px',
                        boxShadow: '0 0 15px var(--primary-glow)'
                    }}
                >
                    START TIMER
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
