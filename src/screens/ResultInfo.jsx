import React, { useState } from 'react';

const RatingInput = ({ label, value, onChange }) => (
    <div style={{ marginBottom: 'var(--spacing-md)' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {label}: <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>{value}</span>
        </label>
        <div style={{ display: 'flex', gap: '8px' }}>
            {[1, 2, 3, 4, 5].map((num) => (
                <button
                    key={num}
                    onClick={() => onChange(num)}
                    style={{
                        flex: 1,
                        padding: '12px',
                        backgroundColor: value === num ? 'var(--primary)' : 'var(--bg-input)',
                        color: value === num ? 'white' : 'var(--text-muted)',
                        border: value === num ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: 'bold',
                        transition: 'all 0.2s'
                    }}
                >
                    {num}
                </button>
            ))}
        </div>
    </div>
);

const ResultInfo = ({ sessionData, onSave }) => {
    const [fun, setFun] = useState(3);
    const [difficulty, setDifficulty] = useState(3);

    const { ideas, words, constraints } = sessionData;

    const handleSave = () => {
        onSave({
            fun,
            difficulty
        });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-lg)' }}>

            <div style={{ textAlign: 'center', marginTop: 'var(--spacing-md)' }}>
                <h2 style={{ fontSize: '2rem' }}>Session Complete!</h2>
                <p style={{ color: 'var(--text-muted)' }}>
                    You generated <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>{ideas.length}</span> ideas.
                </p>
            </div>

            {/* Review Section */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--spacing-md)',
                backgroundColor: 'var(--bg-card)'
            }}>
                <h3 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-md)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                    Idea Review
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {ideas.map((idea, idx) => (
                        <li key={idx} style={{
                            marginBottom: '12px',
                            paddingBottom: '12px',
                            borderBottom: '1px solid var(--border-color)',
                            fontSize: '1rem'
                        }}>
                            {idea.content}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Evaluation Section */}
            <div>
                <RatingInput label="Fun" value={fun} onChange={setFun} />
                <RatingInput label="Difficulty" value={difficulty} onChange={setDifficulty} />
            </div>

            {/* Action */}
            <button
                onClick={handleSave}
                style={{
                    width: '100%',
                    padding: '16px',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '1.1rem',
                    borderRadius: 'var(--radius-sm)',
                    boxShadow: '0 0 20px rgba(123, 97, 255, 0.3)'
                }}
            >
                SAVE & FINISH
            </button>

        </div>
    );
};

export default ResultInfo;
