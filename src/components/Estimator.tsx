import React, { useState } from 'react';
import { useCarbon } from '../context/CarbonContext';
import { Globe, Zap, Car, Utensils, Flame, Droplets, Trash2, Recycle, Users, ArrowRight, ArrowLeft } from 'lucide-react';

export const Estimator: React.FC = () => {
  const { inputs, updateInputs } = useCarbon();
  const [activeTab, setActiveTab] = useState<'country' | 'energy' | 'transport' | 'diet'>('country');

  const handleEnergyChange = (key: string, value: number) => {
    updateInputs('energy', { [key]: value });
  };

  const handleTransportChange = (key: string, value: any) => {
    updateInputs('transport', { [key]: value });
  };

  const handleDietWasteChange = (key: string, value: any) => {
    updateInputs('dietWaste', { [key]: value });
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ marginBottom: '8px', fontSize: '1.8rem', background: 'linear-gradient(135deg, #00f5a0 0%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Carbon Calculator
      </h2>
      <p style={{ fontSize: '0.95rem', marginBottom: '24px', color: 'var(--text-secondary)' }}>
        Provide details about your daily habits to evaluate your personalized CO₂e impact.
      </p>

      {/* Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '24px' }}>
        {(['country', 'energy', 'transport', 'diet'] as const).map(tab => (
          <button
            key={tab}
            className={`btn-secondary ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 4px',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontWeight: 600,
              borderRadius: 'var(--radius-sm)',
              borderBottom: activeTab === tab ? '2px solid var(--color-mint)' : '1px solid var(--glass-border)',
              background: activeTab === tab ? 'rgba(0, 245, 160, 0.08)' : 'transparent',
              color: activeTab === tab ? 'var(--color-mint)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            {tab === 'country' && <Globe size={14} />}
            {tab === 'energy' && <Zap size={14} />}
            {tab === 'transport' && <Car size={14} />}
            {tab === 'diet' && <Utensils size={14} />}
            <span className="tab-label-text" style={{ display: 'inline' }}>
              {tab === 'country' ? 'Region' : tab === 'energy' ? 'Energy' : tab === 'transport' ? 'Travel' : 'Lifestyle'}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* Tab 1: Country Grid Selection */}
        {activeTab === 'country' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Globe size={18} color="var(--color-cyan)" />
              Select Grid Location Baseline
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Electricity grid carbon intensity varies heavily between regions. Select your location for grid-specific carbon multipliers.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
              {[
                { id: 'global', name: 'Global Baseline', desc: 'Average worldwide energy mix (0.475 kg CO₂e/kWh)', countryCode: 'GL' },
                { id: 'india', name: 'India Grid Mix', desc: 'Coal-heavy grid profile (0.820 kg CO₂e/kWh)', countryCode: 'IN' },
                { id: 'usa', name: 'USA Grid Mix', desc: 'Gas and renewable mix profile (0.380 kg CO₂e/kWh)', countryCode: 'US' },
              ].map(opt => (
                <div
                  key={opt.id}
                  className={`glass-card-interactive ${inputs.country === opt.id ? 'active' : ''}`}
                  onClick={() => updateInputs('country', opt.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '16px',
                    textAlign: 'left',
                    borderRadius: 'var(--radius-md)'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: inputs.country === opt.id ? 'var(--color-mint)' : 'var(--bg-tertiary)',
                    color: inputs.country === opt.id ? '#050505' : 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.9rem'
                  }}>
                    {opt.countryCode}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{opt.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{opt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ marginTop: '12px' }} onClick={() => setActiveTab('energy')}>
              Next Step: Home Energy <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Tab 2: Home Energy */}
        {activeTab === 'energy' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={18} color="var(--color-mint)" />
              Home Energy Footprint
            </h3>

            {/* Electricity Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Zap size={14} color="var(--color-mint)" /> Electricity
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-mint)' }}>{inputs.energy.electricityKWh} kWh/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={inputs.energy.electricityKWh}
                onChange={e => handleEnergyChange('electricityKWh', Number(e.target.value))}
              />
            </div>

            {/* Natural Gas Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Flame size={14} color="var(--color-cyan)" /> Natural Gas
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-cyan)' }}>{inputs.energy.naturalGasKWh} kWh/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="2000"
                step="20"
                value={inputs.energy.naturalGasKWh}
                onChange={e => handleEnergyChange('naturalGasKWh', Number(e.target.value))}
              />
            </div>

            {/* LPG Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Flame size={14} color="var(--color-blue)" /> Cooking Gas / LPG
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-blue)' }}>{inputs.energy.lpgLiters} L/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="2"
                value={inputs.energy.lpgLiters}
                onChange={e => handleEnergyChange('lpgLiters', Number(e.target.value))}
              />
            </div>

            {/* Household Size Selector */}
            <div style={{ marginTop: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                <Users size={14} /> Household Size
              </label>
              <select
                value={inputs.energy.householdSize}
                onChange={e => handleEnergyChange('householdSize', Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Resident (Solo)' : `Residents (${num} people)`}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setActiveTab('country')}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn-primary" style={{ flex: 2 }} onClick={() => setActiveTab('transport')}>
                Next: Travel <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Transportation */}
        {activeTab === 'transport' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Car size={18} color="var(--color-rose)" />
              Transportation & Travel Logs
            </h3>

            {/* Car Vehicle Selection */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Primary Car Type
                </label>
                <select
                  value={inputs.transport.carType}
                  onChange={e => handleTransportChange('carType', e.target.value)}
                >
                  <option value="none">No Private Vehicle</option>
                  <option value="petrol_small">Small Petrol Car</option>
                  <option value="petrol_medium">Medium Petrol Car</option>
                  <option value="diesel_medium">Medium Diesel Car</option>
                  <option value="hybrid">Hybrid / PHEV Car</option>
                  <option value="electric">Electric Vehicle (EV)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Annual Car Distance
                </label>
                <input
                  type="number"
                  disabled={inputs.transport.carType === 'none'}
                  value={inputs.transport.carKmPerYear}
                  min="0"
                  onChange={e => handleTransportChange('carKmPerYear', Math.max(0, Number(e.target.value)))}
                  placeholder="km / year"
                />
              </div>
            </div>

            {/* Public Transit Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Bus Commute (km/week)</span>
                <span style={{ fontWeight: 600, color: 'var(--color-cyan)' }}>{inputs.transport.publicTransitKmPerWeek} km</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="5"
                value={inputs.transport.publicTransitKmPerWeek}
                onChange={e => handleTransportChange('publicTransitKmPerWeek', Number(e.target.value))}
              />
            </div>

            {/* Train Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Train / Subway (km/week)</span>
                <span style={{ fontWeight: 600, color: 'var(--color-blue)' }}>{inputs.transport.trainKmPerWeek} km</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="5"
                value={inputs.transport.trainKmPerWeek}
                onChange={e => handleTransportChange('trainKmPerWeek', Number(e.target.value))}
              />
            </div>

            {/* Flights Counters */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Short flights/yr (&lt;3 hrs)
                </label>
                <input
                  type="number"
                  value={inputs.transport.shortHaulFlights}
                  min="0"
                  onChange={e => handleTransportChange('shortHaulFlights', Math.max(0, Number(e.target.value)))}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Long flights/yr (&gt;=3 hrs)
                </label>
                <input
                  type="number"
                  value={inputs.transport.longHaulFlights}
                  min="0"
                  onChange={e => handleTransportChange('longHaulFlights', Math.max(0, Number(e.target.value)))}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setActiveTab('energy')}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn-primary" style={{ flex: 2 }} onClick={() => setActiveTab('diet')}>
                Next: Diet & Waste <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Diet, Waste & Water */}
        {activeTab === 'diet' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Utensils size={18} color="var(--color-amber)" />
              Diet, Waste & Consumption
            </h3>

            {/* Diet Choice Selection */}
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Primary Diet Type
              </label>
              <select
                value={inputs.dietWaste.dietType}
                onChange={e => handleDietWasteChange('dietType', e.target.value)}
              >
                <option value="meat_heavy">Meat Lover (Heavy Red Meat / Poultry)</option>
                <option value="meat_average">Standard Balanced Meat Diet</option>
                <option value="vegetarian">Vegetarian (No meat, eggs/dairy ok)</option>
                <option value="vegan">Vegan (Entirely Plant-Based)</option>
              </select>
            </div>

            {/* Waste generated */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Trash2 size={14} color="var(--color-amber)" /> Weekly Landfill Waste
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-amber)' }}>{inputs.dietWaste.wasteKgPerWeek} kg</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={inputs.dietWaste.wasteKgPerWeek}
                onChange={e => handleDietWasteChange('wasteKgPerWeek', Number(e.target.value))}
              />
            </div>

            {/* Recycling Rate */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Recycle size={14} color="var(--color-mint)" /> Recycling Rate
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-mint)' }}>{inputs.dietWaste.recyclingRate}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={inputs.dietWaste.recyclingRate}
                onChange={e => handleDietWasteChange('recyclingRate', Number(e.target.value))}
              />
            </div>

            {/* Water slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Droplets size={14} color="var(--color-cyan)" /> Water Consumption
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-cyan)' }}>{inputs.dietWaste.waterLitersPerDay} L/day</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={inputs.dietWaste.waterLitersPerDay}
                onChange={e => handleDietWasteChange('waterLitersPerDay', Number(e.target.value))}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setActiveTab('transport')}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn-primary" style={{ flex: 2 }} onClick={() => setActiveTab('country')}>
                Review Grid <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
