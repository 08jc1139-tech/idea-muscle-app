import React, { createContext, useContext, useEffect } from 'react';
import { useStorage } from '../hooks/useStorage';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

export function AppProvider({ children }) {
    // --- User State ---
    const [user, setUser] = useStorage('idea_app_user', null);

    // --- History/Session State ---
    const [sessions, setSessions] = useStorage('idea_app_history', []);

    // Initialize User if not exists
    useEffect(() => {
        if (!user) {
            setUser({
                id: uuidv4(),
                name: 'Thinker',
                preferences: { theme: 'dark', dailyGoal: 5 },
                stats: { totalIdeas: 0, streak: 0, lastSession: null }
            });
        }
    }, [user, setUser]);

    // Actions
    const saveSession = (newSession) => {
        const sessionWithId = { ...newSession, id: uuidv4(), timestamp: Date.now() };

        setSessions(prev => [sessionWithId, ...prev]);

        // Update basic stats
        if (user) {
            setUser(prev => ({
                ...prev,
                stats: {
                    ...prev.stats,
                    totalIdeas: prev.stats.totalIdeas + (newSession.ideas ? newSession.ideas.length : 0),
                    lastSession: new Date().toISOString()
                }
            }));
        }
    };

    const value = {
        user,
        sessions,
        saveSession
    };

    // Prevent flash of null content while initializing user
    if (!user) return null;

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
