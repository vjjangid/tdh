import { useState } from 'react';
import { useDragAndDrop } from '../lib/hooks/useDragAndDrop';

interface AppIcon {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

interface DraggableDesktopIconProps {
  app: AppIcon;
  initialPosition: { x: number; y: number };
  onOpenApp: (appId: string) => void;
  onPositionChange: (appId: string, position: { x: number; y: number }) => void;
  isSelected: boolean;
  onSelect: (appId: string) => void;
}

export default function DraggableDesktopIcon({
  app,
  initialPosition,
  onOpenApp,
  onPositionChange,
  isSelected,
  onSelect,
}: DraggableDesktopIconProps) {
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState<NodeJS.Timeout | null>(null);

  const {
    position,
    isDragging,
    elementRef,
    handleMouseDown,
  } = useDragAndDrop({
    initialPosition,
    gridSize: 20,
    onPositionChange: (newPosition) => {
      onPositionChange(app.id, newPosition);
    },
  });

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelect(app.id);
    // Single click opens app
    onOpenApp(app.id);
  };

  return (
    <div
      ref={elementRef}
      className={`
        absolute flex flex-col items-center p-3 rounded-lg cursor-pointer transition-all duration-200
        ${isDragging 
          ? 'scale-105 rotate-2 shadow-2xl z-50 bg-white/10' 
          : 'hover:bg-white/10 hover:scale-105'
        }
        ${isSelected ? 'bg-white/20 ring-2 ring-orange-400/50' : ''}
        ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
        select-none
      `}
      style={{
        left: position.x,
        top: position.y,
        transform: isDragging ? 'scale(1.1) rotate(3deg)' : 'none',
        zIndex: isDragging ? 1000 : isSelected ? 100 : 10,
        transition: isDragging ? 'none' : 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      {/* App icon with enhanced drag styling */}
      <div className={`
        w-16 h-16 ${app.color} rounded-xl flex items-center justify-center text-2xl mb-2
        shadow-lg transition-all duration-200
        ${isDragging ? 'shadow-2xl scale-110' : 'hover:shadow-xl hover:scale-105'}
      `}>
        {app.icon}
      </div>
      
      {/* App name with better visibility during drag */}
      <div className={`
        text-white text-xs font-medium text-center leading-tight max-w-20
        ${isDragging ? 'text-shadow-lg font-semibold' : ''}
        transition-all duration-200
      `}>
        {app.name}
      </div>
      
      {/* Drag indicator */}
      {isDragging && (
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
      )}
    </div>
  );
}

// Add text shadow utility for better visibility during drag
const style = `
  .text-shadow-lg {
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = style;
  document.head.appendChild(styleSheet);
}