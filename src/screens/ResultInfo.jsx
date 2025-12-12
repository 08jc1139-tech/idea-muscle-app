import React, { useState, useEffect } from 'react';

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
                        transition: 'all 0.2s',
                        cursor: 'pointer'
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
    const [feedback, setFeedback] = useState([]);

    const { ideas, moduleConfig } = sessionData;

    useEffect(() => {
        // Generate Heuristic Feedback
        const msgs = [];
        const count = ideas.length;

        if (count === 0) {
            msgs.push("アイデアが出ませんでしたが、沈黙もまた思考の一部です。");
        } else if (count < 5) {
            msgs.push("じっくりと考え抜かれたアイデアたちですね。質を重視したセッションでした。");
        } else if (count < 10) {
            msgs.push("良いペースでアイデアが出ています！脳が温まってきています。");
        } else {
            msgs.push("素晴らしい量産力です！フロー状態に入っていましたね。");
        }

        const avgLength = count > 0 ? ideas.reduce((acc, i) => acc + i.content.length, 0) / count : 0;
        if (count > 0 && avgLength > 20) {
            msgs.push("一つ一つのアイデアが具体的に描写されています。");
        } else if (count > 0 && avgLength <= 20) {
            msgs.push("短く簡潔なキーワードで、テンポよく発想できています。");
        }

        setFeedback(msgs);
    }, [ideas]);

    const handleSave = () => {
        onSave({
            fun,
            difficulty,
            feedback // Save the generated feedback too
        });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-lg)' }}>

            <div style={{ textAlign: 'center', marginTop: 'var(--spacing-md)' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>MISSION COMPLETE!</h2>
                <p style={{ color: 'var(--text-muted)' }}>
                    [{moduleConfig?.title}]
                </p>
                <div style={{
                    fontSize: '3.5rem',
                    fontWeight: 'bold',
                    color: 'var(--primary)',
                    textShadow: '0 0 20px rgba(123, 97, 255, 0.4)',
                    margin: '16px 0'
                }}>
                    {ideas.length} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>IDEAS</span>
                </div>
            </div>

            {/* Coach Feedback Section */}
            <div style={{
                padding: '24px',
                background: 'linear-gradient(135deg, rgba(123, 97, 255, 0.1) 0%, rgba(123, 97, 255, 0.05) 100%)',
                border: '1px solid var(--primary)',
                borderRadius: 'var(--radius-md)',
                animation: 'pulse 2s infinite ease-in-out'
            }}>
                <h3 style={{ fontSize: '1rem', color: 'var(--secondary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    AI Coach Analysis
                </h3>
                {feedback.map((msg, i) => (
                    <p key={i} style={{ marginBottom: '4px', lineHeight: '1.5' }}>{msg}</p>
                ))}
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
                    Review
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
                <RatingInput label="楽しさ (Fun)" value={fun} onChange={setFun} />
                <RatingInput label="難易度 (Difficulty)" value={difficulty} onChange={setDifficulty} />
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
                    boxShadow: '0 0 20px rgba(123, 97, 255, 0.3)',
                    cursor: 'pointer'
                }}
            >
                保存して終了
            </button>
            <style>
                {`
                    @keyframes pulse {
                        0% { box-shadow: 0 0 0 0 rgba(123, 97, 255, 0.4); }
                        70% { box-shadow: 0 0 0 10px rgba(123, 97, 255, 0); }
                        100% { box-shadow: 0 0 0 0 rgba(123, 97, 255, 0); }
                    }
                `}
            </style>
        </div>
    );
};

export default ResultInfo;
