import { Link, useLocation } from 'react-router-dom';
import { Activity, Map, LogIn, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';

export function Navigation() {
  const location = useLocation();
  const { isAuthenticated, clearAuth } = useAuthStore();

  const links = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/triage', label: 'Triage', icon: Activity },
    { to: '/services', label: 'Services', icon: Map },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md shadow-soft">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <Activity className="w-6 h-6 text-primary" />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Health Desk
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.to} to={link.to}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "gap-2",
                      location.pathname === link.to && "bg-primary/10 text-primary"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <Button variant="outline" onClick={clearAuth}>
              Logout
            </Button>
          ) : (
            <Link to="/auth">
              <Button variant="default" className="gap-2">
                <LogIn className="w-4 h-4" />
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
