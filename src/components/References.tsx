import React from 'react';

export const References: React.FC = () => {
  const papers = [
    {
      authors: 'Pandey, D., Agrawal, M., & Pandey, J. S.',
      year: '2011',
      title: 'Carbon footprint: current methods of estimation.',
      journal: 'Environmental Monitoring and Assessment, 178(1-4), 135–160.',
      description: 'Establishes foundational mathematical methodologies for converting domestic energy usage metrics (electricity, LPG, and heating fuels) to carbon dioxide equivalents (CO₂e).',
      link: 'https://doi.org/10.1007/s10661-010-1678-y'
    },
    {
      authors: 'Bekaroo, G., et al.',
      year: '2020',
      title: 'Calculating carbon emissions from personal travelling: insights from a top-down analysis of key calculators.',
      journal: 'Environmental Science and Pollution Research, 27(1), 589–601.',
      description: 'Provides standardized parameters for calculating commuting carbon weights, factoring vehicle fuel types (gasoline, diesel, hybrid, electric) and public transportation coefficients.',
      link: 'https://doi.org/10.1007/s11356-019-06832-9'
    },
    {
      authors: 'Scarborough, P., et al.',
      year: '2014',
      title: 'Dietary greenhouse gas emissions of meat-eaters, fish-eaters, vegetarians and vegans in the UK.',
      journal: 'Climatic Change, 125(2), 179–192.',
      description: 'A critical Life Cycle Assessment (LCA) study mapping diet types (heavy meat, plant-based, vegan) to global warming potential, highlighting the significant margins between dietary choices.',
      link: 'https://doi.org/10.1007/s10584-014-1169-1'
    },
    {
      authors: 'Sharma, H., et al.',
      year: '2025',
      title: 'Carbon footprint tracker: a smart web application for personal emission monitoring, prediction, and gamification.',
      journal: 'International Journal of Innovative Research in Technology, 11(10), 450–458.',
      description: 'Reviews contemporary interfaces incorporating commitment logs, action streaks, and gamification tokens to prompt behavioral shifts and community-level mitigation.',
      link: '#'
    }
  ];

  const databases = [
    {
      name: 'DEFRA Greenhouse Gas Conversion Factors',
      org: 'UK Department for Environment, Food & Rural Affairs',
      usage: 'Utilized for public transit (bus and rail factors) and vehicle fuel carbon values (petrol, diesel, and hybrid factors).'
    },
    {
      name: 'US EPA eGRID Emission Factors',
      org: 'United States Environmental Protection Agency',
      usage: 'Utilized for regional power grid electricity carbon intensity constants in North America.'
    },
    {
      name: 'IPCC Guidelines for National GHG Inventories',
      org: 'Intergovernmental Panel on Climate Change',
      usage: 'Utilized for baseline global warming potential (GWP) metrics and municipal landfill waste decay calculation factors.'
    }
  ];

  return (
    <div className="glass-panel" style={{ padding: '24px', height: '100%', overflowY: 'auto' }}>
      <h2 style={{ marginBottom: '8px', fontSize: '1.8rem', background: 'linear-gradient(135deg, #8b5cf6 0%, #f43f5e 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Scientific Citations & Methodology
      </h2>
      <p style={{ fontSize: '0.95rem', marginBottom: '24px', color: 'var(--text-secondary)' }}>
        This calculator runs on peer-reviewed calculations and emissions databases. Below are the key research papers and conversion systems cited in this project.
      </p>

      {/* Equations Box */}
      <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'rgba(255, 255, 255, 0.02)', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
          📐 Core Footprint Formulation
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>
          Total Emissions (E) = Activity Data (A) × Emission Factor (EF)
        </p>
        <ul style={{ fontSize: '0.8rem', color: 'var(--text-muted)', paddingLeft: '20px', lineHeight: '1.5' }}>
          <li><strong>Energy:</strong> E_electricity = KWh * EF_grid (divided by household size)</li>
          <li><strong>Transport:</strong> E_car = km * EF_vehicle_type</li>
          <li><strong>Flights:</strong> E_flight = hours * EF_flight_type * 1.9 (Radiative Forcing Index)</li>
          <li><strong>Diet:</strong> Food Life-Cycle Assessment (LCA) database carbon equivalent per year</li>
          <li><strong>Waste:</strong> E_waste = kg waste/week * 52 * 0.45 (decay factor) * (1 - Recycle Rate)</li>
        </ul>
      </div>

      {/* Research Papers Grid */}
      <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '12px' }}>Academic Literature Citations</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
        {papers.map((paper, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '16px', backgroundColor: 'rgba(15, 22, 40, 0.4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '6px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-cyan)', textTransform: 'uppercase' }}>
                Paper Reference #{idx + 1}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{paper.year}</span>
            </div>
            
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', margin: '6px 0' }}>
              "{paper.title}"
            </h4>
            
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '8px' }}>
              {paper.authors} — {paper.journal}
            </p>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {paper.description}
            </p>
          </div>
        ))}
      </div>

      {/* Global Databases */}
      <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '12px' }}>Global Database Integrations</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
        {databases.map((db, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '14px', backgroundColor: 'rgba(15, 22, 40, 0.4)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-mint)' }}>{db.name}</h4>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{db.org}</div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{db.usage}</p>
          </div>
        ))}
      </div>

    </div>
  );
};
