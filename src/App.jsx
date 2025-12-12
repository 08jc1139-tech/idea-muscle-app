import React, { useState } from 'react'
import Layout from './components/Layout'
import { useApp } from './context/AppContext'
import Home from './screens/Home'
import PreStart from './screens/PreStart'
import ActiveTraining from './screens/ActiveTraining'
import ResultInfo from './screens/ResultInfo'
import History from './screens/History'
import { getRandomModule } from './data/static'

function App() {
  const { user, saveSession } = useApp();
  const [screen, setScreen] = useState('home'); // 'home', 'pre-start', 'training', 'result', 'history'
  const [currentSessionData, setCurrentSessionData] = useState(null);

  // Safety check
  if (!user) return null;

  // Navigation Logic
  const handleStartRequest = () => {
    // Generate random module here
    const moduleConfig = getRandomModule();
    setCurrentSessionData({
      moduleConfig: moduleConfig,
      startTime: null
    });
    setScreen('pre-start');
  };

  const handleStartTraining = () => {
    // Start timing
    setCurrentSessionData(prev => ({
      ...prev,
      startTime: Date.now()
    }));
    setScreen('training');
  };

  const handleFinishTraining = (ideas) => {
    // Capture the results
    setCurrentSessionData(prev => ({
      ...prev,
      ideas,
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

  const handleHistory = () => {
    setScreen('history');
  }

  // Screen Rendering
  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <Home onStart={handleStartRequest} onHistory={handleHistory} />;
      case 'pre-start':
        return <PreStart
          moduleConfig={currentSessionData?.moduleConfig}
          onStartSession={handleStartTraining}
          onBack={handleBackToHome}
        />;
      case 'training':
        return <ActiveTraining
          moduleConfig={currentSessionData?.moduleConfig}
          onFinish={handleFinishTraining}
        />;
      case 'result':
        return <ResultInfo
          sessionData={currentSessionData}
          onSave={handleSaveAndClose}
        />;
      case 'history':
        return <History onBack={handleBackToHome} />;
      default:
        return <Home onStart={handleStartRequest} onHistory={handleHistory} />;
    }
  };

  return (
    <Layout>
      {renderScreen()}
    </Layout>
  )
}

export default App
