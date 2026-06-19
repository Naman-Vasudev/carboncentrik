import React, { createContext, useContext, useState, useEffect } from 'react';

// Interfaces for user footprint parameters
export interface HomeEnergyInputs {
  electricityKWh: number;
  naturalGasKWh: number;
  lpgLiters: number;
  householdSize: number;
}

export interface TransportInputs {
  carKmPerYear: number;
  carType: 'petrol_small' | 'petrol_medium' | 'diesel_medium' | 'hybrid' | 'electric' | 'none';
  publicTransitKmPerWeek: number;
  trainKmPerWeek: number;
  shortHaulFlights: number; // short flights (<3 hours)
  longHaulFlights: number;  // long flights (>=3 hours)
}

export interface DietWasteInputs {
  dietType: 'meat_heavy' | 'meat_average' | 'vegetarian' | 'vegan';
  wasteKgPerWeek: number;
  recyclingRate: number; // 0 to 100 percentage
  waterLitersPerDay: number;
}

export interface CarbonInputs {
  country: 'global' | 'usa' | 'india';
  energy: HomeEnergyInputs;
  transport: TransportInputs;
  dietWaste: DietWasteInputs;
}

export interface ActionItem {
  id: string;
  title: string;
  category: 'energy' | 'transport' | 'diet' | 'waste';
  description: string;
  co2SavedKgPerYear: number;
  completed: boolean;
  cost: 'free' | 'low' | 'high';
  impact: 'low' | 'medium' | 'high';
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // SVG icon identifier
  unlocked: boolean;
  unlockedAt?: string;
}

export interface CarbonEmissionsBreakdown {
  electricity: number;
  gas: number;
  lpg: number;
  car: number;
  transit: number;
  flights: number;
  diet: number;
  waste: number;
  water: number;
  total: number;
}

interface CarbonContextType {
  inputs: CarbonInputs;
  updateInputs: (category: keyof CarbonInputs | 'country', data: any) => void;
  emissions: CarbonEmissionsBreakdown;
  simulatedReductions: {
    solarTransition: number; // percentage transition to solar (0 to 100)
    evTransition: boolean; // toggle if switching medium car to electric
    dietShift: 'no_change' | 'vegetarian' | 'vegan';
    zeroWasteSim: boolean; // toggle if recycling rate goes to 80%
  };
  updateSimulation: (key: string, value: any) => void;
  simulatedEmissions: CarbonEmissionsBreakdown;
  committedActions: ActionItem[];
  toggleAction: (id: string) => void;
  badges: Badge[];
  resetData: () => void;
}

const defaultInputs: CarbonInputs = {
  country: 'global',
  energy: {
    electricityKWh: 250,
    naturalGasKWh: 0,
    lpgLiters: 0,
    householdSize: 1,
  },
  transport: {
    carKmPerYear: 5000,
    carType: 'petrol_medium',
    publicTransitKmPerWeek: 50,
    trainKmPerWeek: 0,
    shortHaulFlights: 1,
    longHaulFlights: 0,
  },
  dietWaste: {
    dietType: 'meat_average',
    wasteKgPerWeek: 5,
    recyclingRate: 10,
    waterLitersPerDay: 150,
  },
};

const defaultActions: ActionItem[] = [
  {
    id: 'led_bulbs',
    title: 'Switch to LED Bulbs',
    category: 'energy',
    description: 'Replace standard incandescent light bulbs with high-efficiency LEDs.',
    co2SavedKgPerYear: 150,
    completed: false,
    cost: 'low',
    impact: 'low',
  },
  {
    id: 'solar_panels',
    title: 'Install Rooftop Solar Panels',
    category: 'energy',
    description: 'Generate your own clean electricity to offset grid usage.',
    co2SavedKgPerYear: 1800,
    completed: false,
    cost: 'high',
    impact: 'high',
  },
  {
    id: 'thermostat_adjust',
    title: 'Adjust Heating/Cooling by 1°C',
    category: 'energy',
    description: 'Set thermostat slightly lower in winter and higher in summer.',
    co2SavedKgPerYear: 320,
    completed: false,
    cost: 'free',
    impact: 'medium',
  },
  {
    id: 'commute_carpool',
    title: 'Carpool or Public Transit 2x/Week',
    category: 'transport',
    description: 'Share rides or take public transit to reduce single-occupant driving.',
    co2SavedKgPerYear: 600,
    completed: false,
    cost: 'free',
    impact: 'medium',
  },
  {
    id: 'switch_ev',
    title: 'Switch to Electric Vehicle',
    category: 'transport',
    description: 'Replace your fossil fuel vehicle with a battery electric model.',
    co2SavedKgPerYear: 1500,
    completed: false,
    cost: 'high',
    impact: 'high',
  },
  {
    id: 'meat_free_days',
    title: 'Meat-Free 3 Days a Week',
    category: 'diet',
    description: 'Reduce consumption of high-emissions red meat and poultry.',
    co2SavedKgPerYear: 450,
    completed: false,
    cost: 'free',
    impact: 'medium',
  },
  {
    id: 'full_vegan',
    title: 'Adopt a Plant-Based Diet',
    category: 'diet',
    description: 'Shift fully to a plant-based vegan diet to maximize diet carbon savings.',
    co2SavedKgPerYear: 900,
    completed: false,
    cost: 'free',
    impact: 'high',
  },
  {
    id: 'composting',
    title: 'Start Composting Organic Waste',
    category: 'waste',
    description: 'Compost food scraps to prevent anaerobic landfill methane emissions.',
    co2SavedKgPerYear: 200,
    completed: false,
    cost: 'low',
    impact: 'medium',
  },
  {
    id: 'reduce_plastics',
    title: 'Zero Single-Use Plastics',
    category: 'waste',
    description: 'Bring reusable bags, bottles, and boxes to avoid packaging footprint.',
    co2SavedKgPerYear: 100,
    completed: false,
    cost: 'free',
    impact: 'low',
  },
];

const defaultBadges: Badge[] = [
  { id: 'first_steps', title: 'Carbon Scout', description: 'Complete your first carbon footprint estimation.', icon: 'scout', unlocked: false },
  { id: 'green_commuter', title: 'Green Commuter', description: 'Reduce transport emissions by taking train/bus or using an EV.', icon: 'commuter', unlocked: false },
  { id: 'plant_power', title: 'Plant Power', description: 'Select a Vegetarian or Vegan diet, or commit to a plant-based action.', icon: 'plant', unlocked: false },
  { id: 'waste_warrior', title: 'Waste Warrior', description: 'Achieve a waste recycling rate of over 50% or start composting.', icon: 'waste', unlocked: false },
  { id: 'eco_champion', title: 'Eco Champion', description: 'Commit to at least 4 actions to reduce emissions.', icon: 'champion', unlocked: false },
  { id: 'carbon_neutralist', title: 'Carbon Neutralist', description: 'Simulate or track reductions that bring your carbon footprint below 2.0 tonnes/year.', icon: 'neutralist', unlocked: false },
];

// Grid Emission Factors (kg CO2e per kWh)
// Source: US EPA (eGRID), Central Electricity Authority of India (CEA), IEA (International Energy Agency)
const ELECTRICITY_FACTORS = {
  global: 0.475,
  usa: 0.380,
  india: 0.820,
};

// Transport Factors (kg CO2e per km)
// Source: DEFRA Greenhouse Gas Conversion Factors
const CAR_FACTORS = {
  petrol_small: 0.142,
  petrol_medium: 0.192,
  diesel_medium: 0.171,
  hybrid: 0.108,
  electric: 0.053, // Based on average grid carbon intensity
  none: 0,
};

const CarbonContext = createContext<CarbonContextType | undefined>(undefined);

export const CarbonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [inputs, setInputs] = useState<CarbonInputs>(() => {
    const saved = localStorage.getItem('carbon_tracker_inputs');
    return saved ? JSON.parse(saved) : defaultInputs;
  });

  const [committedActions, setCommittedActions] = useState<ActionItem[]>(() => {
    const saved = localStorage.getItem('carbon_tracker_actions');
    return saved ? JSON.parse(saved) : defaultActions;
  });

  const [badges, setBadges] = useState<Badge[]>(defaultBadges);

  const [simulatedReductions, setSimulatedReductions] = useState({
    solarTransition: 0,
    evTransition: false,
    dietShift: 'no_change' as 'no_change' | 'vegetarian' | 'vegan',
    zeroWasteSim: false,
  });

  // Calculate emissions based on inputs
  const calculateEmissions = (currentInputs: CarbonInputs): CarbonEmissionsBreakdown => {
    const { country, energy, transport, dietWaste } = currentInputs;
    const householdDivisor = energy.householdSize > 0 ? energy.householdSize : 1;

    // 1. Home Energy (tonnes CO2e/year per capita)
    // Electricity emissions: kWh/month * 12 months * Grid factor / household size
    const electricity = (energy.electricityKWh * 12 * ELECTRICITY_FACTORS[country]) / householdDivisor;
    // Natural Gas emissions: kWh/month * 12 * 0.185 (DEFRA factor) / household size
    const gas = (energy.naturalGasKWh * 12 * 0.185) / householdDivisor;
    // LPG: Liters/month * 12 * 1.557 (LPG emission factor kg/liter) / household size
    const lpg = (energy.lpgLiters * 12 * 1.557) / householdDivisor;

    // 2. Transport (tonnes CO2e/year)
    // Car: km/year * factor
    const car = transport.carKmPerYear * CAR_FACTORS[transport.carType];
    // Public Bus: km/week * 52 weeks * 0.096 (DEFRA factor)
    const transit = transport.publicTransitKmPerWeek * 52 * 0.096;
    // Train: km/week * 52 weeks * 0.035 (DEFRA factor)
    const trainEmissions = transport.trainKmPerWeek * 52 * 0.035;
    
    // Flights: short-haul (hrs = count * 2 hrs avg) * 150 kg/hr * 1.9 (RFI)
    // long-haul (hrs = count * 8 hrs avg) * 110 kg/hr * 1.9 (RFI)
    const shortHaulEmissions = transport.shortHaulFlights * 2 * 150 * 1.9;
    const longHaulEmissions = transport.longHaulFlights * 8 * 110 * 1.9;
    const flights = shortHaulEmissions + longHaulEmissions;

    // 3. Diet & Water (tonnes CO2e/year)
    // Diet scale based on LCA studies (Scarborough et al.)
    // Vegan: ~1050 kg/year, Vegetarian: ~1390 kg/year, Avg Meat: ~2000 kg/year, Heavy Meat: ~2900 kg/year
    let diet = 2000;
    if (dietWaste.dietType === 'vegan') diet = 1050;
    else if (dietWaste.dietType === 'vegetarian') diet = 1390;
    else if (dietWaste.dietType === 'meat_heavy') diet = 2900;

    // Water: liters/day * 365 days * 0.0003 kg CO2e/liter
    const water = dietWaste.waterLitersPerDay * 365 * 0.0003;

    // 4. Waste (tonnes CO2e/year)
    // waste: kg/week * 52 weeks * 0.45 kgCO2e/kg (landfill factor) * (1 - recycling_rate%)
    const waste = dietWaste.wasteKgPerWeek * 52 * 0.45 * (1 - dietWaste.recyclingRate / 100);

    const total = electricity + gas + lpg + car + transit + trainEmissions + flights + diet + waste + water;

    return {
      electricity: Math.round(electricity),
      gas: Math.round(gas),
      lpg: Math.round(lpg),
      car: Math.round(car),
      transit: Math.round(transit + trainEmissions),
      flights: Math.round(flights),
      diet: Math.round(diet),
      waste: Math.round(waste),
      water: Math.round(water),
      total: Math.round(total),
    };
  };

  const emissions = calculateEmissions(inputs);

  // Calculate emissions WITH simulated changes
  const simulatedInputs: CarbonInputs = {
    ...inputs,
    energy: {
      ...inputs.energy,
      // Adjust electricity down based on solar transition simulation
      electricityKWh: inputs.energy.electricityKWh * (1 - simulatedReductions.solarTransition / 100),
    },
    transport: {
      ...inputs.transport,
      // Switch car type to Electric in simulation if toggled
      carType: simulatedReductions.evTransition 
        ? (inputs.transport.carType !== 'none' ? 'electric' : 'none') 
        : inputs.transport.carType,
    },
    dietWaste: {
      ...inputs.dietWaste,
      // Shift diet type in simulation if toggled
      dietType: simulatedReductions.dietShift !== 'no_change' 
        ? simulatedReductions.dietShift 
        : inputs.dietWaste.dietType,
      // Recyle rate set to 80% if zero waste simulation active
      recyclingRate: simulatedReductions.zeroWasteSim 
        ? Math.max(inputs.dietWaste.recyclingRate, 80) 
        : inputs.dietWaste.recyclingRate,
    },
  };

  const simulatedEmissions = calculateEmissions(simulatedInputs);

  // Update inputs
  const updateInputs = (category: keyof CarbonInputs | 'country', data: any) => {
    setInputs(prev => {
      let updated;
      if (category === 'country') {
        updated = { ...prev, country: data as 'global' | 'usa' | 'india' };
      } else {
        updated = {
          ...prev,
          [category]: {
            ...prev[category],
            ...data,
          },
        };
      }
      localStorage.setItem('carbon_tracker_inputs', JSON.stringify(updated));
      return updated;
    });
  };

  // Update simulated parameters
  const updateSimulation = (key: string, value: any) => {
    setSimulatedReductions(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Toggle checklist actions
  const toggleAction = (id: string) => {
    setCommittedActions(prev => {
      const updated = prev.map(act => act.id === id ? { ...act, completed: !act.completed } : act);
      localStorage.setItem('carbon_tracker_actions', JSON.stringify(updated));
      return updated;
    });
  };

  // Reset function
  const resetData = () => {
    localStorage.removeItem('carbon_tracker_inputs');
    localStorage.removeItem('carbon_tracker_actions');
    setInputs(defaultInputs);
    setCommittedActions(defaultActions);
    setSimulatedReductions({
      solarTransition: 0,
      evTransition: false,
      dietShift: 'no_change',
      zeroWasteSim: false,
    });
  };

  // Unlock badges checking function
  useEffect(() => {
    setBadges(prevBadges => {
      return prevBadges.map(badge => {
        if (badge.unlocked) return badge; // Already unlocked
        
        let shouldUnlock = false;

        switch (badge.id) {
          case 'first_steps':
            // Completed initial calculation (if total is calculated)
            shouldUnlock = emissions.total > 0;
            break;
          case 'green_commuter':
            // High public transit (>100 km) OR train usage OR electric car OR zero driving
            shouldUnlock = 
              inputs.transport.carType === 'electric' || 
              inputs.transport.carType === 'none' ||
              (inputs.transport.publicTransitKmPerWeek + inputs.transport.trainKmPerWeek) > 80;
            break;
          case 'plant_power':
            // Diet is Vegan/Vegetarian OR committed to plant-based actions
            const isPlantActionCommitted = committedActions.some(
              act => (act.id === 'full_vegan' || act.id === 'meat_free_days') && act.completed
            );
            shouldUnlock = 
              inputs.dietWaste.dietType === 'vegan' || 
              inputs.dietWaste.dietType === 'vegetarian' || 
              isPlantActionCommitted;
            break;
          case 'waste_warrior':
            // Recycling rate > 50% OR compost committed
            const isCompostCommitted = committedActions.some(
              act => act.id === 'composting' && act.completed
            );
            shouldUnlock = inputs.dietWaste.recyclingRate > 50 || isCompostCommitted;
            break;
          case 'eco_champion':
            // Committed to at least 4 actions
            const completedCount = committedActions.filter(act => act.completed).length;
            shouldUnlock = completedCount >= 4;
            break;
          case 'carbon_neutralist':
            // Total simulated or actual carbon emissions below 2.0 tonnes/year (2000 kg)
            // Or total actual carbon footprint is below 2000 kg
            shouldUnlock = emissions.total < 2000 || simulatedEmissions.total < 2000;
            break;
          default:
            break;
        }

        if (shouldUnlock) {
          return {
            ...badge,
            unlocked: true,
            unlockedAt: new Date().toLocaleDateString(),
          };
        }

        return badge;
      });
    });
  }, [emissions, simulatedEmissions, inputs, committedActions]);

  return (
    <CarbonContext.Provider
      value={{
        inputs,
        updateInputs,
        emissions,
        simulatedReductions,
        updateSimulation,
        simulatedEmissions,
        committedActions,
        toggleAction,
        badges,
        resetData,
      }}
    >
      {children}
    </CarbonContext.Provider>
  );
};

export const useCarbon = () => {
  const context = useContext(CarbonContext);
  if (!context) {
    throw new Error('useCarbon must be used within a CarbonProvider');
  }
  return context;
};
