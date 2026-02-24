import React, { useState } from 'react';
import { LayoutDashboard, ClipboardList, Settings, BarChart3, TrendingUp, ShieldAlert, DollarSign } from 'lucide-react';
import PredictionForm from './components/PredictionForm';
import Dashboard from './components/Dashboard';
import ResultsDisplay from './components/ResultsDisplay';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [predictionResult, setPredictionResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePrediction = (result) => {
    setPredictionResult(result);
    setActiveTab('results');
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-primary-dark text-white flex-shrink-0 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">CustIntel</span>
        </div>

        <nav className="flex-1 px-4 mt-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 shadow-lg' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('predict')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mt-2 transition-all ${activeTab === 'predict' ? 'bg-indigo-600 shadow-lg' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
          >
            <ClipboardList size={20} />
            <span className="font-medium">Predictor</span>
          </button>
          {predictionResult && (
            <button
              onClick={() => setActiveTab('results')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mt-2 transition-all ${activeTab === 'results' ? 'bg-indigo-600 shadow-lg' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
            >
              <BarChart3 size={20} />
              <span className="font-medium">Insights</span>
            </button>
          )}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-all">
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-10 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-sm font-semibold text-gray-700">Administrator</span>
              <span className="text-xs text-gray-500">Global View</span>
            </div>
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard onStartPredict={() => setActiveTab('predict')} />}
          {activeTab === 'predict' && (
            <PredictionForm
              onPrediction={handlePrediction}
              setIsLoading={setIsLoading}
              isLoading={isLoading}
              setError={setError}
            />
          )}
          {activeTab === 'results' && predictionResult && (
            <ResultsDisplay result={predictionResult} onReset={() => setActiveTab('predict')} />
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3 animate-fade-in">
              <ShieldAlert size={20} />
              <p>{error}</p>
              <button className="ml-auto text-red-500 hover:text-red-700" onClick={() => setError(null)}>X</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
