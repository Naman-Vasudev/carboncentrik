import React, { useState } from 'react';
import { CarbonProvider, useCarbon } from './context/CarbonContext';
import { Estimator } from './components/Estimator';
import { Charts } from './components/Charts';
import { Simulator } from './components/Simulator';
import { ActionTracker } from './components/ActionTracker';
import { References } from './components/References';
import { Leaf, Gauge, Sliders, Award, BookOpen, RefreshCw } from 'lucide-react';

const MainLayout: React.FC = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'simulator' | 'actions' | 'citations'>('dashboard');
  const { emissions, committedActions, resetData } = useCarbon();

  const totalBefore = emissions.total;
  const completedCount = committedActions.filter(act => act.completed).length;

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all inputs and commitments?')) {
      resetData();
    }
  };

  return (
    <div className="dashboard-grid">
      
      {/* Sidebar Navigation */}
      <aside className="glass-panel" style={{
        margin: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--glass-border)',
        height: 'calc(100vh - 32px)',
        position: 'sticky',
        top: '16px',
        zIndex: 10
      }}>
        <div>
          {/* Logo Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--color-mint) 0%, var(--color-cyan) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-neon-green)'
            }}>
              <Leaf size={22} color="#050505" />
            </div>
            <div>
              <h1 style={{ fontSize: '1.4rem', margin: 0, fontWeight: 800, letterSpacing: '-0.03em', background: 'linear-gradient(135deg, #fff 30%, #a0a0a0 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                CarbonCentrik
              </h1>
              <span style={{ fontSize: '0.7rem', color: 'var(--color-mint)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Eco Intelligence
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {/* Dashboard Button */}
            <button
              className={`btn-secondary ${activeView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveView('dashboard')}
              style={{
                justifyContent: 'flex-start',
                width: '100%',
                backgroundColor: activeView === 'dashboard' ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                borderColor: activeView === 'dashboard' ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                color: activeView === 'dashboard' ? 'var(--color-mint)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <Gauge size={18} />
              <span>Calculator</span>
            </button>

            {/* Simulator Button */}
            <button
              className={`btn-secondary ${activeView === 'simulator' ? 'active' : ''}`}
              onClick={() => setActiveView('simulator')}
              style={{
                justifyContent: 'flex-start',
                width: '100%',
                backgroundColor: activeView === 'simulator' ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                borderColor: activeView === 'simulator' ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                color: activeView === 'simulator' ? 'var(--color-cyan)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <Sliders size={18} />
              <span>Offset Simulator</span>
            </button>

            {/* Action Hub Button */}
            <button
              className={`btn-secondary ${activeView === 'actions' ? 'active' : ''}`}
              onClick={() => setActiveView('actions')}
              style={{
                justifyContent: 'flex-start',
                width: '100%',
                backgroundColor: activeView === 'actions' ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                borderColor: activeView === 'actions' ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                color: activeView === 'actions' ? 'var(--color-blue)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <Award size={18} />
              <span>Eco-Action Hub</span>
            </button>

            {/* Citations Button */}
            <button
              className={`btn-secondary ${activeView === 'citations' ? 'active' : ''}`}
              onClick={() => setActiveView('citations')}
              style={{
                justifyContent: 'flex-start',
                width: '100%',
                backgroundColor: activeView === 'citations' ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                borderColor: activeView === 'citations' ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                color: activeView === 'citations' ? 'var(--color-violet)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <BookOpen size={18} />
              <span>Methodology</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Info Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.02)', fontSize: '0.85rem' }}>
            <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>Annual Footprint</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-rose)' }}>
              {(totalBefore / 1000).toFixed(2)} <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}>tonnes</span>
            </div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '8px', marginBottom: '4px' }}>Committed Actions</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-mint)' }}>
              {completedCount} <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}>completed</span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="btn-secondary"
            style={{
              padding: '10px',
              fontSize: '0.8rem',
              color: 'var(--color-rose)',
              borderColor: 'rgba(244, 63, 94, 0.2)',
              justifyContent: 'center',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <RefreshCw size={12} />
            <span>Reset Session</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main style={{
        padding: '16px',
        maxHeight: '100vh',
        overflowY: 'auto',
        width: '100%'
      }}>
        {activeView === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1fr) minmax(320px, 1.2fr)', gap: '20px', height: 'calc(100vh - 32px)' }}>
            <div style={{ height: '100%' }}>
              <Estimator />
            </div>
            <div style={{ height: '100%' }}>
              <Charts />
            </div>
          </div>
        )}

        {activeView === 'simulator' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1fr) minmax(320px, 1.2fr)', gap: '20px', height: 'calc(100vh - 32px)' }}>
            <div style={{ height: '100%' }}>
              <Simulator />
            </div>
            <div style={{ height: '100%' }}>
              <Charts />
            </div>
          </div>
        )}

        {activeView === 'actions' && (
          <div style={{ height: 'calc(100vh - 32px)' }}>
            <ActionTracker />
          </div>
        )}

        {activeView === 'citations' && (
          <div style={{ height: 'calc(100vh - 32px)' }}>
            <References />
          </div>
        )}
      </main>

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CarbonProvider>
      <MainLayout />
    </CarbonProvider>
  );
};

export default App;
