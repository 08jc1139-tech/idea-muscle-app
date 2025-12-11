import React, { useState, useEffect, useRef } from 'react';
import { WORD_LIST, getRandomItems } from '../data/static';

const ActiveTraining = ({ constraints, onFinish }) => {
    const [words, setWords] = useState([]);
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
    const [isActive, setIsActive] = useState(true);
    const [ideas, setIdeas] = useState([]);
    const [currentInput, setCurrentInput] = useState("");

    // Initialize words
    useEffect(() => {
        setWords(getRandomItems(WORD_LIST, 3));
    }, []);

    // Timer
    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(times => times - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Auto-finish or just stop? For now let's just stop.
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const handleAddIdea = (e) => {
        e.preventDefault();
        if (!currentInput.trim()) return;

        const newIdea = {
            id: Date.now().toString(), // Using simplified ID for MVP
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
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', color: timeLeft < 60 ? '#ff4d4d' : 'var(--text-main)' }}>
                    {formatTime(timeLeft)}
                </div>
                <button
                    onClick={() => onFinish(ideas, words, constraints)}
                    style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-muted)',
                        padding: '8px 16px',
                        fontSize: '0.8rem'
                    }}
                >
                    Finish Early
                </button>
            </div>

            {/* Prompt Section */}
            <div style={{ padding: 'var(--spacing-md) 0' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>RANDOM WORDS</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {words.map((w, i) => (
                        <span key={i} style={{
                            backgroundColor: 'rgba(123, 97, 255, 0.2)',
                            color: 'var(--primary)',
                            padding: '4px 12px',
                            borderRadius: '100px',
                            fontWeight: 'bold'
                        }}>
                            {w}
                        </span>
                    ))}
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '12px', marginBottom: '4px' }}>CONSTRAINTS</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {constraints.map((c, i) => (
                        <span key={i} style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>• {c.text}</span>
                    ))}
                </div>
            </div>

            {/* Input Section */}
            <form onSubmit={handleAddIdea} style={{ marginTop: 'var(--spacing-md)' }}>
                <textarea
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your idea here... (Ctrl+Enter to add)"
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
                        backgroundColor: 'var(--bg-input)',
                        border: '1px solid var(--primary)',
                        color: 'var(--primary)',
                        padding: '12px'
                    }}
                >
                    Add Idea ↵
                </button>
            </form>

            {/* List (Scrollable) */}
            <div style={{ flex: 1, overflowY: 'auto', marginTop: 'var(--spacing-lg)', borderTop: '1px solid var(--border-color)' }}>
                <h4 style={{ margin: 'var(--spacing-md) 0', color: 'var(--text-muted)' }}>Session Ideas ({ideas.length})</h4>
                <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 'var(--spacing-sm)' }}>
                    {ideas.map((idea) => (
                        <div key={idea.id} style={{
                            padding: 'var(--spacing-md)',
                            backgroundColor: 'var(--bg-card)',
                            borderRadius: 'var(--radius-sm)',
                            borderLeft: '2px solid var(--secondary)'
                        }}>
                            {idea.content}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ActiveTraining;
