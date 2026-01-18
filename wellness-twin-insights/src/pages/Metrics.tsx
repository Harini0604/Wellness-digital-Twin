import { Footprints, Heart, Droplets, Moon, Brain, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useWellness } from '@/contexts/WellnessContext';
import { MetricSlider } from '@/components/wellness/MetricSlider';
import { WellnessScore } from '@/components/wellness/WellnessScore';
import { Layout } from '@/components/wellness/Layout';

export default function Metrics() {
  const { metrics, updateMetric, wellnessScore, targets } = useWellness();

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Today's Metrics</h1>
        <p className="text-muted-foreground mt-2">
          Adjust your metrics to simulate what-if scenarios and see how changes affect your wellness score
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metrics Sliders */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-display">
                <Sparkles className="w-5 h-5 text-accent" />
                What-If Simulator
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Drag the sliders to see how different metrics impact your overall wellness
              </p>
            </CardHeader>
            <CardContent className="space-y-8">
              <MetricSlider
                icon={Footprints}
                label="Steps"
                value={metrics.steps}
                min={0}
                max={20000}
                step={500}
                unit="steps"
                target={targets.steps}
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
                target={targets.sleepHours}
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
                target={targets.hydration}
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

        {/* Live Score */}
        <div className="space-y-6">
          <Card className="card-shadow border-border overflow-hidden sticky top-24">
            <div className="absolute inset-0 wellness-gradient-soft opacity-50" />
            <CardHeader className="relative pb-2">
              <CardTitle className="text-lg font-display text-center">
                Live Wellness Score
              </CardTitle>
              <p className="text-sm text-muted-foreground text-center">
                Updates as you adjust metrics
              </p>
            </CardHeader>
            <CardContent className="relative">
              <WellnessScore score={wellnessScore} />
            </CardContent>
          </Card>

          {/* Metric Insights */}
          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-display">Metric Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InsightItem 
                label="Steps" 
                current={metrics.steps} 
                target={targets.steps}
                unit="steps"
                isLowerBetter={false}
              />
              <InsightItem 
                label="Sleep" 
                current={metrics.sleepHours} 
                target={targets.sleepHours}
                unit="hrs"
                isLowerBetter={false}
              />
              <InsightItem 
                label="Hydration" 
                current={metrics.hydration} 
                target={targets.hydration}
                unit="glasses"
                isLowerBetter={false}
              />
              <InsightItem 
                label="Stress" 
                current={metrics.stressLevel} 
                target={3}
                unit="/10"
                isLowerBetter={true}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

function InsightItem({ 
  label, 
  current, 
  target, 
  unit,
  isLowerBetter
}: { 
  label: string; 
  current: number; 
  target: number; 
  unit: string;
  isLowerBetter: boolean;
}) {
  const isGood = isLowerBetter ? current <= target : current >= target;
  const percentage = isLowerBetter 
    ? Math.max(0, 100 - ((current - target) / target) * 100)
    : Math.min(100, (current / target) * 100);
  
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className={isGood ? 'text-success' : 'text-warning'}>
          {current} {unit}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-500 ${
            isGood ? 'bg-success' : 'bg-warning'
          }`}
          style={{ width: `${Math.min(100, percentage)}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Target: {target} {unit}
      </p>
    </div>
  );
}
