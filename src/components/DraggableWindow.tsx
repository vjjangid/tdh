import { useState, useRef, useEffect } from 'react';
import WindowContent from './WindowContent';

interface DraggableWindowProps {
  appId: string;
  title: string;
  icon: string;
  initialX: number;
  initialY: number;
  initialWidth: number;
  initialHeight: number;
  isFocused: boolean;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
  onPositionChange: (x: number, y: number) => void;
  contentComponent: string;
}

export default function DraggableWindow({
  appId,
  title,
  icon,
  initialX,
  initialY,
  initialWidth,
  initialHeight,
  isFocused,
  zIndex,
  onClose,
  onFocus,
  onPositionChange,
  contentComponent
}: DraggableWindowProps) {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeHandle, setResizeHandle] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState({ width: initialWidth, height: initialHeight });
  const [originalPosition, setOriginalPosition] = useState({ x: initialX, y: initialY });

  const windowRef = useRef<HTMLDivElement>(null);
  const titleBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragOffset.x;
        const newY = Math.max(28, e.clientY - dragOffset.y); // Don't go above menu bar
        setPosition({ x: newX, y: newY });
        onPositionChange(newX, newY);
      } else if (isResizing && resizeHandle) {
        handleResize(e);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragOffset, onPositionChange]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isMaximized && (e.target === titleBarRef.current || titleBarRef.current?.contains(e.target as Node))) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
    onFocus();
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const toggleMaximize = () => {
    if (!isMaximized) {
      // Store current state before maximizing
      setOriginalSize(size);
      setOriginalPosition(position);
    } else {
      // Restore original state
      setSize(originalSize);
      setPosition(originalPosition);
    }
    setIsMaximized(!isMaximized);
  };

  const handleResize = (e: MouseEvent) => {
    if (!resizeHandle) return;
    
    const rect = windowRef.current?.getBoundingClientRect();
    if (!rect) return;

    let newWidth = size.width;
    let newHeight = size.height;
    let newX = position.x;
    let newY = position.y;

    if (resizeHandle.includes('right')) {
      newWidth = e.clientX - rect.left;
    }
    if (resizeHandle.includes('left')) {
      newWidth = rect.right - e.clientX;
      newX = e.clientX;
    }
    if (resizeHandle.includes('bottom')) {
      newHeight = e.clientY - rect.top;
    }
    if (resizeHandle.includes('top')) {
      newHeight = rect.bottom - e.clientY;
      newY = e.clientY;
    }

    // Minimum size constraints
    newWidth = Math.max(300, newWidth);
    newHeight = Math.max(200, newHeight);

    setSize({ width: newWidth, height: newHeight });
    setPosition({ x: newX, y: newY });
  };

  const handleResizeStart = (e: React.MouseEvent, handle: string) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeHandle(handle);
    onFocus();
  };

  if (isMinimized) return null;

  const windowStyle = isMaximized 
    ? { 
        left: 0, 
        top: 0, 
        width: '100vw', 
        height: '100vh' 
      }
    : { 
        left: position.x, 
        top: position.y, 
        width: size.width, 
        height: size.height 
      };

  return (
    <div
      ref={windowRef}
      className={`
        absolute bg-white shadow-2xl overflow-hidden
        ${isMaximized ? 'rounded-none border-none' : 'rounded-lg border border-gray-300'}
        ${isFocused ? 'ring-2 ring-orange-600/50' : ''}
        ${isDragging ? 'cursor-move' : ''}
      `}
      style={{
        ...windowStyle,
        zIndex
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Title Bar */}
      <div
        ref={titleBarRef}
        className={`
          h-8 px-4 flex items-center justify-between
          ${isMaximized ? 'cursor-default' : 'cursor-move'}
          ${isFocused ? 'bg-orange-50 border-b border-orange-100' : 'bg-gray-50 border-b border-gray-200'}
          ${isDragging ? 'cursor-move' : ''}
        `}
      >
        {/* Title */}
        <div className="flex items-center space-x-2 flex-1">
          <span className="text-sm">{icon}</span>
          <span className="text-sm font-medium text-gray-800">{title}</span>
        </div>

        {/* Windows-style controls */}
        <div className="flex items-center">
          <button
            className="w-8 h-6 flex items-center justify-center hover:bg-orange-100 transition-colors text-gray-600 text-xs font-bold"
            onClick={(e) => {
              e.stopPropagation();
              toggleMinimize();
            }}
            title="Minimize"
          >
            −
          </button>
          <button
            className="w-8 h-6 flex items-center justify-center hover:bg-orange-100 transition-colors text-gray-600 text-xs font-bold"
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximize();
            }}
            title="Maximize"
          >
            {isMaximized ? '⧉' : '□'}
          </button>
          <button
            className="w-8 h-6 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors text-gray-600 text-xs font-bold"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            title="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 h-full bg-white overflow-hidden relative">
        <WindowContent appId={appId} contentComponent={contentComponent} />
        
        {/* Resize handles */}
        {!isMaximized && (
          <>
            {/* Corner handles */}
            <div 
              className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize"
              onMouseDown={(e) => handleResizeStart(e, 'top-left')}
            />
            <div 
              className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize"
              onMouseDown={(e) => handleResizeStart(e, 'top-right')}
            />
            <div 
              className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize"
              onMouseDown={(e) => handleResizeStart(e, 'bottom-left')}
            />
            <div 
              className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize bg-gradient-to-tl from-orange-400 to-transparent opacity-60 hover:opacity-100 transition-opacity"
              onMouseDown={(e) => handleResizeStart(e, 'bottom-right')}
            />
            
            {/* Edge handles */}
            <div 
              className="absolute top-0 left-3 right-3 h-1 cursor-n-resize"
              onMouseDown={(e) => handleResizeStart(e, 'top')}
            />
            <div 
              className="absolute bottom-0 left-3 right-3 h-1 cursor-s-resize"
              onMouseDown={(e) => handleResizeStart(e, 'bottom')}
            />
            <div 
              className="absolute left-0 top-3 bottom-3 w-1 cursor-w-resize"
              onMouseDown={(e) => handleResizeStart(e, 'left')}
            />
            <div 
              className="absolute right-0 top-3 bottom-3 w-1 cursor-e-resize"
              onMouseDown={(e) => handleResizeStart(e, 'right')}
            />
          </>
        )}
      </div>
    </div>
  );
}