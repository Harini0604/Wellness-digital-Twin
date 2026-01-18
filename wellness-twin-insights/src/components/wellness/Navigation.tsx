import { NavLink } from '@/components/NavLink';
import {
  LayoutDashboard,
  Activity,
  TrendingUp,
  Sparkles,
  User,
  Heart,
  LogOut
} from 'lucide-react';
import { useWellness } from '@/contexts/WellnessContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/metrics', icon: Activity, label: 'Metrics' },
  { to: '/trends', icon: TrendingUp, label: 'Trends' },
  { to: '/recommendations', icon: Sparkles, label: 'AI Coach' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export function Navigation() {
  const { wellnessScore } = useWellness();
  const { logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl wellness-gradient flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-semibold text-lg text-foreground hidden sm:block">
              Wellness Twin
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                activeClassName="text-primary bg-primary/10"
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}
          </div>

          {/* Score Badge & Logout */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">{wellnessScore}</span>
            </div>

            <Button variant="ghost" size="icon" onClick={logout} title="Logout">
              <LogOut className="w-5 h-5 text-muted-foreground hover:text-foreground" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-around py-2 -mx-4 px-4 overflow-x-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground transition-colors min-w-fit"
              activeClassName="text-primary"
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            className="flex flex-col items-center gap-1 px-3 py-1.5 h-auto text-muted-foreground hover:text-foreground hover:bg-transparent"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-xs font-medium">Logout</span>
          </Button>
        </div>
      </div>
    </nav >
  );
}
