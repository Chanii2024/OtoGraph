"use client";

import React, { useEffect, useState } from "react";

interface ResizeHandleProps {
    onResize: (dx: number, dy: number, direction: string) => void;
}

export default function ResizeHandle({ onResize }: ResizeHandleProps) {
    const [isResizing, setIsResizing] = useState(false);
    const [direction, setDirection] = useState("");

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizing) return;
            onResize(e.movementX, e.movementY, direction);
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            setDirection("");
        };

        if (isResizing) {
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
        }

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [isResizing, direction, onResize]);

    const startResize = (e: React.MouseEvent, dir: string) => {
        e.stopPropagation(); // Prevent drag
        setIsResizing(true);
        setDirection(dir);
    };

    const handleClasses = "absolute w-3 h-3 bg-primary border border-white rounded-full z-50 transition-transform hover:scale-125";

    return (
        <>
            {/* Corners */}
            <div className={`${handleClasses} -top-1.5 -left-1.5 cursor-nw-resize`} onMouseDown={(e) => startResize(e, "nw")} />
            <div className={`${handleClasses} -top-1.5 -right-1.5 cursor-ne-resize`} onMouseDown={(e) => startResize(e, "ne")} />
            <div className={`${handleClasses} -bottom-1.5 -left-1.5 cursor-sw-resize`} onMouseDown={(e) => startResize(e, "sw")} />
            <div className={`${handleClasses} -bottom-1.5 -right-1.5 cursor-se-resize`} onMouseDown={(e) => startResize(e, "se")} />

            {/* Edges (Optional, for now just corners to keep it clean) */}
        </>
    );
}
