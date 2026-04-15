"use client";

import React from "react";
import { useCanvas } from "./CanvasContext";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

interface PreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PreviewModal({ isOpen, onClose }: PreviewModalProps) {
    const { pages } = useCanvas();
    const [previewPageId, setPreviewPageId] = useState<string>(pages[0]?.id);

    useEffect(() => {
        if (isOpen && pages.length > 0) {
            setPreviewPageId(pages[0].id);
        }
    }, [isOpen, pages]);

    if (!isOpen) return null;

    const currentPage = pages.find(p => p.id === previewPageId) || pages[0];
    const currentIndex = pages.findIndex(p => p.id === previewPageId);

    const handleNext = () => {
        if (currentIndex < pages.length - 1) {
            setPreviewPageId(pages[currentIndex + 1].id);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setPreviewPageId(pages[currentIndex - 1].id);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col animate-in fade-in duration-200">
            {/* Toolbar */}
            <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-card/50">
                <div className="flex items-center gap-4">
                    <h2 className="font-semibold text-lg">Preview Mode</h2>
                    <span className="text-sm text-muted-foreground px-2 py-1 bg-muted rounded-md">
                        Page {currentIndex + 1} of {pages.length}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto flex items-center justify-center p-8 relative">

                {/* Navigation Buttons */}
                {pages.length > 1 && (
                    <>
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className="absolute left-8 p-3 rounded-full bg-card border border-border shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 transition-all"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={currentIndex === pages.length - 1}
                            className="absolute right-8 p-3 rounded-full bg-card border border-border shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 transition-all"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </>
                )}

                {/* The Page */}
                <div
                    className="w-[595px] h-[842px] shadow-2xl relative bg-white overflow-hidden transition-all duration-300"
                    style={{ backgroundColor: currentPage?.background || '#ffffff' }}
                >
                    {currentPage.elements.map(element => (
                        <div
                            key={element.id}
                            className="absolute"
                            style={{
                                left: element.x,
                                top: element.y,
                                width: element.width,
                                height: element.height,
                                ...element.style, // Apply basic text styles like color, font, etc.
                                // Shape specific styles need to be handled carefully if they were on the container in DraggableElement
                                borderRadius: element.style?.shapeType === 'circle' ? '50%' : element.style?.borderRadius,
                                backgroundColor: element.type === 'shape' ? element.style?.backgroundColor : undefined,
                                border: element.type === 'shape' && element.style?.borderWidth ? `${element.style.borderWidth} solid ${element.style.borderColor}` : undefined
                            }}
                        >
                            {element.type === "image" && (
                                <img
                                    src={element.content}
                                    alt="Preview"
                                    className="w-full h-full object-cover"
                                />
                            )}
                            {element.type === "text" && (
                                <div className="w-full h-full whitespace-pre-wrap break-words">
                                    {element.content}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
