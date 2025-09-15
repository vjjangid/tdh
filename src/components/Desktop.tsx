import { useState } from 'react';
import MenuBar from './MenuBar';
import DesktopGrid from './DesktopGrid';
import WindowManager from './WindowManager';

export default function Desktop() {
  const [openWindows, setOpenWindows] = useState<string[]>([]);
  const [focusedWindow, setFocusedWindow] = useState<string | null>(null);

  const openWindow = (appId: string) => {
    if (!openWindows.includes(appId)) {
      setOpenWindows([...openWindows, appId]);
    }
    setFocusedWindow(appId);
  };

  const closeWindow = (appId: string) => {
    setOpenWindows(openWindows.filter(id => id !== appId));
    if (focusedWindow === appId) {
      setFocusedWindow(openWindows.length > 1 ? openWindows[0] : null);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col relative">
      {/* macOS-style Menu Bar */}
      <MenuBar />
      
      {/* Desktop Background with App Icons */}
      <div className="flex-1 relative">
        <DesktopGrid onOpenApp={openWindow} />
        
        {/* Window Manager for draggable windows */}
        <WindowManager 
          openWindows={openWindows}
          focusedWindow={focusedWindow}
          onCloseWindow={closeWindow}
          onFocusWindow={setFocusedWindow}
        />
      </div>
    </div>
  );
}