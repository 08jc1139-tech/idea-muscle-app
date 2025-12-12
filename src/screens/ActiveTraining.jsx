import React, { useState, useEffect } from 'react';
import { MODULE_TYPES } from '../data/static';

const ActiveTraining = ({ moduleConfig, onFinish }) => {
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes standard
    const [isActive, setIsActive] = useState(true);
    const [ideas, setIdeas] = useState([]);
    const [currentInput, setCurrentInput] = useState("");

    // Timer logic
    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(times => times - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const handleAddIdea = (e) => {
        e.preventDefault();
        if (!currentInput.trim()) return;

        const newIdea = {
            id: Date.now().toString(),
            content: currentInput,
            createdAt: Date.now()
        };

        setIdeas([newIdea, ...ideas]);
        setCurrentInput("");
    };

    const handleKeyDown = (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleAddIdea(e);
        }
    }

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    // Render helper for prompt content
    const renderPrompt = () => {
        const { type, data } = moduleConfig;

        switch (type) {
            case MODULE_TYPES.RANDOM_WORDS:
                return (
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {data.map((w, i) => (
                            <span key={i} style={{
                                backgroundColor: 'rgba(123, 97, 255, 0.2)',
                                color: 'var(--primary)',
                                padding: '8px 16px',
                                borderRadius: '100px',
                                fontWeight: 'bold',
                                fontSize: '1.1rem'
                            }}>
                                {w}
                            </span>
                        ))}
                    </div>
                );
            case MODULE_TYPES.SCENARIO:
            case MODULE_TYPES.OSBORN:
            case MODULE_TYPES.NEGATIVE:
                return (
                    <div style={{
                        padding: '16px',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        borderLeft: '4px solid var(--secondary)',
                        borderRadius: '4px',
                        fontSize: '1.2rem',
                        lineHeight: '1.6'
                    }}>
                        {data[0]}
                    </div>
                );
            default:
                return <div>Unknown Module</div>;
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Top Bar: Timer & Finish */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: 'var(--spacing-md)',
                borderBottom: '1px solid var(--border-color)'
            }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', color: timeLeft < 60 ? '#ff4d4d' : 'var(--text-main)', fontWeight: 'bold' }}>
                    {formatTime(timeLeft)}
                </div>
                <button
                    onClick={() => onFinish(ideas)}
                    style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-muted)',
                        padding: '8px 16px',
                        fontSize: '0.8rem',
                        borderRadius: '4px'
                    }}
                >
                    終了する
                </button>
            </div>

            {/* Prompt Section */}
            <div style={{ padding: 'var(--spacing-md) 0' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {moduleConfig.title}
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                    {moduleConfig.instruction}
                </div>
                {renderPrompt()}
            </div>

            {/* Input Section */}
            <form onSubmit={handleAddIdea} style={{ marginTop: 'var(--spacing-md)' }}>
                <textarea
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="アイデアを入力... (Ctrl+Enter で追加)"
                    rows={3}
                    style={{
                        width: '100%',
                        resize: 'none',
                        fontSize: '1.1rem',
                        marginBottom: 'var(--spacing-sm)'
                    }}
                    autoFocus
                />
                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: '12px',
                        fontWeight: 'bold',
                        letterSpacing: '1px'
                    }}
                    className='accent-button'
                >
                    アイデアを追加 ↵
                </button>
            </form>

            {/* List (Scrollable) */}
            <div style={{ flex: 1, overflowY: 'auto', marginTop: 'var(--spacing-lg)', borderTop: '1px solid var(--border-color)' }}>
                <h4 style={{ margin: 'var(--spacing-md) 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    出たアイデア ({ideas.length})
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 'var(--spacing-sm)' }}>
                    {ideas.map((idea) => (
                        <div key={idea.id} style={{
                            padding: 'var(--spacing-md)',
                            backgroundColor: 'var(--bg-card)',
                            borderRadius: 'var(--radius-sm)',
                            borderLeft: '2px solid var(--secondary)',
                            animation: 'slideIn 0.3s ease-out'
                        }}>
                            {idea.content}
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .accent-button {
                    background-color: var(--bg-input);
                    border: 1px solid var(--primary);
                    color: var(--primary);
                }
                .accent-button:hover {
                    background-color: var(--primary);
                    color: white;
                }
            `}</style>
        </div>
    );
};

export default ActiveTraining;
