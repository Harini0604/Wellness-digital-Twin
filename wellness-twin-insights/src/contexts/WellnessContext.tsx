import { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { UserProfile, HealthMetrics, Recommendation, RadarDataPoint, DailyData } from '@/types/wellness';
import {
  calculateWellnessScore,
  generateRecommendations,
  getRadarData,
  generateWeeklyData,
  TARGETS
} from '@/lib/wellness-calculations';
import { useAuth } from './AuthContext';

interface WellnessContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  metrics: HealthMetrics;
  setMetrics: (metrics: HealthMetrics) => void;
  updateMetric: (key: keyof HealthMetrics) => (value: number) => void;
  wellnessScore: number;
  recommendations: Recommendation[];
  radarData: RadarDataPoint[];
  weeklyData: DailyData[];
  targets: typeof TARGETS;
}

const WellnessContext = createContext<WellnessContextType | undefined>(undefined);

export function WellnessProvider({ children }: { children: ReactNode }) {
  const { token, user } = useAuth();

  const [profileState, _setProfile] = useState<UserProfile>({
    name: 'Loading...',
    age: 0,
    weight: 0,
    height: 0,
    goal: 'general_wellness',
  });

  // Force profile name to match authenticated username if available
  const profile = useMemo(() => ({
    ...profileState,
    name: user?.username || profileState.name
  }), [profileState, user]);

  const [metrics, _setMetrics] = useState<HealthMetrics>({
    steps: 0,
    heartRate: 0,
    hydration: 0,
    sleepHours: 0,
    stressLevel: 0,
  });

  const [weeklyData, setWeeklyData] = useState<DailyData[]>([]);

  useEffect(() => {
    if (!token) return;

    const fetchData = async () => {
      try {
        const headers = { 'Authorization': `Bearer ${token}` };

        const profileRes = await fetch('http://localhost:3001/api/profile', { headers });
        if (profileRes.ok) _setProfile(await profileRes.json());

        const metricsRes = await fetch('http://localhost:3001/api/metrics', { headers });
        if (metricsRes.ok) _setMetrics(await metricsRes.json());

        const weeklyRes = await fetch('http://localhost:3001/api/weekly', { headers });
        if (weeklyRes.ok) setWeeklyData(await weeklyRes.json());
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    fetchData();
  }, [token]);

  const wellnessScore = useMemo(() => calculateWellnessScore(metrics), [metrics]);
  const recommendations = useMemo(() => generateRecommendations(metrics, profile), [metrics, profile]);
  const radarData = useMemo(() => getRadarData(metrics), [metrics]);

  const setProfile = (newProfile: UserProfile) => {
    _setProfile(newProfile);
    if (token) {
      fetch('http://localhost:3001/api/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newProfile),
      }).catch(err => console.error('Failed to update profile:', err));
    }
  };

  const setMetrics = (newMetrics: HealthMetrics) => {
    _setMetrics(newMetrics);
    if (token) {
      fetch('http://localhost:3001/api/metrics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newMetrics),
      }).catch(err => console.error('Failed to update metrics:', err));
    }
  };

  const updateMetric = (key: keyof HealthMetrics) => (value: number) => {
    const newMetrics = { ...metrics, [key]: value };
    setMetrics(newMetrics);
  };

  return (
    <WellnessContext.Provider value={{
      profile,
      setProfile,
      metrics,
      setMetrics,
      updateMetric,
      wellnessScore,
      recommendations,
      radarData,
      weeklyData,
      targets: TARGETS,
    }}>
      {children}
    </WellnessContext.Provider>
  );
}

export function useWellness() {
  const context = useContext(WellnessContext);
  if (context === undefined) {
    throw new Error('useWellness must be used within a WellnessProvider');
  }
  return context;
}
