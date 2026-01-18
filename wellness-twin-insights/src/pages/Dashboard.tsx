import { Activity, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useWellness } from '@/contexts/WellnessContext';
import { WellnessScore } from '@/components/wellness/WellnessScore';
import { BalanceRadar } from '@/components/wellness/BalanceRadar';
import { ProfileCard } from '@/components/wellness/ProfileCard';
import { Layout } from '@/components/wellness/Layout';

export default function Dashboard() {
  const { profile, wellnessScore, radarData, recommendations } = useWellness();

  return (
    <Layout>
      <ProfileCard profile={profile} />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Wellness Score */}
        <Card className="card-shadow border-border overflow-hidden">
          <div className="absolute inset-0 wellness-gradient-soft opacity-50" />
          <CardContent className="relative pt-6">
            <WellnessScore score={wellnessScore} />
            <div className="mt-4 text-center">
              <Link to="/metrics">
                <Button variant="outline" size="sm" className="gap-2">
                  Adjust Metrics
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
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
            <div className="mt-4 text-center">
              <Link to="/trends">
                <Button variant="outline" size="sm" className="gap-2">
                  View Trends
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Quick Recommendations */}
        <Card className="card-shadow border-border lg:col-span-2 xl:col-span-1">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-display">
              <Sparkles className="w-5 h-5 text-accent" />
              Top Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recommendations.length > 0 ? (
              <div className="space-y-3">
                {recommendations.slice(0, 2).map((rec) => (
                  <div 
                    key={rec.id} 
                    className="p-3 rounded-lg bg-muted/50 border border-border"
                  >
                    <p className="font-medium text-sm text-foreground">{rec.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                  </div>
                ))}
                <Link to="/recommendations">
                  <Button variant="outline" size="sm" className="w-full gap-2 mt-2">
                    View All Recommendations
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-6">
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

        {/* Quick Stats */}
        <Card className="card-shadow border-border lg:col-span-2 xl:col-span-3">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-display">
              <TrendingUp className="w-5 h-5 text-primary" />
              Quick Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <QuickStat label="Active Days" value="5" unit="this week" trend="+2" />
              <QuickStat label="Avg Sleep" value="6.8" unit="hours" trend="+0.5" />
              <QuickStat label="Steps Goal" value="78" unit="%" trend="+12%" />
              <QuickStat label="Stress Level" value="Low" unit="" trend="improved" />
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

function QuickStat({ 
  label, 
  value, 
  unit, 
  trend 
}: { 
  label: string; 
  value: string; 
  unit: string; 
  trend: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 border border-border">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="text-2xl font-bold text-foreground">{value}</span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>
      <p className="text-xs text-success mt-1">{trend}</p>
    </div>
  );
}
