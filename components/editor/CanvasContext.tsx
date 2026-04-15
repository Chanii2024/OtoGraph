"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type ElementType = "image" | "text" | "shape";

export interface CanvasElement {
    id: string;
    type: ElementType;
    x: number;
    y: number;
    content: string; // Image URL or Text content
    width?: number;
    height?: number;
    rotation?: number;
    style: React.CSSProperties & {
        fontFamily?: string;
        fontSize?: string;
        fontWeight?: string | number;
        fontStyle?: string;
        textDecoration?: string;
        color?: string;
        textAlign?: "left" | "center" | "right";
        backgroundColor?: string;
        borderColor?: string;
        borderWidth?: string;
        borderRadius?: string;
        shapeType?: "rectangle" | "circle";
    };
}

export interface Page {
    id: string;
    background: string;
    elements: CanvasElement[];
}

interface CanvasContextType {
    pages: Page[];
    currentPageId: string;
    currentPage: Page | undefined;
    setCurrentPageId: (id: string) => void;
    addPage: () => void;
    removePage: (id: string) => void;
    updatePageBackground: (color: string) => void;

    elements: CanvasElement[]; // Helper to get elements of current page
    addElement: (element: CanvasElement) => void;
    updateElement: (id: string, updates: Partial<CanvasElement>) => void;
    removeElement: (id: string) => void;
    selectedElementId: string | null;
    selectElement: (id: string | null) => void;
    hoveredElementId: string | null;
    setHoveredElementId: (id: string | null) => void;
    isDragging: boolean;
    setIsDragging: (isDragging: boolean) => void;
    reorderElements: (newOrder: CanvasElement[]) => void;
}

const CanvasContext = createContext<CanvasContextType | undefined>(undefined);

export function CanvasProvider({ children }: { children: ReactNode }) {
    const [pages, setPages] = useState<Page[]>([
        { id: "page-1", background: "#ffffff", elements: [] }
    ]);
    const [currentPageId, setCurrentPageId] = useState<string>("page-1");
    const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
    const [hoveredElementId, setHoveredElementId] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const currentPage = pages.find(p => p.id === currentPageId);

    const addPage = () => {
        const newPageId = `page-${Date.now()}`;
        setPages(prev => [...prev, { id: newPageId, background: "#ffffff", elements: [] }]);
        setCurrentPageId(newPageId);
        setSelectedElementId(null);
    };

    const removePage = (id: string) => {
        if (pages.length <= 1) return;
        setPages(prev => prev.filter(p => p.id !== id));
        if (currentPageId === id) {
            setCurrentPageId(pages[0].id);
        }
    };

    const updatePageBackground = (color: string) => {
        setPages(prev => prev.map(p => p.id === currentPageId ? { ...p, background: color } : p));
    };

    const addElement = (element: CanvasElement) => {
        setPages(prev => prev.map(p => {
            if (p.id === currentPageId) {
                return { ...p, elements: [...p.elements, element] };
            }
            return p;
        }));
    };

    const updateElement = (id: string, updates: Partial<CanvasElement>) => {
        setPages(prev => prev.map(p => {
            if (p.elements.some(el => el.id === id)) {
                return {
                    ...p,
                    elements: p.elements.map(el => el.id === id ? { ...el, ...updates, style: { ...el.style, ...(updates.style || {}) } } : el)
                };
            }
            return p;
        }));
    };

    const removeElement = (id: string) => {
        setPages(prev => prev.map(p => ({
            ...p,
            elements: p.elements.filter(el => el.id !== id)
        })));
        if (selectedElementId === id) setSelectedElementId(null);
    };

    const reorderElements = (newOrder: CanvasElement[]) => {
        setPages(prev => prev.map(p => {
            if (p.id === currentPageId) {
                return { ...p, elements: newOrder };
            }
            return p;
        }));
    };

    const selectElement = (id: string | null) => {
        setSelectedElementId(id);
    };

    return (
        <CanvasContext.Provider
            value={{
                pages,
                currentPageId,
                currentPage,
                setCurrentPageId,
                addPage,
                removePage,
                updatePageBackground,
                elements: currentPage?.elements || [],
                addElement,
                updateElement,
                removeElement,
                reorderElements,
                selectedElementId,
                selectElement,
                hoveredElementId,
                setHoveredElementId,
                isDragging,
                setIsDragging,
            }}
        >
            {children}
        </CanvasContext.Provider>
    );
}

export function useCanvas() {
    const context = useContext(CanvasContext);
    if (!context) {
        throw new Error("useCanvas must be used within a CanvasProvider");
    }
    return context;
}
