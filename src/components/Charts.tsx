import React from 'react';
import { useCarbon } from '../context/CarbonContext';
import type { CarbonEmissionsBreakdown } from '../context/CarbonContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { TrendingDown, BarChart3, AlertTriangle, Leaf, Globe } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export const Charts: React.FC = () => {
  const { emissions, simulatedEmissions, inputs } = useCarbon();

  const totalValue = emissions.total;
  const simulatedTotal = simulatedEmissions.total;

  const categories = [
    { key: 'electricity', label: 'Electricity', color: '#00f5a0' }, // Mint
    { key: 'gas', label: 'Natural Gas', color: '#06b6d4' },       // Cyan
    { key: 'lpg', label: 'LPG / Oil', color: '#3b82f6' },         // Blue
    { key: 'car', label: 'Private Car', color: '#f43f5e' },       // Rose
    { key: 'transit', label: 'Public Transit', color: '#8b5cf6' },  // Violet
    { key: 'flights', label: 'Flights', color: '#f59e0b' },        // Amber
    { key: 'diet', label: 'Diet & Food', color: '#ec4899' },       // Pink
    { key: 'waste', label: 'Landfill Waste', color: '#10b981' },   // Emerald
    { key: 'water', label: 'Water Usage', color: '#38bdf8' },      // Sky
  ];

  // 1. Doughnut Chart Data Setup
  const activeCategories = categories.filter(
    cat => (emissions[cat.key as keyof CarbonEmissionsBreakdown] || 0) > 0
  );

  const doughnutData = {
    labels: activeCategories.map(cat => cat.label),
    datasets: [
      {
        data: activeCategories.map(cat => emissions[cat.key as keyof CarbonEmissionsBreakdown] || 0),
        backgroundColor: activeCategories.map(cat => cat.color + '20'), // 12% opacity neon
        borderColor: activeCategories.map(cat => cat.color),
        borderWidth: 2,
        hoverBackgroundColor: activeCategories.map(cat => cat.color + '40'),
        hoverBorderColor: '#ffffff',
        hoverBorderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // We render our own HTML legend
      },
      tooltip: {
        backgroundColor: '#0f1524',
        titleFont: { family: 'Outfit', size: 13, weight: 'bold' as const },
        bodyFont: { family: 'Outfit', size: 12 },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: (context: any) => {
            const val = context.raw || 0;
            const pct = totalValue > 0 ? ((val / totalValue) * 100).toFixed(1) : '0';
            return ` ${context.label}: ${(val / 1000).toFixed(2)} t CO₂e (${pct}%)`;
          },
        },
      },
    },
    cutout: '70%',
  };

  // 2. Bar Chart Data Setup (Comparisons)
  // Targets: Paris (<2t), India (1.9t), Global (4.7t), USA (14.5t)
  const barData = {
    labels: [
      'Your Footprint',
      simulatedTotal !== totalValue ? 'Simulated Footprint' : null,
      'Paris Target (1.5°C)',
      'India Avg',
      'Global Avg',
      'USA Avg',
    ].filter(Boolean) as string[],
    datasets: [
      {
        label: 'Emissions (Tonnes CO₂e / Year)',
        data: [
          totalValue / 1000,
          simulatedTotal !== totalValue ? simulatedTotal / 1000 : null,
          2.0, // Paris
          1.9, // India
          4.7, // Global
          14.5, // USA
        ].filter(v => v !== null) as number[],
        backgroundColor: [
          totalValue > 4700 ? 'rgba(244, 63, 94, 0.2)' : 'rgba(6, 186, 212, 0.2)', // Rose vs Cyan
          simulatedTotal !== totalValue ? 'rgba(0, 245, 160, 0.2)' : null, // Mint
          'rgba(0, 245, 160, 0.1)',
          'rgba(59, 130, 246, 0.1)',
          'rgba(6, 186, 212, 0.1)',
          'rgba(245, 158, 11, 0.1)',
        ].filter(Boolean) as string[],
        borderColor: [
          totalValue > 4700 ? '#f43f5e' : '#06b6d4',
          simulatedTotal !== totalValue ? '#00f5a0' : null,
          '#00f5a0',
          '#3b82f6',
          '#06b6d4',
          '#f59e0b',
        ].filter(Boolean) as string[],
        borderWidth: 1.5,
        borderRadius: 4,
        barThickness: 16,
      },
    ],
  };

  const barOptions = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#0f1524',
        titleFont: { family: 'Outfit', size: 12, weight: 'bold' as const },
        bodyFont: { family: 'Outfit', size: 12 },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: (context: any) => ` ${context.parsed.x.toFixed(2)} tonnes CO₂e / year`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.04)',
        },
        ticks: {
          color: '#9ca3af',
          font: { family: 'Outfit', size: 11 },
        },
        title: {
          display: true,
          text: 'Tonnes CO₂e per Capita / Year',
          color: '#6b7280',
          font: { family: 'Outfit', size: 11 },
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#f3f4f6',
          font: { family: 'Outfit', size: 11, weight: 'bold' as const },
        },
      },
    },
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', height: '100%' }}>
      
      {/* Target Comparison Panel */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <BarChart3 size={20} color="var(--color-mint)" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Carbon Analytics & Benchmarks</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '20px', marginBottom: '24px', alignItems: 'center' }}>
          
          {/* Main emissions score */}
          <div className="glass-panel" style={{ padding: '20px', textAlign: 'center', backgroundColor: 'rgba(255, 255, 255, 0.02)', position: 'relative' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
              My Total Emissions
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: totalValue > 4700 ? 'var(--color-rose)' : 'var(--color-cyan)', margin: '8px 0', textShadow: totalValue > 4700 ? '0 0 15px rgba(244, 63, 94, 0.2)' : '0 0 15px rgba(6, 186, 212, 0.2)' }}>
              {(totalValue / 1000).toFixed(2)}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              tonnes CO₂e / year
            </div>
          </div>

          {/* Environmental Rating statement */}
          <div style={{ textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              {totalValue < 2000 ? (
                <>
                  <Leaf size={16} color="var(--color-mint)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-mint)' }}>PARIS 1.5°C ALIGNED</span>
                </>
              ) : totalValue < 4700 ? (
                <>
                  <Globe size={16} color="var(--color-cyan)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-cyan)' }}>MODERATE IMPACT</span>
                </>
              ) : (
                <>
                  <AlertTriangle size={16} color="var(--color-rose)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-rose)' }}>CARBON HEAVYWEIGHT</span>
                </>
              )}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {totalValue > 4700 ? (
                `Your emissions are ${((totalValue) / 4700).toFixed(1)}x higher than the global per capita average of 4.7t. Use the Simulator to simulate cleaner alternatives.`
              ) : totalValue > 1900 && inputs.country === 'india' ? (
                `Your footprint exceeds the Indian per capita average of 1.9t. Switch travel options or diets to improve.`
              ) : (
                `You are maintaining a lightweight footprint below the global average. Keep committing to eco-actions to lower it further!`
              )}
            </p>
          </div>
        </div>

        {/* Horizontal Bar Chart Container */}
        <div style={{ position: 'relative', height: '240px', width: '100%', flex: 1 }}>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      {/* Categorical breakdown */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <TrendingDown size={20} color="var(--color-cyan)" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Emissions Breakdown</h3>
        </div>

        {totalValue === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Enter details in the calculator to populate breakdown analytics.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '20px', alignItems: 'center', flex: 1 }}>
            
            {/* Doughnut Chart Canvas wrapper */}
            <div style={{ position: 'relative', height: '180px', width: '100%' }}>
              <Doughnut data={doughnutData} options={doughnutOptions} />
              <div style={{
                position: 'absolute',
                top: '55%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                pointerEvents: 'none'
              }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {activeCategories.length}
                </span>
                <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Active Categories
                </div>
              </div>
            </div>

            {/* Custom Legend */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto', maxHeight: '180px', paddingRight: '4px' }}>
              {activeCategories.map(cat => {
                const val = emissions[cat.key as keyof CarbonEmissionsBreakdown] || 0;
                const percent = totalValue > 0 ? Math.round((val / totalValue) * 100) : 0;
                return (
                  <div key={cat.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        display: 'inline-block',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: cat.color,
                        boxShadow: `0 0 6px ${cat.color}`
                      }} />
                      <span style={{ color: 'var(--text-primary)' }}>{cat.label}</span>
                    </div>
                    <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {(val / 1000).toFixed(2)}t ({percent}%)
                    </span>
                  </div>
                );
              })}
            </div>

          </div>
        )}
      </div>

    </div>
  );
};
