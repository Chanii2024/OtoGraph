"use client";

import React from "react";
import { CanvasElement } from "./CanvasContext";

export default function RulerGuides({ element }: { element: CanvasElement }) {
    if (!element) return null;

    return (
        <div className="absolute inset-0 pointer-events-none z-50">
            {/* Top Guide (Vertical Line tracking X) */}
            <div
                className="absolute w-px h-full border-l border-dashed border-red-500/60"
                style={{ left: element.x }}
            >
                {/* Label outside top edge */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                    {Math.round(element.x)}
                </div>
            </div>

            {/* Left Guide (Horizontal Line tracking Y) */}
            <div
                className="absolute h-px w-full border-t border-dashed border-red-500/60"
                style={{ top: element.y }}
            >
                {/* Label outside left edge */}
                <div className="absolute -left-8 top-1/2 -translate-y-1/2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm min-w-[24px] text-center">
                    {Math.round(element.y)}
                </div>
            </div>
        </div>
    );
}
