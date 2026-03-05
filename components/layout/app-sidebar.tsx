'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/stores/app-store';
import { Button } from '@/components/ui/button';
import {
  BookOpen,
  Brain,
  Clock,
  Menu,
  MessageCircle,
  Settings,
  X,
  LayoutDashboard,
  Lightbulb,
} from 'lucide-react';

const modules = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    id: 'visual-learning',
    label: 'Visual Learning',
    icon: Lightbulb,
    href: '/visual-learning',
  },
  {
    id: 'doubt-bot',
    label: 'Doubt Bot',
    icon: Brain,
    href: '/doubt-bot',
  },
  {
    id: 'consultant',
    label: 'Consultant',
    icon: MessageCircle,
    href: '/consultant',
  },
  {
    id: 'focus-room',
    label: 'Focus Room',
    icon: Clock,
    href: '/focus-room',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    href: '/settings',
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  return (
    <>
      {/* Mobile toggle button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="text-sidebar-foreground"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Sidebar backdrop on mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-transform duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <Brain className="w-6 h-6 text-sidebar-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-sidebar-primary">StudyAI</h1>
          </div>

          <nav className="space-y-2">
            {modules.map((module) => {
              const isActive =
                pathname === module.href ||
                pathname.startsWith(module.href + '/');
              const Icon = module.icon;

              return (
                <Link key={module.id} href={module.href}>
                  <button
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent/20'
                    }`}
                    onClick={() => {
                      // Close sidebar on mobile after navigation
                      if (window.innerWidth < 768) {
                        useAppStore.setState({ sidebarOpen: false });
                      }
                    }}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{module.label}</span>
                  </button>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info */}
        <div className="absolute bottom-6 left-6 right-6 text-xs text-sidebar-foreground/60">
          <p>AI Study Planner</p>
          <p>v1.0.0</p>
        </div>
      </aside>
    </>
  );
}
