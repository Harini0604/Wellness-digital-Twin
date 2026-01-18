import { Sparkles, Brain, Target, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useWellness } from '@/contexts/WellnessContext';
import { RecommendationCard } from '@/components/wellness/RecommendationCard';
import { Layout } from '@/components/wellness/Layout';

export default function Recommendations() {
  const { recommendations, wellnessScore, profile } = useWellness();

  const goalLabels: Record<string, string> = {
    general_wellness: 'General Wellness',
    weight_loss: 'Weight Loss',
    stress_reduction: 'Stress Reduction',
    better_sleep: 'Better Sleep',
    fitness: 'Fitness',
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">AI Health Coach</h1>
        <p className="text-muted-foreground mt-2">
          Personalized recommendations based on your current metrics and goals
        </p>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatusCard 
          icon={Target}
          label="Current Goal"
          value={goalLabels[profile.goal] || 'General Wellness'}
        />
        <StatusCard 
          icon={Zap}
          label="Wellness Score"
          value={`${wellnessScore}/100`}
        />
        <StatusCard 
          icon={Brain}
          label="Active Tips"
          value={`${recommendations.length}`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommendations */}
        <div className="lg:col-span-2">
          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-display">
                <Sparkles className="w-5 h-5 text-accent" />
                Personalized Recommendations
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                AI-generated tips tailored to improve your wellness
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendations.length > 0 ? (
                recommendations.map((rec, index) => (
                  <RecommendationCard 
                    key={rec.id} 
                    recommendation={rec} 
                    index={index}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Outstanding!</h3>
                  <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
                    You're crushing all your wellness targets. Keep up the amazing work!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Coach Insights */}
        <div className="space-y-6">
          <Card className="card-shadow border-border wellness-gradient-soft">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-display">
                <Brain className="w-5 h-5 text-primary" />
                Coach Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {wellnessScore >= 80 ? (
                  "You're doing exceptionally well! Focus on maintaining your current habits and consider setting more ambitious goals."
                ) : wellnessScore >= 60 ? (
                  "Good progress! Pay attention to the highlighted recommendations to push your score even higher."
                ) : wellnessScore >= 40 ? (
                  "There's room for improvement. Start with one small change from the high-priority recommendations."
                ) : (
                  "Let's work together to improve your wellness. Begin with the most impactful recommendation and build momentum."
                )}
              </p>
            </CardContent>
          </Card>

          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-display">Focus Areas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recommendations.slice(0, 3).map((rec) => (
                <FocusItem key={rec.id} category={rec.category} priority={rec.priority} />
              ))}
              {recommendations.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  All areas are well balanced!
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-display">Impact Potential</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ImpactBar 
                  label="If you follow all tips" 
                  impact={Math.min(100, wellnessScore + recommendations.reduce((sum, r) => sum + r.impact, 0))}
                  current={wellnessScore}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Estimated score after implementing recommendations
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

function StatusCard({ 
  icon: Icon, 
  label, 
  value 
}: { 
  icon: typeof Target;
  label: string; 
  value: string; 
}) {
  return (
    <Card className="card-shadow border-border">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-xl font-bold text-foreground">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function FocusItem({ category, priority }: { category: string; priority: 'high' | 'medium' | 'low' }) {
  const priorityColors = {
    high: 'bg-destructive/10 text-destructive',
    medium: 'bg-warning/10 text-warning',
    low: 'bg-primary/10 text-primary',
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border">
      <span className="text-sm font-medium text-foreground capitalize">{category}</span>
      <span className={`text-xs px-2 py-1 rounded-full capitalize ${priorityColors[priority]}`}>
        {priority}
      </span>
    </div>
  );
}

function ImpactBar({ label, impact, current }: { label: string; impact: number; current: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-success font-medium">{impact}</span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden relative">
        <div 
          className="absolute h-full bg-muted-foreground/30 rounded-full"
          style={{ width: `${current}%` }}
        />
        <div 
          className="absolute h-full bg-success rounded-full transition-all duration-700"
          style={{ width: `${impact}%` }}
        />
      </div>
    </div>
  );
}
