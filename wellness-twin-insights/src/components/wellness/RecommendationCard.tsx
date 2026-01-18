import { Recommendation } from '@/types/wellness';
import { 
  Footprints, 
  Moon, 
  Droplets, 
  Brain, 
  Heart,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface RecommendationCardProps {
  recommendation: Recommendation;
  index: number;
}

const categoryIcons = {
  steps: Footprints,
  sleep: Moon,
  hydration: Droplets,
  stress: Brain,
  heart: Heart,
};

const priorityColors = {
  high: 'bg-destructive/10 text-destructive border-destructive/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  low: 'bg-success/10 text-success border-success/20',
};

export function RecommendationCard({ recommendation, index }: RecommendationCardProps) {
  const Icon = categoryIcons[recommendation.category];

  return (
    <div 
      className="group p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:card-shadow animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
          <Icon className="w-5 h-5" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-semibold text-foreground truncate">
              {recommendation.title}
            </h4>
            <Badge 
              variant="outline" 
              className={`shrink-0 text-xs ${priorityColors[recommendation.priority]}`}
            >
              {recommendation.priority}
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            {recommendation.description}
          </p>
          
          <div className="flex items-center gap-2 mt-3 text-xs">
            <div className="flex items-center gap-1 text-success">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="font-medium">+{recommendation.impact} pts</span>
            </div>
            <span className="text-muted-foreground">potential score improvement</span>
          </div>
        </div>
      </div>
    </div>
  );
}
