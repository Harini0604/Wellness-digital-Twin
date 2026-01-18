import { Slider } from '@/components/ui/slider';
import { LucideIcon } from 'lucide-react';

interface MetricSliderProps {
  icon: LucideIcon;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  target?: number;
  onChange: (value: number) => void;
  colorClass?: string;
}

export function MetricSlider({
  icon: Icon,
  label,
  value,
  min,
  max,
  step,
  unit,
  target,
  onChange,
  colorClass = 'text-primary',
}: MetricSliderProps) {
  const percentage = target ? Math.min((value / target) * 100, 100) : 0;
  const isAtTarget = target ? value >= target : true;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg bg-muted ${colorClass}`}>
            <Icon className="w-4 h-4" />
          </div>
          <span className="font-medium text-foreground">{label}</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className={`text-lg font-semibold ${isAtTarget ? 'text-success' : 'text-foreground'}`}>
            {typeof value === 'number' && value % 1 !== 0 ? value.toFixed(1) : value}
          </span>
          <span className="text-sm text-muted-foreground">{unit}</span>
          {target && (
            <span className="text-xs text-muted-foreground ml-1">
              / {target}
            </span>
          )}
        </div>
      </div>
      
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
        className="cursor-pointer"
      />
      
      {target && (
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isAtTarget ? 'bg-success' : 'wellness-gradient'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
    </div>
  );
}
