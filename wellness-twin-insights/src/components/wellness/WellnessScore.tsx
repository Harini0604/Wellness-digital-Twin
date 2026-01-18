import { useEffect, useState } from 'react';
import { getScoreLabel } from '@/lib/wellness-calculations';

interface WellnessScoreProps {
  score: number;
}

export function WellnessScore({ score }: WellnessScoreProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const { label, color } = getScoreLabel(score);
  
  const circumference = 2 * Math.PI * 50;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();
    const startScore = animatedScore;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      setAnimatedScore(Math.round(startScore + (score - startScore) * easeOut));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [score]);

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="relative w-40 h-40">
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted"
          />
          {/* Progress circle */}
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300 ease-out"
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--success))" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Score display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold font-display text-foreground">
            {animatedScore}
          </span>
          <span className="text-sm text-muted-foreground">out of 100</span>
        </div>
      </div>
      
      {/* Label */}
      <div className={`mt-4 text-lg font-semibold ${color}`}>
        {label}
      </div>
      <p className="text-sm text-muted-foreground text-center mt-1">
        Wellness Score
      </p>
    </div>
  );
}
