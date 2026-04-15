"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUp, ArrowDown, ArrowRight, Download, Plus } from "lucide-react";
import { CanvasProvider, useCanvas } from "@/components/editor/CanvasContext";
import DraggableElement from "@/components/editor/DraggableElement";
import ImageUploader from "@/components/editor/ImageUploader";
import PropertiesPanel from "@/components/editor/PropertiesPanel";
import RulerGuides from "@/components/editor/RulerGuides";
import EditorSidebar from "@/components/editor/EditorSidebar";
import LayersPanel from "@/components/editor/LayersPanel";
import { generatePDF } from "@/utils/pdfGenerator";
import { useState, useEffect } from "react";
import PreviewModal from "@/components/editor/PreviewModal";

export default function EditorPage() {
    return (
        <CanvasProvider>
            <EditorLayout />
        </CanvasProvider>
    );
}

function EditorLayout() {
    const {
        elements,
        pages,
        currentPageId,
        setCurrentPageId,
        addPage,
        currentPage,
        selectElement,
        isDragging,
        hoveredElementId,
        selectedElementId,
        updateElement
    } = useCanvas();

    const [activeTab, setActiveTab] = useState("layout");
    const [showPreview, setShowPreview] = useState(false); // NEW STATE
    const activeElement = elements.find(el => el.id === (hoveredElementId || selectedElementId));

    // Keyboard Navigation for Moving Elements
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!selectedElementId) return;

            // Avoid interfering with inputs if we add them later
            if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;

            const moveAmount = e.shiftKey ? 10 : 1; // Shift for faster movement
            let dx = 0;
            let dy = 0;

            switch (e.key) {
                case "ArrowLeft": dx = -moveAmount; break;
                case "ArrowRight": dx = moveAmount; break;
                case "ArrowUp": dy = -moveAmount; break;
                case "ArrowDown": dy = moveAmount; break;
                default: return; // Exit if not an arrow key
            }

            e.preventDefault();

            const element = elements.find(el => el.id === selectedElementId);
            if (element) {
                updateElement(selectedElementId, {
                    x: element.x + dx,
                    y: element.y + dy
                });
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedElementId, elements, updateElement]);

    return (
        <div className="h-screen w-full bg-background flex flex-col overflow-hidden">
            <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 z-20">
                <div className="flex items-center gap-4">
                    <Link href="/" className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground">
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="flex flex-col">
                        <h1 className="font-semibold text-foreground">Untitled Portfolio</h1>
                        <span className="text-xs text-muted-foreground">A4 • Portrait</span>
                    </div>
                </div>

                {/* Page Navigation */}
                <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-md">
                    {pages.map((page, index) => (
                        <button
                            key={page.id}
                            onClick={() => setCurrentPageId(page.id)}
                            className={`px-3 py-1 text-xs font-medium rounded-sm transition-all ${currentPageId === page.id ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Page {index + 1}
                        </button>
                    ))}
                    <button
                        onClick={addPage}
                        className="p-1 hover:bg-background hover:shadow-sm rounded-sm text-muted-foreground hover:text-primary transition-all"
                        title="Add Page"
                    >
                        <Plus size={14} />
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowPreview(true)} // LINKED BUTTON
                        className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Preview
                    </button>
                    <button
                        onClick={() => generatePDF("canvas-area", "otograph-portfolio.pdf")}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                        <Download size={16} />
                        Export PDF
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <EditorSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                {/* Secondary Sidebar Layer (Layers Panel etc) */}
                {activeTab === "layers" && (
                    <div className="w-64 border-r border-border z-10 animate-in slide-in-from-left-10 duration-200">
                        <LayersPanel />
                    </div>
                )}

                <main className="flex-1 bg-muted/30 relative overflow-auto grid place-items-center p-8 transition-all" onClick={() => selectElement(null)}>
                    {/* Canvas Wrapper - Relative for external guides */}
                    <div className="relative">
                        {/* Measurement Guides - Rendered outside canvas clip area */}
                        {(activeElement || isDragging) && (
                            <RulerGuides element={activeElement!} />
                        )}

                        <div
                            id="canvas-area"
                            className="w-[595px] h-[842px] shadow-2xl relative transition-transform duration-200 ease-out origin-center overflow-hidden group bg-white"
                            style={{ backgroundColor: currentPage?.background || '#ffffff' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Grid Overlay */}
                            <div
                                className={`absolute inset-0 pointer-events-none transition-opacity duration-200 z-0 ${isDragging ? "opacity-100" : "opacity-0"}`}
                                style={{
                                    backgroundImage: `linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)`,
                                    backgroundSize: '4px 4px'
                                }}
                            />

                            {elements.map((el) => (
                                <DraggableElement key={el.id} element={el} />
                            ))}

                            {elements.length === 0 && (
                                <div className="absolute inset-0 grid place-items-center text-muted-foreground/20 pointer-events-none">
                                    <span className="text-4xl font-light">Drag elements here</span>
                                </div>
                            )}

                            {/* Page Number Indicator */}
                            <div className="absolute bottom-4 right-4 text-[10px] text-muted-foreground/50 pointer-events-none">
                                {pages.findIndex(p => p.id === currentPageId) + 1} / {pages.length}
                            </div>
                        </div>
                    </div>
                </main>

                {/* Keyboard Shortcut Hint */}
                {activeElement && (
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900/90 text-zinc-100 px-4 py-2.5 rounded-full text-xs font-medium backdrop-blur-md border border-zinc-800/50 shadow-2xl pointer-events-none transition-all animate-in fade-in slide-in-from-bottom-2 z-50 flex items-center gap-2 ring-1 ring-white/10">
                        <span className="opacity-90">Use</span>
                        <div className="flex gap-1">
                            <kbd className="hidden sm:inline-flex items-center justify-center w-5 h-5 text-[10px] font-sans font-bold text-zinc-300 bg-zinc-800 border border-zinc-700/50 rounded shadow-[0_2px_0_rgba(0,0,0,0.5)]">
                                <ArrowLeft size={10} />
                            </kbd>
                            <div className="flex flex-col gap-0.5">
                                <kbd className="hidden sm:inline-flex items-center justify-center w-5 h-5 text-[10px] font-sans font-bold text-zinc-300 bg-zinc-800 border border-zinc-700/50 rounded shadow-[0_2px_0_rgba(0,0,0,0.5)]">
                                    <ArrowUp size={10} />
                                </kbd>
                                <kbd className="hidden sm:inline-flex items-center justify-center w-5 h-5 text-[10px] font-sans font-bold text-zinc-300 bg-zinc-800 border border-zinc-700/50 rounded shadow-[0_2px_0_rgba(0,0,0,0.5)]">
                                    <ArrowDown size={10} />
                                </kbd>
                            </div>
                            <kbd className="hidden sm:inline-flex items-center justify-center w-5 h-5 text-[10px] font-sans font-bold text-zinc-300 bg-zinc-800 border border-zinc-700/50 rounded shadow-[0_2px_0_rgba(0,0,0,0.5)]">
                                <ArrowRight size={10} />
                            </kbd>
                        </div>
                        <span className="opacity-90">to move</span>
                    </div>
                )}

                <PropertiesPanel />
            </div>

            {/* PREVIEW MODAL */}
            <PreviewModal isOpen={showPreview} onClose={() => setShowPreview(false)} />
        </div>
    );
}
