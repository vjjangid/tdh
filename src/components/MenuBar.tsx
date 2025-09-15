import { useState, useEffect } from 'react';

export default function MenuBar() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      hour: '2-digit', 
      minute: '2-digit'
    });
  };

  const menuItems = [
    { id: 'posthog', label: '🦔 PostHog' },
    { id: 'file', label: 'File' },
    { id: 'edit', label: 'Edit' },
    { id: 'view', label: 'View' },
    { id: 'window', label: 'Window' },
    { id: 'help', label: 'Help' }
  ];

  return (
    <div className="h-7 bg-orange-600/30 backdrop-blur-md border-b border-yellow-200/20 flex items-center justify-between px-4 text-sm font-medium text-white/95 relative z-50">
      {/* Left side - Apple logo and app menus */}
      <div className="flex items-center space-x-4">
        {/* Apple logo */}
        <button className="hover:bg-yellow-400/20 px-2 py-1 rounded text-lg">
          🦔
        </button>
        
        {/* Menu items */}
        {menuItems.map((item) => (
          <button
            key={item.id}
            className="hover:bg-yellow-400/20 px-2 py-1 rounded transition-colors"
            onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Right side - System status */}
      <div className="flex items-center space-x-4">
        {/* Battery */}
        <div className="flex items-center space-x-1">
          <span className="text-xs">🔋</span>
          <span className="text-xs">87%</span>
        </div>
        
        {/* WiFi */}
        <span className="text-sm">📶</span>
        
        {/* Search */}
        <button className="hover:bg-white/10 p-1 rounded">
          🔍
        </button>
        
        {/* Control Center */}
        <button className="hover:bg-white/10 p-1 rounded">
          ⚙️
        </button>
        
        {/* Current time */}
        <div className="text-xs font-mono">
          {formatTime(currentTime)}
        </div>
      </div>

      {/* Dropdown menus */}
      {activeMenu === 'posthog' && (
        <div className="absolute top-7 left-4 bg-gray-800/95 backdrop-blur-md rounded-lg border border-gray-600 py-2 min-w-48 shadow-xl">
          <div className="px-4 py-2 text-sm font-semibold border-b border-gray-600">
            About PostHog
          </div>
          <div className="px-4 py-2 text-sm hover:bg-white/10 cursor-pointer">
            Preferences...
          </div>
          <div className="px-4 py-2 text-sm hover:bg-white/10 cursor-pointer">
            Services
          </div>
          <div className="border-t border-gray-600 my-1"></div>
          <div className="px-4 py-2 text-sm hover:bg-white/10 cursor-pointer">
            Hide PostHog
          </div>
          <div className="px-4 py-2 text-sm hover:bg-white/10 cursor-pointer">
            Quit PostHog
          </div>
        </div>
      )}
    </div>
  );
}