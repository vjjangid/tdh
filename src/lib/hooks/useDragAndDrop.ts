import React, { useState, useRef, useCallback } from 'react';

interface Position {
  x: number;
  y: number;
}

interface DragState {
  isDragging: boolean;
  dragOffset: Position;
  startPosition: Position;
}

interface UseDragAndDropProps {
  initialPosition: Position;
  gridSize?: number;
  onPositionChange?: (position: Position) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export function useDragAndDrop({
  initialPosition,
  gridSize = 20,
  onPositionChange,
  onDragStart,
  onDragEnd,
}: UseDragAndDropProps) {
  const [position, setPosition] = useState<Position>(initialPosition);
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    dragOffset: { x: 0, y: 0 },
    startPosition: { x: 0, y: 0 },
  });

  const elementRef = useRef<HTMLDivElement>(null);

  const snapToGrid = useCallback((pos: Position): Position => {
    return {
      x: Math.round(pos.x / gridSize) * gridSize,
      y: Math.round(pos.y / gridSize) * gridSize,
    };
  }, [gridSize]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const parentRect = elementRef.current.parentElement?.getBoundingClientRect();
    
    if (!parentRect) return;

    const dragOffset = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    setDragState({
      isDragging: true,
      dragOffset,
      startPosition: position,
    });

    onDragStart?.();
    e.preventDefault();
  }, [position, onDragStart]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.isDragging || !elementRef.current?.parentElement) return;

    const parentRect = elementRef.current.parentElement.getBoundingClientRect();
    
    const newPosition = {
      x: e.clientX - parentRect.left - dragState.dragOffset.x,
      y: e.clientY - parentRect.top - dragState.dragOffset.y,
    };

    // Constrain within parent bounds
    const constrainedPosition = {
      x: Math.max(0, Math.min(newPosition.x, parentRect.width - 100)), // Assuming icon width ~100px
      y: Math.max(0, Math.min(newPosition.y, parentRect.height - 100)),
    };

    setPosition(constrainedPosition);
  }, [dragState]);

  const handleMouseUp = useCallback(() => {
    if (!dragState.isDragging) return;

    const snappedPosition = snapToGrid(position);
    
    // Add smooth transition to final position
    setDragState(prev => ({
      ...prev,
      isDragging: false,
    }));
    
    // Delay position update to allow smooth animation
    setTimeout(() => {
      setPosition(snappedPosition);
      onPositionChange?.(snappedPosition);
    }, 50);

    onDragEnd?.();
  }, [dragState.isDragging, position, snapToGrid, onPositionChange, onDragEnd]);

  // Set up global mouse events
  React.useEffect(() => {
    if (dragState.isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'grabbing';
      document.body.style.userSelect = 'none';

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      };
    }
  }, [dragState.isDragging, handleMouseMove, handleMouseUp]);

  return {
    position,
    isDragging: dragState.isDragging,
    elementRef,
    handleMouseDown,
    setPosition,
  };
}