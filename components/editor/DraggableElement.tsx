"use client";

import React, { useRef } from "react";
import Draggable from "react-draggable"; // using react-draggable for easy absolute positioning
import { useCanvas, CanvasElement } from "./CanvasContext";
import ResizeHandle from "./ResizeHandle";

interface CanvasElementProps {
    element: CanvasElement;
}

export default function DraggableElement({ element }: CanvasElementProps) {
    const { updateElement, removeElement, selectElement, selectedElementId, setIsDragging, setHoveredElementId } = useCanvas();
    const isSelected = selectedElementId === element.id;
    const nodeRef = useRef(null);

    // Handle drag stop to update position in context
    const handleStop = (e: any, data: any) => {
        setIsDragging(false);
        updateElement(element.id, { x: data.x, y: data.y });
    };

    const handleStart = () => {
        setIsDragging(true);
        selectElement(element.id);
    };

    const handleResize = (dx: number, dy: number, direction: string) => {
        const currentWidth = element.width || 100;
        const currentHeight = element.height || 100;
        const currentX = element.x;
        const currentY = element.y;

        let newWidth = currentWidth;
        let newHeight = currentHeight;
        let newX = currentX;
        let newY = currentY;

        if (direction.includes("e")) newWidth += dx;
        if (direction.includes("w")) {
            newWidth -= dx;
            newX += dx;
        }
        if (direction.includes("s")) newHeight += dy;
        if (direction.includes("n")) {
            newHeight -= dy;
            newY += dy;
        }

        // Minimum size constraint
        if (newWidth < 20) newWidth = 20;
        if (newHeight < 20) newHeight = 20;

        updateElement(element.id, {
            width: newWidth,
            height: newHeight,
            x: newX,
            y: newY
        });
    };

    return (
        <Draggable
            nodeRef={nodeRef}
            position={{ x: element.x, y: element.y }}
            onStart={handleStart}
            onStop={handleStop}
            onMouseDown={(e) => {
                e.stopPropagation(); // Stop propagation to prevent deselect
                selectElement(element.id);
            }}
            bounds="parent"
            grid={[4, 4]} // Snap to 4px grid for finer control
            disabled={element.id !== selectedElementId && false} // Optional: only drag when selected? No, standard behavior is drag anywhere.
        >
            <div
                ref={nodeRef}
                className={`absolute group box - border ${isSelected ? "ring-2 ring-primary z-50 dashed-ring" : "hover:ring-1 hover:ring-primary/50 z-10"} `}
                style={{
                    width: element.width,
                    height: element.height,
                    cursor: 'move',
                    borderRadius: element.style?.shapeType === 'circle' ? '50%' : element.style?.borderRadius,
                    backgroundColor: element.type === 'shape' ? element.style?.backgroundColor : undefined,
                    border: element.type === 'shape' && element.style?.borderWidth ? `${element.style.borderWidth} solid ${element.style.borderColor} ` : undefined
                }}
                onMouseEnter={() => setHoveredElementId(element.id)}
                onMouseLeave={() => setHoveredElementId(null)}
            >
                {isSelected && (
                    <>
                        {/* Delete Button */}
                        <div className="absolute -top-3 -right-3 z-50 bg-background rounded-full shadow-md border hover:bg-destructive hover:text-destructive-foreground cursor-pointer p-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                removeElement(element.id);
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </div>

                        {/* Resize Handles */}
                        <ResizeHandle onResize={handleResize} />
                    </>
                )}

                {element.type === "image" && (
                    <img
                        src={element.content}
                        alt="Draggable"
                        className="w-full h-full object-cover pointer-events-none select-none"
                    />
                )}

                {element.type === "text" && (
                    <div
                        className="w-full h-full p-2 select-none text-foreground focus:outline-none"
                        style={element.style}
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => updateElement(element.id, { content: e.currentTarget.textContent || "" })}
                    >
                        {element.content}
                    </div>
                )}

                {/* Shapes are rendered via the main div background/border styles */}
            </div>
        </Draggable>
    );
}
