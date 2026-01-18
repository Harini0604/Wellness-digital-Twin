import { HealthMetrics, Recommendation, UserProfile, RadarDataPoint } from '@/types/wellness';

export const TARGETS = {
  steps: 10000,
  sleepHours: 8,
  hydration: 8,
  heartRate: { min: 60, max: 100 },
  stressLevel: 3,
};

export function calculateWellnessScore(metrics: HealthMetrics): number {
  const stepsScore = Math.min((metrics.steps / TARGETS.steps) * 25, 25);
  const sleepScore = Math.min((metrics.sleepHours / TARGETS.sleepHours) * 25, 25);
  const hydrationScore = Math.min((metrics.hydration / TARGETS.hydration) * 20, 20);
  
  // Stress is inverted - lower is better
  const stressScore = Math.max(0, (1 - (metrics.stressLevel - 1) / 9) * 20);
  
  // Heart rate - optimal is in range
  let heartScore = 10;
  if (metrics.heartRate < TARGETS.heartRate.min) {
    heartScore = Math.max(0, 10 - (TARGETS.heartRate.min - metrics.heartRate) * 0.5);
  } else if (metrics.heartRate > TARGETS.heartRate.max) {
    heartScore = Math.max(0, 10 - (metrics.heartRate - TARGETS.heartRate.max) * 0.3);
  }

  return Math.round(stepsScore + sleepScore + hydrationScore + stressScore + heartScore);
}

export function getScoreLabel(score: number): { label: string; color: string } {
  if (score >= 85) return { label: 'Excellent', color: 'text-success' };
  if (score >= 70) return { label: 'Good', color: 'text-primary' };
  if (score >= 50) return { label: 'Fair', color: 'text-warning' };
  return { label: 'Needs Attention', color: 'text-destructive' };
}

export function generateRecommendations(
  metrics: HealthMetrics,
  profile: UserProfile
): Recommendation[] {
  const recommendations: Recommendation[] = [];

  // Steps recommendations
  if (metrics.steps < TARGETS.steps) {
    const deficit = TARGETS.steps - metrics.steps;
    const impact = Math.round((deficit / TARGETS.steps) * 25);
    recommendations.push({
      id: 'steps-increase',
      category: 'steps',
      title: 'Increase Daily Steps',
      description: `Add ${Math.round(deficit / 1000)}k more steps to reach your ${TARGETS.steps.toLocaleString()} daily goal. Try a 20-minute walk after meals.`,
      priority: deficit > 5000 ? 'high' : 'medium',
      impact,
    });
  }

  // Sleep recommendations
  if (metrics.sleepHours < 7) {
    const deficit = TARGETS.sleepHours - metrics.sleepHours;
    recommendations.push({
      id: 'sleep-improve',
      category: 'sleep',
      title: 'Improve Sleep Duration',
      description: `You're getting ${metrics.sleepHours}h of sleep. Adding ${deficit.toFixed(1)} more hours could significantly boost recovery and energy.`,
      priority: metrics.sleepHours < 6 ? 'high' : 'medium',
      impact: Math.round(deficit * 3),
    });
  }

  // Hydration recommendations
  if (metrics.hydration < 6) {
    recommendations.push({
      id: 'hydration-boost',
      category: 'hydration',
      title: 'Boost Hydration',
      description: `You've had ${metrics.hydration} glasses today. Aim for ${TARGETS.hydration} glasses to support metabolism and focus.`,
      priority: metrics.hydration < 4 ? 'high' : 'medium',
      impact: Math.round((TARGETS.hydration - metrics.hydration) * 2.5),
    });
  }

  // Stress recommendations
  if (metrics.stressLevel > 5) {
    recommendations.push({
      id: 'stress-reduce',
      category: 'stress',
      title: 'Reduce Stress Levels',
      description: `Your stress level is ${metrics.stressLevel}/10. Consider a 10-minute breathing exercise or mindfulness session.`,
      priority: metrics.stressLevel > 7 ? 'high' : 'medium',
      impact: Math.round((metrics.stressLevel - 3) * 2),
    });
  }

  // Heart rate recommendations
  if (metrics.heartRate > TARGETS.heartRate.max) {
    recommendations.push({
      id: 'heart-calm',
      category: 'heart',
      title: 'Monitor Heart Rate',
      description: `Resting heart rate of ${metrics.heartRate} bpm is elevated. Try relaxation techniques and reduce caffeine intake.`,
      priority: metrics.heartRate > 110 ? 'high' : 'medium',
      impact: 5,
    });
  }

  // Goal-specific recommendations
  if (profile.goal === 'stress_reduction' && metrics.stressLevel > 3) {
    recommendations.push({
      id: 'goal-stress',
      category: 'stress',
      title: 'Focus on Your Stress Goal',
      description: 'Based on your stress reduction goal, prioritize calming activities like yoga, meditation, or nature walks.',
      priority: 'medium',
      impact: 8,
    });
  }

  if (profile.goal === 'better_sleep' && metrics.sleepHours < 7.5) {
    recommendations.push({
      id: 'goal-sleep',
      category: 'sleep',
      title: 'Optimize Sleep Routine',
      description: 'To achieve your sleep goal, establish a consistent bedtime routine and avoid screens 1 hour before bed.',
      priority: 'medium',
      impact: 10,
    });
  }

  // Sort by priority and impact
  return recommendations
    .sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return b.impact - a.impact;
    })
    .slice(0, 4);
}

export function getRadarData(metrics: HealthMetrics): RadarDataPoint[] {
  return [
    {
      category: 'Steps',
      value: Math.min((metrics.steps / TARGETS.steps) * 100, 100),
      fullMark: 100,
    },
    {
      category: 'Sleep',
      value: Math.min((metrics.sleepHours / TARGETS.sleepHours) * 100, 100),
      fullMark: 100,
    },
    {
      category: 'Hydration',
      value: Math.min((metrics.hydration / TARGETS.hydration) * 100, 100),
      fullMark: 100,
    },
    {
      category: 'Heart Health',
      value: metrics.heartRate >= TARGETS.heartRate.min && metrics.heartRate <= TARGETS.heartRate.max 
        ? 100 
        : Math.max(0, 100 - Math.abs(80 - metrics.heartRate) * 2),
      fullMark: 100,
    },
    {
      category: 'Calm',
      value: Math.max(0, (1 - (metrics.stressLevel - 1) / 9) * 100),
      fullMark: 100,
    },
  ];
}

export function generateWeeklyData() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map((day, i) => ({
    day,
    steps: Math.round(5000 + Math.random() * 8000 + (i > 4 ? 2000 : 0)),
    sleepHours: Number((5.5 + Math.random() * 3).toFixed(1)),
    stressLevel: Math.round(2 + Math.random() * 6),
  }));
}
