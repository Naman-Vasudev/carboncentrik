import React from 'react';
import { useCarbon } from '../context/CarbonContext';
import { Sliders, Sun, Zap, Utensils, Recycle, Sparkles } from 'lucide-react';

export const Simulator: React.FC = () => {
  const { emissions, simulatedEmissions, simulatedReductions, updateSimulation } = useCarbon();

  const totalBefore = emissions.total;
  const totalAfter = simulatedEmissions.total;
  const difference = totalBefore - totalAfter;
  const percentReduction = totalBefore > 0 ? Math.round((difference / totalBefore) * 100) : 0;

  return (
    <div className="glass-panel" style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <Sliders size={22} color="var(--color-cyan)" />
        <h2 style={{ fontSize: '1.8rem', background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Offset Simulator
        </h2>
      </div>
      <p style={{ fontSize: '0.95rem', marginBottom: '24px', color: 'var(--text-secondary)' }}>
        Simulate lifestyle updates in real-time. Slide and toggle options to visualize potential emissions savings.
      </p>

      {/* Simulator Results Header */}
      <div className="glass-panel" style={{ padding: '16px', background: 'rgba(6, 186, 212, 0.04)', borderColor: 'rgba(6, 186, 212, 0.15)', marginBottom: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <Sparkles size={12} color="var(--color-cyan)" /> Potential Carbon Savings
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', margin: '8px 0' }}>
          <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-cyan)', textShadow: '0 0 10px rgba(6, 186, 212, 0.3)' }}>
            {(difference / 1000).toFixed(2)}
          </span>
          <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', textAlign: 'left', lineHeight: '1.2' }}>
            tonnes CO₂e<br />saved / year
          </span>
        </div>
        
        {percentReduction > 0 ? (
          <div style={{ fontSize: '0.9rem', color: 'var(--color-mint)', fontWeight: 600 }}>
            📉 Reduces your footprint by {percentReduction}%!
          </div>
        ) : (
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Adjust the toggles and sliders below.
          </div>
        )}

        {/* Visual Progress Bar comparison */}
        <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', marginTop: '16px', overflow: 'hidden', display: 'flex' }}>
          <div style={{ width: `${100 - percentReduction}%`, height: '100%', background: 'linear-gradient(90deg, var(--color-cyan) 0%, var(--color-blue) 100%)', transition: 'width var(--transition-normal)' }} />
          <div style={{ width: `${percentReduction}%`, height: '100%', backgroundColor: 'rgba(255, 255, 255, 0.15)', transition: 'width var(--transition-normal)' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
          <span>Current: {(totalBefore / 1000).toFixed(2)}t</span>
          <span>Simulated Target: {(totalAfter / 1000).toFixed(2)}t</span>
        </div>
      </div>

      {/* Simulator Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, justifyContent: 'center' }}>
        
        {/* Solar Transition Slider */}
        <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Sun size={18} color="var(--color-amber)" />
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Shift to Clean Energy</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Offset electricity grid mix with solar</p>
              </div>
            </div>
            <span style={{ fontWeight: 700, color: 'var(--color-amber)', fontSize: '1.1rem' }}>
              {simulatedReductions.solarTransition}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="10"
            value={simulatedReductions.solarTransition}
            onChange={e => updateSimulation('solarTransition', Number(e.target.value))}
          />
        </div>

        {/* EV Transition Toggle */}
        <div 
          className={`glass-panel glass-card-interactive ${simulatedReductions.evTransition ? 'active' : ''}`}
          onClick={() => updateSimulation('evTransition', !simulatedReductions.evTransition)}
          style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Zap size={18} color="var(--color-mint)" />
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Switch Vehicle to Electric</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Simulate EV running on your grid profile</p>
            </div>
          </div>
          <div style={{
            width: '42px',
            height: '24px',
            borderRadius: '12px',
            backgroundColor: simulatedReductions.evTransition ? 'var(--color-mint)' : 'var(--bg-tertiary)',
            position: 'relative',
            transition: 'background-color 0.3s'
          }}>
            <div style={{
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              position: 'absolute',
              top: '3px',
              left: simulatedReductions.evTransition ? '21px' : '3px',
              transition: 'left 0.3s'
            }} />
          </div>
        </div>

        {/* Dietary shift selection */}
        <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
            <Utensils size={18} color="var(--color-rose)" />
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Transition Diet</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Simulate shift towards low-emission food pathways</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {[
              { id: 'no_change', label: 'No Change' },
              { id: 'vegetarian', label: 'Vegetarian' },
              { id: 'vegan', label: '100% Vegan' },
            ].map(opt => (
              <button
                key={opt.id}
                className={`btn-secondary ${simulatedReductions.dietShift === opt.id ? 'active' : ''}`}
                onClick={() => updateSimulation('dietShift', opt.id)}
                style={{
                  padding: '8px 4px',
                  fontSize: '0.8rem',
                  borderRadius: 'var(--radius-sm)',
                  border: simulatedReductions.dietShift === opt.id ? '1px solid var(--color-mint)' : '1px solid var(--glass-border)',
                  background: simulatedReductions.dietShift === opt.id ? 'rgba(0, 245, 160, 0.08)' : 'transparent',
                  color: simulatedReductions.dietShift === opt.id ? 'var(--color-mint)' : 'var(--text-secondary)'
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Zero waste toggle */}
        <div 
          className={`glass-panel glass-card-interactive ${simulatedReductions.zeroWasteSim ? 'active' : ''}`}
          onClick={() => updateSimulation('zeroWasteSim', !simulatedReductions.zeroWasteSim)}
          style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Recycle size={18} color="var(--color-mint)" />
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Maximize Recycling Rate</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Simulate boosting recycling rate to 80%</p>
            </div>
          </div>
          <div style={{
            width: '42px',
            height: '24px',
            borderRadius: '12px',
            backgroundColor: simulatedReductions.zeroWasteSim ? 'var(--color-mint)' : 'var(--bg-tertiary)',
            position: 'relative',
            transition: 'background-color 0.3s'
          }}>
            <div style={{
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              position: 'absolute',
              top: '3px',
              left: simulatedReductions.zeroWasteSim ? '21px' : '3px',
              transition: 'left 0.3s'
            }} />
          </div>
        </div>

      </div>
    </div>
  );
};
