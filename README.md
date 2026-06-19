# 🍃 CarbonCentrik: Personal Carbon Footprint Tracker & Offset Simulator

CarbonCentrik is a premium, scientifically grounded, dark-mode glassmorphic web application built in React, TypeScript, and Vite. It helps individuals understand, track, and systematically simulate reductions in their carbon footprint using peer-reviewed calculations and real-time interactive charts.

---

## 🚀 Key Features

*   **Interactive Carbon Estimator**: Log domestic resource consumption across Home Energy, Travel commutes, and Diet/Waste consumption.
*   **Scientific Database Integration**: Seamlessly switch between regional grid intensity baselines (India CEA, USA EPA eGrid, and IEA Global average multipliers).
*   **Offset Simulator Sandbox**: Tweak clean energy transitions, EV adoptions, and dietary pathways to preview immediate CO₂e mitigations in real-time.
*   **Gamified Achievement Cabinet**: Commit to eco-actions, earn unlocking progress badges, and log cumulative carbon mitigated over time.
*   **Persistent Dashboard State**: Automatically saves all user metrics and achievement shelf state to browser `localStorage`.
*   **Vector Iconography & Charting**: Outfitted with professional outline icons from `lucide-react` and responsive canvas graphs from `chart.js` (no emojis, no layout clutter).

---

## 📐 Scientific Formulas & Methodology

Emissions ($E$ in kg CO₂e) are calculated using the standard carbon accounting methodology:

$$E = A \times EF$$

Where $A$ represents the activity metric and $EF$ is the greenhouse gas emission factor.

### 1. Domestic Energy
$$\text{Electricity } (E_{elec}) = \frac{\text{Monthly kWh} \times 12 \times \text{Grid Index}}{N_{household}}$$
*   **Grid Indexes**:
    *   *India CEA*: $0.820$ kg CO₂e / kWh
    *   *USA EPA eGRID*: $0.380$ kg CO₂e / kWh
    *   *Global IEA Average*: $0.475$ kg CO₂e / kWh
$$\text{Natural Gas } (E_{gas}) = \frac{\text{Monthly kWh} \times 12 \times 0.185 \text{ (DEFRA Factor)}}{N_{household}}$$
$$\text{LPG Gas } (E_{lpg}) = \frac{\text{Monthly Liters} \times 12 \times 1.557 \text{ (LPG Density Ratio)}}{N_{household}}$$

### 2. Transportation & Travel
*   **Private Vehicles**: Annual $km \times EF_{vehicle\_type}$
    *   *Small Petrol*: $0.142$ kg/km
    *   *Medium Petrol*: $0.192$ kg/km
    *   *Medium Diesel*: $0.171$ kg/km
    *   *Hybrid / PHEV*: $0.108$ kg/km
    *   *Electric (EV)*: $0.053$ kg/km (accounted grid mixture average)
*   **Public Transit**: Week $km \times 52 \times EF$
    *   *Public Bus*: $0.096$ kg/km
    *   *Rail / Subway*: $0.035$ kg/km
*   **Flights**: $\text{Flight Count} \times \text{Hours} \times EF_{haul} \times 1.9 \text{ (RFI)}$
    *   *Short-haul (<3 hrs)*: $150$ kg/hr. *Long-haul (>=3 hrs)*: $110$ kg/hr.
    *   *Radiative Forcing Index (RFI)*: $1.9\times$ multiplier accounts for high-altitude greenhouse gas impacts.

### 3. Diet, Water & Waste
*   **Diet Life-Cycle Assessment (LCA) baselines**:
    *   *Heavy Meat-Eater*: $2,900$ kg CO₂e / year
    *   *Average Balanced Diet*: $2,000$ kg CO₂e / year
    *   *Vegetarian*: $1,390$ kg CO₂e / year
    *   *Vegan*: $1,050$ kg CO₂e / year
*   **Landfill Solid Waste**: $\text{Weekly kg} \times 52 \times 0.45 \text{ (decay coefficient)} \times (1 - \text{Recycle Rate})$
*   **Water Consumption**: $\text{Daily Liters} \times 365 \times 0.0003$ kg CO₂e / Liter (processing + heating).

---

## 📚 Academic Citations & References

This calculator is modeled after peer-reviewed research papers and emissions database factors:

1.  **Domestic Energy Calculations**:
    *   *Citation*: Pandey, D., Agrawal, M., & Pandey, J. S. (2011). *Carbon footprint: current methods of estimation*. **Environmental Monitoring and Assessment**, 178(1-4), 135–160.
    *   *Application*: Standardized conversion factors for gas and home fuel densities to CO₂e.
2.  **Transportation Commuting Frameworks**:
    *   *Citation*: Bekaroo, G., et al. (2020). *Calculating carbon emissions from personal travelling: insights from a top-down analysis of key calculators*. **Environmental Science and Pollution Research**, 27(1), 589–601.
    *   *Application*: Fuel efficiency constants and grid-mix EV scaling.
3.  **Dietary Life Cycle Assessments (LCA)**:
    *   *Citation*: Scarborough, P., et al. (2014). *Dietary greenhouse gas emissions of meat-eaters, fish-eaters, vegetarians and vegans in the UK*. **Climatic Change**, 125(2), 179–192.
    *   *Application*: Annual carbon equivalents for meat-heavy vs plant-based cohorts.
4.  **Gamification & Action Mechanics**:
    *   *Citation*: Sharma, H., et al. (2025). *Carbon footprint tracker: a smart web application for personal emission monitoring, prediction, and gamification*. **International Journal of Innovative Research in Technology**, 11(10), 450–458.
    *   *Application*: Streaks, checklist commitments, and environmental badges design.

---

## 💻 Installation & Local Usage

1.  **Navigate to the project directory**:
    ```bash
    cd final_project
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Launch the development server**:
    ```bash
    npm run dev
    ```
4.  **Open browser preview**:
    Open [http://localhost:5173](http://localhost:5173) in your browser.

5.  **Compile production bundle**:
    ```bash
    npm run build
    ```
    The static build outputs directly to the `dist/` directory.

---

## 📁 Repository Structure

*   `src/context/CarbonContext.tsx` — Handles calculator variables, state metrics, and local storage updates.
*   `src/components/Estimator.tsx` — Wizard questionnaire for domestic carbon entries.
*   `src/components/Simulator.tsx` — Real-time sandbox sliders to simulate carbon mitigation offsets.
*   `src/components/Charts.tsx` — Renders interactive Doughnut and Bar chart canvases via Chart.js.
*   `src/components/ActionTracker.tsx` — Gamified commitment cabinet and achievement badges.
*   `src/components/References.tsx` — Academic citation panel and math breakdown.
*   `src/index.css` — Global custom glassmorphic styling system.
*   `.gitignore` — Prevents committing large system folders (e.g. `node_modules/`, `dist/`).
