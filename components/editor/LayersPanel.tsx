"use client";

import React from "react";
import { useCanvas } from "./CanvasContext";
import { GripVertical, Lock, Eye, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { Reorder } from "framer-motion";

export default function LayersPanel() {
    const { elements, reorderElements, selectedElementId, selectElement, removeElement } = useCanvas();

    // Create a reversed copy for display because usually top layers are shown at the top of the list,
    // but in DOM, the last element is on top. 
    // Wait, let's keep it simple: Top of list = Top layer (Last in array).
    const reversedElements = [...elements].reverse();

    const handleReorder = (newOrder: any[]) => {
        // The Reorder component gives us the new order of the reversed array
        // We need to reverse it back to match DOM order (First = Bottom)
        reorderElements([...newOrder].reverse());
    };

    return (
        <div className="flex flex-col h-full bg-card border-l border-border select-none">
            <div className="p-4 border-b border-border">
                <h2 className="font-semibold text-sm">Layers</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
                {elements.length === 0 && (
                    <div className="text-center text-muted-foreground text-xs py-10 opacity-50">
                        No elements
                    </div>
                )}

                <Reorder.Group axis="y" values={reversedElements} onReorder={handleReorder} className="space-y-1">
                    {reversedElements.map((element) => (
                        <Reorder.Item
                            key={element.id}
                            value={element}
                            className={`flex items-center gap-2 p-2 rounded-md border text-xs cursor-pointer group transition-colors ${selectedElementId === element.id
                                    ? "bg-primary/10 border-primary/50 text-foreground"
                                    : "bg-muted/30 border-transparent hover:bg-muted text-muted-foreground hover:text-foreground"
                                }`}
                            onClick={() => selectElement(element.id)}
                            whileDrag={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.1)" }}
                        >
                            <GripVertical size={14} className="text-muted-foreground cursor-grab active:cursor-grabbing opacity-50 hover:opacity-100" />

                            <div className="w-6 h-6 rounded bg-background border border-border flex items-center justify-center overflow-hidden shrink-0">
                                {element.type === "image" && (
                                    <img src={element.content} className="w-full h-full object-cover" />
                                )}
                                {element.type === "text" && (
                                    <span className="text-[8px] font-serif">Aa</span>
                                )}
                                {element.type === "shape" && (
                                    <div
                                        className="w-3 h-3 border border-current"
                                        style={{
                                            borderRadius: element.style.borderRadius,
                                            backgroundColor: element.style.backgroundColor
                                        }}
                                    />
                                )}
                            </div>

                            <div className="flex-1 truncate font-medium">
                                {element.type === "image" ? "Image" : element.type === "shape" ? "Shape" : element.content.slice(0, 15) || "Text Layer"}
                            </div>

                            {/* Actions on Hover */}
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 hover:text-foreground" title="Lock (Coming soon)">
                                    <Lock size={12} />
                                </button>
                                <button
                                    className="p-1 hover:text-red-500"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeElement(element.id);
                                    }}
                                >
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </Reorder.Item>
                    ))}
                </Reorder.Group>
            </div>
        </div>
    );
}
