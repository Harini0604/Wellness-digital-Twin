import { UserProfile } from '@/types/wellness';
import { User, Target, Sparkles } from 'lucide-react';

interface ProfileCardProps {
  profile: UserProfile;
}

const goalLabels = {
  fitness: '💪 Fitness',
  weight_loss: '⚡ Weight Loss',
  stress_reduction: '🧘 Stress Reduction',
  better_sleep: '😴 Better Sleep',
  general_wellness: '✨ General Wellness',
};

export function ProfileCard({ profile }: ProfileCardProps) {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="p-6 rounded-2xl wellness-gradient-soft border border-primary/20">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full wellness-gradient flex items-center justify-center glow-primary">
          <User className="w-7 h-7 text-primary-foreground" />
        </div>
        
        <div className="flex-1">
          <h2 className="text-2xl font-bold font-display text-foreground">
            {greeting}, {profile.name}!
          </h2>
          <p className="text-muted-foreground flex items-center gap-2 mt-1">
            <Target className="w-4 h-4" />
            <span>Focus: {goalLabels[profile.goal]}</span>
          </p>
        </div>
        
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-foreground">AI Coach Active</span>
        </div>
      </div>
    </div>
  );
}
