import React from 'react';
import { useCarbon } from '../context/CarbonContext';
import { Award, Compass, Bus, Leaf, Recycle, ShieldCheck, CheckSquare, Sparkles, TrendingDown, DollarSign } from 'lucide-react';

export const ActionTracker: React.FC = () => {
  const { committedActions, toggleAction, badges } = useCarbon();

  const completedCount = committedActions.filter(act => act.completed).length;
  const totalCo2Saved = committedActions
    .filter(act => act.completed)
    .reduce((sum, act) => sum + act.co2SavedKgPerYear, 0);

  // SVG Badge Icons Renderer
  const renderBadgeIcon = (icon: string, unlocked: boolean) => {
    const color = unlocked ? 'var(--color-mint)' : 'var(--text-muted)';
    const size = 32;

    switch (icon) {
      case 'scout':
        return <Compass size={size} color={color} />;
      case 'commuter':
        return <Bus size={size} color={color} />;
      case 'plant':
        return <Leaf size={size} color={color} />;
      case 'waste':
        return <Recycle size={size} color={color} />;
      case 'champion':
        return <Award size={size} color={color} />;
      case 'neutralist':
        return <ShieldCheck size={size} color={color} />;
      default:
        return <Award size={size} color={color} />;
    }
  };

  const getCostColor = (cost: string) => {
    if (cost === 'free') return 'var(--color-mint)';
    if (cost === 'low') return 'var(--color-cyan)';
    return 'var(--color-amber)';
  };

  const getImpactBadge = (impact: string) => {
    const bg = impact === 'high' ? 'rgba(244, 63, 94, 0.15)' : impact === 'medium' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)';
    const text = impact === 'high' ? 'var(--color-rose)' : impact === 'medium' ? 'var(--color-amber)' : 'var(--color-emerald)';
    return (
      <span style={{
        padding: '3px 8px',
        borderRadius: '4px',
        fontSize: '0.7rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        backgroundColor: bg,
        color: text,
        border: `1px solid ${text}30`,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px'
      }}>
        <TrendingDown size={10} />
        {impact} Impact
      </span>
    );
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', height: '100%' }}>
      
      {/* Upper Panel: Gamification & Stats */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Award size={22} color="var(--color-mint)" />
          <h2 style={{ fontSize: '1.8rem', background: 'linear-gradient(135deg, #00f5a0 0%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Eco-Action Hub
          </h2>
        </div>
        <p style={{ fontSize: '0.95rem', marginBottom: '24px', color: 'var(--text-secondary)' }}>
          Commit to green lifestyle choices. Track active completions and watch your carbon score drop.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div className="glass-panel" style={{ padding: '16px', textAlign: 'center', backgroundColor: 'rgba(16, 185, 129, 0.03)' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <CheckSquare size={12} color="var(--color-mint)" /> Committed Actions
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-mint)', marginTop: '4px' }}>
              {completedCount} <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-muted)' }}>/ {committedActions.length}</span>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '16px', textAlign: 'center', backgroundColor: 'rgba(6, 186, 212, 0.03)' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <Sparkles size={12} color="var(--color-cyan)" /> Carbon Mitigated
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-cyan)', marginTop: '4px' }}>
              {totalCo2Saved.toLocaleString()} <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-muted)' }}>kg / yr</span>
            </div>
          </div>
        </div>

        {/* Badges Cabinet */}
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px' }}>Environmental Achievement Badges</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px' }}>
          {badges.map(badge => (
            <div
              key={badge.id}
              className="glass-panel"
              style={{
                padding: '12px 8px',
                textAlign: 'center',
                opacity: badge.unlocked ? 1 : 0.45,
                borderWidth: '1px',
                borderColor: badge.unlocked ? 'var(--color-mint)' : 'var(--glass-border)',
                background: badge.unlocked ? 'rgba(0, 245, 160, 0.03)' : 'var(--glass-bg)',
                boxShadow: badge.unlocked ? '0 0 10px rgba(0, 245, 160, 0.05)' : 'none',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                borderRadius: 'var(--radius-md)'
              }}
              title={`${badge.title}: ${badge.description}`}
            >
              {renderBadgeIcon(badge.icon, badge.unlocked)}
              <h4 style={{ fontSize: '0.75rem', marginTop: '8px', color: badge.unlocked ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 600 }}>
                {badge.title}
              </h4>
            </div>
          ))}
        </div>
      </div>

      {/* Lower Panel: Actions Checklist */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '16px' }}>Carbon Mitigation Action Plan</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '400px', paddingRight: '4px' }}>
          {committedActions.map(action => (
            <div
              key={action.id}
              onClick={() => toggleAction(action.id)}
              className="glass-card-interactive"
              style={{
                display: 'flex',
                gap: '16px',
                padding: '16px',
                alignItems: 'flex-start',
                textAlign: 'left',
                borderWidth: '1px',
                borderColor: action.completed ? 'var(--color-mint)' : 'var(--glass-border)',
                background: action.completed ? 'rgba(16, 185, 129, 0.06)' : 'var(--glass-bg)',
                boxShadow: action.completed ? 'var(--shadow-neon-green)' : 'none'
              }}
            >
              {/* Checkbox indicator */}
              <div style={{ marginTop: '2px' }}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '6px',
                  border: `2px solid ${action.completed ? 'var(--color-mint)' : 'var(--text-muted)'}`,
                  backgroundColor: action.completed ? 'var(--color-mint)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s'
                }}>
                  {action.completed && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Action content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '4px' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{action.title}</h4>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    {getImpactBadge(action.impact)}
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: getCostColor(action.cost), display: 'inline-flex', alignItems: 'center' }}>
                      <DollarSign size={10} />
                      {action.cost.toUpperCase()} Cost
                    </span>
                  </div>
                </div>
                
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '4px 0 8px 0' }}>
                  {action.description}
                </p>

                <div style={{ fontSize: '0.8rem', color: 'var(--color-cyan)', fontWeight: 600 }}>
                  🍃 Saves ~{action.co2SavedKgPerYear} kg CO₂e / year
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
