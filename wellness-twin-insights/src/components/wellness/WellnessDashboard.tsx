import { useState, useMemo } from 'react';
import { 
  Footprints, 
  Heart, 
  Droplets, 
  Moon, 
  Brain,
  Sparkles,
  Activity,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserProfile, HealthMetrics } from '@/types/wellness';
import { 
  calculateWellnessScore, 
  generateRecommendations, 
  getRadarData,
  generateWeeklyData,
  TARGETS
} from '@/lib/wellness-calculations';
import { WellnessScore } from './WellnessScore';
import { MetricSlider } from './MetricSlider';
import { RecommendationCard } from './RecommendationCard';
import { BalanceRadar } from './BalanceRadar';
import { WeeklyTrends } from './WeeklyTrends';
import { ProfileCard } from './ProfileCard';

export function WellnessDashboard() {
  const [profile] = useState<UserProfile>({
    name: 'Alex',
    age: 32,
    weight: 72,
    height: 175,
    goal: 'general_wellness',
  });

  const [metrics, setMetrics] = useState<HealthMetrics>({
    steps: 6500,
    heartRate: 72,
    hydration: 5,
    sleepHours: 6.5,
    stressLevel: 6,
  });

  const weeklyData = useMemo(() => generateWeeklyData(), []);
  
  const wellnessScore = useMemo(() => calculateWellnessScore(metrics), [metrics]);
  const recommendations = useMemo(() => generateRecommendations(metrics, profile), [metrics, profile]);
  const radarData = useMemo(() => getRadarData(metrics), [metrics]);

  const updateMetric = (key: keyof HealthMetrics) => (value: number) => {
    setMetrics(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <ProfileCard profile={profile} />

        {/* Main Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Score & Metrics */}
          <div className="space-y-6">
            {/* Wellness Score */}
            <Card className="card-shadow border-border overflow-hidden">
              <div className="absolute inset-0 wellness-gradient-soft opacity-50" />
              <CardContent className="relative pt-6">
                <WellnessScore score={wellnessScore} />
              </CardContent>
            </Card>

            {/* Balance Radar */}
            <Card className="card-shadow border-border">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg font-display">
                  <Activity className="w-5 h-5 text-primary" />
                  Wellness Balance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BalanceRadar data={radarData} />
              </CardContent>
            </Card>
          </div>

          {/* Center Column - Metrics Sliders */}
          <div className="space-y-6">
            <Card className="card-shadow border-border">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg font-display">
                  <Sparkles className="w-5 h-5 text-accent" />
                  Today's Metrics
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Adjust to simulate what-if scenarios
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <MetricSlider
                  icon={Footprints}
                  label="Steps"
                  value={metrics.steps}
                  min={0}
                  max={20000}
                  step={500}
                  unit="steps"
                  target={TARGETS.steps}
                  onChange={updateMetric('steps')}
                  colorClass="text-chart-steps"
                />
                
                <MetricSlider
                  icon={Moon}
                  label="Sleep"
                  value={metrics.sleepHours}
                  min={0}
                  max={12}
                  step={0.5}
                  unit="hours"
                  target={TARGETS.sleepHours}
                  onChange={updateMetric('sleepHours')}
                  colorClass="text-chart-sleep"
                />
                
                <MetricSlider
                  icon={Droplets}
                  label="Hydration"
                  value={metrics.hydration}
                  min={0}
                  max={12}
                  step={1}
                  unit="glasses"
                  target={TARGETS.hydration}
                  onChange={updateMetric('hydration')}
                  colorClass="text-chart-hydration"
                />
                
                <MetricSlider
                  icon={Heart}
                  label="Heart Rate"
                  value={metrics.heartRate}
                  min={50}
                  max={140}
                  step={1}
                  unit="bpm"
                  onChange={updateMetric('heartRate')}
                  colorClass="text-chart-heart"
                />
                
                <MetricSlider
                  icon={Brain}
                  label="Stress Level"
                  value={metrics.stressLevel}
                  min={1}
                  max={10}
                  step={1}
                  unit="/ 10"
                  onChange={updateMetric('stressLevel')}
                  colorClass="text-chart-stress"
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Recommendations & Trends */}
          <div className="space-y-6">
            {/* AI Recommendations */}
            <Card className="card-shadow border-border">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg font-display">
                  <Sparkles className="w-5 h-5 text-accent" />
                  AI Recommendations
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Personalized tips based on your data
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                {recommendations.length > 0 ? (
                  recommendations.map((rec, index) => (
                    <RecommendationCard 
                      key={rec.id} 
                      recommendation={rec} 
                      index={index}
                    />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
                      <Sparkles className="w-6 h-6 text-success" />
                    </div>
                    <p className="font-medium text-foreground">Great job!</p>
                    <p className="text-sm text-muted-foreground">
                      You're meeting all your wellness targets
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Weekly Trends */}
            <Card className="card-shadow border-border">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg font-display">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Weekly Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <WeeklyTrends data={weeklyData} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
