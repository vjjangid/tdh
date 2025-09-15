import { useState } from 'react';
import DraggableWindow from './DraggableWindow';

interface WindowManagerProps {
  openWindows: string[];
  focusedWindow: string | null;
  onCloseWindow: (appId: string) => void;
  onFocusWindow: (appId: string) => void;
}

const windowConfigs = {
  'product-analytics': {
    title: 'Product Analytics',
    icon: '📊',
    initialWidth: 800,
    initialHeight: 600,
    content: 'ProductAnalyticsApp'
  },
  'feature-flags': {
    title: 'Feature Flags',
    icon: '🚩',
    initialWidth: 700,
    initialHeight: 500,
    content: 'FeatureFlagsApp'
  },
  'session-recording': {
    title: 'Session Recording',
    icon: '🎬',
    initialWidth: 900,
    initialHeight: 650,
    content: 'SessionRecordingApp'
  },
  'ab-testing': {
    title: 'A/B Testing',
    icon: '🧪',
    initialWidth: 750,
    initialHeight: 550,
    content: 'ABTestingApp'
  },
  'surveys': {
    title: 'Surveys',
    icon: '📝',
    initialWidth: 600,
    initialHeight: 500,
    content: 'SurveyApp'
  },
  'data-warehouse': {
    title: 'Data Warehouse',
    icon: '🏢',
    initialWidth: 850,
    initialHeight: 600,
    content: 'DataWarehouseApp'
  },
  'dashboard': {
    title: 'Dashboard',
    icon: '📈',
    initialWidth: 1000,
    initialHeight: 700,
    content: 'DashboardApp'
  },
  'settings': {
    title: 'Settings',
    icon: '⚙️',
    initialWidth: 600,
    initialHeight: 500,
    content: 'SettingsApp'
  },
  'docs': {
    title: 'Documentation',
    icon: '📚',
    initialWidth: 800,
    initialHeight: 600,
    content: 'DocsApp'
  },
  'blog': {
    title: 'Blog',
    icon: '📝',
    initialWidth: 900,
    initialHeight: 650,
    content: 'BlogApp'
  }
};

export default function WindowManager({ openWindows, focusedWindow, onCloseWindow, onFocusWindow }: WindowManagerProps) {
  const [windowPositions, setWindowPositions] = useState<Record<string, { x: number; y: number }>>({});

  const updateWindowPosition = (appId: string, x: number, y: number) => {
    setWindowPositions(prev => ({
      ...prev,
      [appId]: { x, y }
    }));
  };

  const getWindowPosition = (appId: string, index: number) => {
    if (windowPositions[appId]) {
      return windowPositions[appId];
    }
    // Default staggered positioning
    return {
      x: 100 + (index * 30),
      y: 80 + (index * 30)
    };
  };

  return (
    <>
      {openWindows.map((appId, index) => {
        const config = windowConfigs[appId as keyof typeof windowConfigs];
        if (!config) return null;

        const position = getWindowPosition(appId, index);
        const isFocused = focusedWindow === appId;

        return (
          <DraggableWindow
            key={appId}
            appId={appId}
            title={config.title}
            icon={config.icon}
            initialX={position.x}
            initialY={position.y}
            initialWidth={config.initialWidth}
            initialHeight={config.initialHeight}
            isFocused={isFocused}
            zIndex={isFocused ? 1000 : 100 + index}
            onClose={() => onCloseWindow(appId)}
            onFocus={() => onFocusWindow(appId)}
            onPositionChange={(x, y) => updateWindowPosition(appId, x, y)}
            contentComponent={config.content}
          />
        );
      })}
    </>
  );
}