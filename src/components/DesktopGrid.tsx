import { useState, useEffect } from 'react';
import DraggableDesktopIcon from './DraggableDesktopIcon';

interface DesktopGridProps {
  onOpenApp: (appId: string) => void;
}

interface AppIcon {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

const applications: AppIcon[] = [
  {
    id: 'blog',
    name: 'Blog',
    icon: '📝',
    description: 'Read our blog posts',
    color: 'bg-orange-600'
  },
  {
    id: 'about-me',
    name: 'About Me',
    icon: '👤',
    description: 'Learn about me',
    color: 'bg-yellow-500'
  }
];

export default function DesktopGrid({ onOpenApp }: DesktopGridProps) {
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [iconPositions, setIconPositions] = useState<Record<string, { x: number; y: number }>>({});

  // Initialize positions from localStorage or default grid positions
  useEffect(() => {
    const savedPositions = localStorage.getItem('desktop-icon-positions');
    if (savedPositions) {
      setIconPositions(JSON.parse(savedPositions));
    } else {
      // Scattered positions across desktop to prevent overlapping
      const defaultPositions: Record<string, { x: number; y: number }> = {};
      
      // Define positions for the two apps
      const scatteredPositions = [
        { x: 120, y: 180 },  // Blog
        { x: 350, y: 250 },  // About Me
      ];
      
      applications.forEach((app, index) => {
        if (scatteredPositions[index]) {
          defaultPositions[app.id] = scatteredPositions[index];
        } else {
          // Fallback for any extra apps
          const fallbackCol = index % 3;
          const fallbackRow = Math.floor(index / 3);
          defaultPositions[app.id] = {
            x: 80 + fallbackCol * 200,
            y: 150 + fallbackRow * 160,
          };
        }
      });
      setIconPositions(defaultPositions);
    }
  }, []);

  const handlePositionChange = (appId: string, position: { x: number; y: number }) => {
    const newPositions = { ...iconPositions, [appId]: position };
    setIconPositions(newPositions);
    localStorage.setItem('desktop-icon-positions', JSON.stringify(newPositions));
  };

  const handleIconSelect = (appId: string) => {
    setSelectedIcon(selectedIcon === appId ? null : appId);
  };

  const handleDesktopClick = (e: React.MouseEvent) => {
    // Only deselect if clicking on the desktop background, not on icons
    if (e.target === e.currentTarget) {
      setSelectedIcon(null);
    }
  };

  return (
    <div className="absolute inset-0 p-8" onClick={handleDesktopClick}>
      {/* Welcome message in center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 text-white/90">
            Welcome to PostHog OS
          </h1>
          <p className="text-xl text-white/70 mb-8">
            We're building every tool for product engineers to build successful products
          </p>
          <div className="text-white/50">
            Click an application to open
          </div>
        </div>
      </div>

      {/* Draggable Application Icons */}
      {applications.map((app) => {
        const position = iconPositions[app.id] || { x: 0, y: 0 };
        return (
          <DraggableDesktopIcon
            key={app.id}
            app={app}
            initialPosition={position}
            onOpenApp={onOpenApp}
            onPositionChange={handlePositionChange}
            isSelected={selectedIcon === app.id}
            onSelect={handleIconSelect}
          />
        );
      })}

      {/* PostHog branding in bottom right */}
      <div className="absolute bottom-8 right-8 text-white/40 text-sm">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🦔</span>
          <span>PostHog OS v2024</span>
        </div>
      </div>
    </div>
  );
}