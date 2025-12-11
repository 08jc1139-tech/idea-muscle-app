import React, { useState } from 'react'
import Layout from './components/Layout'
import { useApp } from './context/AppContext'
import Home from './screens/Home'
import PreStart from './screens/PreStart'
import ActiveTraining from './screens/ActiveTraining'
import ResultInfo from './screens/ResultInfo'

function App() {
  const { user, saveSession } = useApp();
  const [screen, setScreen] = useState('home'); // 'home', 'pre-start', 'training', 'result'
  const [currentSessionData, setCurrentSessionData] = useState(null);

  // Safety check
  if (!user) return null;

  // Navigation Logic
  const handleStartRequest = () => {
    setScreen('pre-start');
  };

  const handleStartTraining = (constraints) => {
    // Initialize session data
    setCurrentSessionData({
      constraints,
      words: [], // Will be filled by ActiveTraining or we could move word gen here. 
      // For now, ActiveTraining generates them, so we'll capture them on finish.
      startTime: Date.now()
    });
    setScreen('training');
  };

  const handleFinishTraining = (ideas, words, constraints) => {
    // Capture the results
    setCurrentSessionData(prev => ({
      ...prev,
      ideas,
      words,
      constraints // Ensure we have the latest
    }));
    setScreen('result');
  };

  const handleSaveAndClose = (evaluation) => {
    // Construct final session object
    const finalSession = {
      ...currentSessionData,
      evaluation,
      dateString: new Date().toLocaleDateString()
    };

    // Save to context/storage
    saveSession(finalSession);

    // Reset and go home
    setCurrentSessionData(null);
    setScreen('home');
  };

  const handleBackToHome = () => {
    setScreen('home');
    setCurrentSessionData(null);
  };

  // Screen Rendering
  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <Home onStart={handleStartRequest} />;
      case 'pre-start':
        return <PreStart onStartSession={handleStartTraining} onBack={handleBackToHome} />;
      case 'training':
        return <ActiveTraining
          constraints={currentSessionData?.constraints || []}
          onFinish={handleFinishTraining}
        />;
      case 'result':
        return <ResultInfo
          sessionData={currentSessionData}
          onSave={handleSaveAndClose}
        />;
      default:
        return <Home onStart={handleStartRequest} />;
    }
  };

  return (
    <Layout>
      {renderScreen()}
    </Layout>
  )
}

export default App
