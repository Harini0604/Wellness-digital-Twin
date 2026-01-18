import { TrendingUp, Activity, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useWellness } from '@/contexts/WellnessContext';
import { WeeklyTrends } from '@/components/wellness/WeeklyTrends';
import { BalanceRadar } from '@/components/wellness/BalanceRadar';
import { Layout } from '@/components/wellness/Layout';

export default function Trends() {
  const { weeklyData, radarData } = useWellness();

  // Calculate weekly averages
  const avgSteps = Math.round(weeklyData.reduce((sum, d) => sum + d.steps, 0) / weeklyData.length);
  const avgSleep = (weeklyData.reduce((sum, d) => sum + d.sleepHours, 0) / weeklyData.length).toFixed(1);
  const avgStress = (weeklyData.reduce((sum, d) => sum + d.stressLevel, 0) / weeklyData.length).toFixed(1);

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Weekly Trends</h1>
        <p className="text-muted-foreground mt-2">
          Track your wellness patterns over time and identify areas for improvement
        </p>
      </div>

      {/* Weekly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <SummaryCard 
          icon={Calendar}
          label="Avg Daily Steps"
          value={avgSteps.toLocaleString()}
          trend="+12% vs last week"
          color="text-chart-steps"
        />
        <SummaryCard 
          icon={TrendingUp}
          label="Avg Sleep"
          value={`${avgSleep} hrs`}
          trend="+0.5 hrs vs last week"
          color="text-chart-sleep"
        />
        <SummaryCard 
          icon={Activity}
          label="Avg Stress"
          value={`${avgStress}/10`}
          trend="-1.2 vs last week"
          color="text-chart-stress"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts */}
        <div className="lg:col-span-2">
          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-display">
                <TrendingUp className="w-5 h-5 text-primary" />
                7-Day Trend Analysis
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                View your daily metrics and spot patterns
              </p>
            </CardHeader>
            <CardContent>
              <WeeklyTrends data={weeklyData} />
            </CardContent>
          </Card>
        </div>

        {/* Balance Radar */}
        <div className="space-y-6">
          <Card className="card-shadow border-border">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg font-display">
                <Activity className="w-5 h-5 text-primary" />
                Current Balance
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Your wellness across all dimensions
              </p>
            </CardHeader>
            <CardContent>
              <BalanceRadar data={radarData} />
            </CardContent>
          </Card>

          {/* Weekly Insights */}
          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-display">Weekly Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InsightBadge 
                type="success"
                text="Best sleep day: Saturday (8.5 hrs)"
              />
              <InsightBadge 
                type="success"
                text="Most active: Wednesday (9,200 steps)"
              />
              <InsightBadge 
                type="warning"
                text="Highest stress: Monday (7/10)"
              />
              <InsightBadge 
                type="info"
                text="Hydration consistent all week"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

function SummaryCard({ 
  icon: Icon, 
  label, 
  value, 
  trend, 
  color 
}: { 
  icon: typeof Calendar;
  label: string; 
  value: string; 
  trend: string;
  color: string;
}) {
  return (
    <Card className="card-shadow border-border">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-3xl font-bold text-foreground mt-1">{value}</p>
            <p className="text-xs text-success mt-2">{trend}</p>
          </div>
          <div className={`p-3 rounded-xl bg-muted/50 ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function InsightBadge({ type, text }: { type: 'success' | 'warning' | 'info'; text: string }) {
  const colors = {
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    info: 'bg-primary/10 text-primary border-primary/20',
  };

  return (
    <div className={`px-3 py-2 rounded-lg border text-sm ${colors[type]}`}>
      {text}
    </div>
  );
}
