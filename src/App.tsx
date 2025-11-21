import React, { useState } from 'react';
import Header from './components/Header';
import Home from './views/Home';
import ModuleDetail from './views/ModuleDetail';
import StudyBot from './components/StudyBot';
import { courseData } from './data/courseData';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  const handleModuleSelect = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    setCurrentView('module-detail');
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentView('home');
    setSelectedModuleId(null);
  };

  const getSelectedModule = () => {
    return courseData.find(m => m.id === selectedModuleId);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header currentView={currentView} setCurrentView={(view) => {
        if (view === 'home') handleBack();
        // In a larger app, 'modules' could be a list view, here we just go home
        if (view === 'modules') handleBack();
      }} />
      
      <main className="flex-grow">
        {currentView === 'home' && (
          <Home onModuleSelect={handleModuleSelect} />
        )}
        
        {currentView === 'module-detail' && selectedModuleId && (
          <ModuleDetail 
            module={getSelectedModule()!} 
            onBack={handleBack} 
          />
        )}
      </main>

      <StudyBot />
      
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-400">
            EST 590 Study Companion &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;