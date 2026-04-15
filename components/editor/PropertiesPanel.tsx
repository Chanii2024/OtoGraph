"use client";

import React, { useState } from "react";
import { useCanvas } from "./CanvasContext";
import {
    Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight,
    Type, Palette, Layout, Search, ChevronDown
} from "lucide-react";

const POPULAR_FONTS = [
    { name: "Inter", value: "Inter, sans-serif" },
    { name: "Roboto", value: "Roboto, sans-serif" },
    { name: "Outfit", value: "var(--font-outfit), sans-serif" }, // Our app font
    { name: "Playfair Display", value: "'Playfair Display', serif" },
    { name: "Lato", value: "Lato, sans-serif" },
];

const ALL_FONTS = [
    {
        category: "Serif", fonts: [
            { name: "Times New Roman", value: "'Times New Roman', serif" },
            { name: "Georgia", value: "Georgia, serif" },
            { name: "Merriweather", value: "'Merriweather', serif" },
        ]
    },
    {
        category: "Sans-Serif", fonts: [
            { name: "Arial", value: "Arial, sans-serif" },
            { name: "Helvetica", value: "Helvetica, sans-serif" },
            { name: "Open Sans", value: "'Open Sans', sans-serif" },
        ]
    },
    {
        category: "Monospace", fonts: [
            { name: "Courier New", value: "'Courier New', monospace" },
            { name: "Fira Code", value: "'Fira Code', monospace" },
        ]
    },
];

export default function PropertiesPanel() {
    const { selectedElementId, elements, updateElement, currentPage, updatePageBackground } = useCanvas();

    const selectedElement = elements.find(el => el.id === selectedElementId);
    const [fontSearch, setFontSearch] = useState("");

    if (!selectedElement) {
        // Show Page Settings when no element is selected
        return (
            <div className="w-80 border-l border-border bg-card flex flex-col h-full overflow-y-auto">
                <div className="p-4 border-b border-border">
                    <h2 className="font-semibold text-sm flex items-center gap-2">
                        <Layout size={16} />
                        Page Settings
                    </h2>
                </div>
                <div className="p-6 space-y-6">
                    <div className="space-y-3">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Background</label>
                        <div className="flex gap-2 flex-wrap">
                            {["#ffffff", "#f8fafc", "#f3f4f6", "#e2e8f0", "#1e293b", "#0f172a", "#000000"].map(color => (
                                <button
                                    key={color}
                                    className={`w-8 h-8 rounded-full border border-border shadow-sm transition-transform hover:scale-110 ${currentPage?.background === color ? 'ring-2 ring-primary' : ''}`}
                                    style={{ backgroundColor: color }}
                                    onClick={() => updatePageBackground(color)}
                                />
                            ))}
                            <div className="relative">
                                <input
                                    type="color"
                                    className="w-8 h-8 rounded-full overflow-hidden opacity-0 absolute inset-0 cursor-pointer"
                                    value={currentPage?.background || "#ffffff"}
                                    onChange={(e) => updatePageBackground(e.target.value)}
                                />
                                <div className="w-8 h-8 rounded-full border border-border bg-gradient-to-br from-red-500 via-green-500 to-blue-500 flex items-center justify-center pointer-events-none">
                                    <Palette size={12} className="text-white drop-shadow-md" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const { style } = selectedElement;

    const handleStyleChange = (key: string, value: any) => {
        updateElement(selectedElement.id, {
            style: { ...style, [key]: value }
        });
    };

    const toggleStyle = (key: string, value: any, defaultValue: any = "normal") => {
        const current = (style as any)[key];
        handleStyleChange(key, current === value ? defaultValue : value);
    };

    return (
        <aside className="w-80 border-l border-border bg-card flex flex-col h-full overflow-y-auto z-20 shadow-xl">
            {selectedElement.type === "shape" ? (
                // Shape Properties
                <>
                    <div className="p-4 border-b border-border">
                        <h2 className="font-semibold text-sm flex items-center gap-2">
                            <Palette size={16} />
                            Shape Properties
                        </h2>
                    </div>
                    <div className="p-6 space-y-6">
                        {/* Shape Color */}
                        <div className="space-y-3">
                            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Fill Color</label>
                            <div className="flex gap-2 flex-wrap">
                                {/* Preset Colors */}
                                {["#e2e8f0", "#cbd5e1", "#94a3b8", "#64748b", "#ef4444", "#f97316", "#f59e0b", "#84cc16", "#10b981", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6", "#d946ef", "#f43f5e", "#000000", "#ffffff"].map(color => (
                                    <button
                                        key={color}
                                        className={`w-6 h-6 rounded-full border border-border shadow-sm transition-transform hover:scale-110 ${style?.backgroundColor === color ? 'ring-2 ring-primary ring-offset-1 ring-offset-card' : ''}`}
                                        style={{ backgroundColor: color }}
                                        onClick={() => handleStyleChange("backgroundColor", color)}
                                    />
                                ))}
                            </div>

                            {/* Custom Color Picker */}
                            <div className="flex items-center gap-3 pt-2">
                                <div className="relative group cursor-pointer">
                                    <input
                                        type="color"
                                        value={style?.backgroundColor || "#e2e8f0"}
                                        onChange={(e) => handleStyleChange("backgroundColor", e.target.value)}
                                        className="w-10 h-10 rounded-md overflow-hidden opacity-0 absolute inset-0 cursor-pointer z-10"
                                    />
                                    <div className="w-10 h-10 rounded-md border border-border shadow-sm flex items-center justify-center" style={{ backgroundColor: style?.backgroundColor || "#e2e8f0" }}></div>
                                </div>
                                <input
                                    type="text"
                                    value={style?.backgroundColor || ""}
                                    onChange={(e) => handleStyleChange("backgroundColor", e.target.value)}
                                    className="flex-1 bg-muted/30 border border-border rounded-md px-3 py-2 text-sm font-mono uppercase focus:outline-none focus:ring-1 focus:ring-primary"
                                    placeholder="#RRGGBB"
                                />
                            </div>
                        </div>

                        {/* Border Radius Control */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Corner Radius</label>
                                <span className="text-xs font-mono text-muted-foreground">{style?.borderRadius || "0px"}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="100" // Could be % or px, let's assume px or % based on impl
                                defaultValue={parseInt(style?.borderRadius?.toString() || "0")}
                                onChange={(e) => {
                                    // Heuristic: if current is %, keep %, else px
                                    const isPercent = style?.borderRadius?.toString().includes("%");
                                    handleStyleChange("borderRadius", `${e.target.value}${isPercent ? "%" : "px"}`);
                                }}
                                className="w-full accent-primary h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                    </div>
                </>
            ) : (
                // Text Properties (Existing Code)
                <>
                    <div className="p-4 border-b border-border">
                        <h2 className="font-semibold text-sm flex items-center gap-2">
                            <Type size={16} />
                            Text Properties
                        </h2>
                    </div>

                    <div className="p-6 space-y-8">
                        {/* Font Family Section */}
                        <div className="space-y-3">
                            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Typography</label>

                            <div className="relative group">
                                <Search className="absolute left-3 top-2.5 text-muted-foreground" size={14} />
                                <input
                                    type="text"
                                    placeholder="Search fonts..."
                                    className="w-full bg-muted/50 border border-border rounded-md py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                                    value={fontSearch}
                                    onChange={(e) => setFontSearch(e.target.value)}
                                />
                            </div>

                            <div className="h-40 overflow-y-auto border border-border rounded-md bg-background p-1 space-y-1 scrollbar-thin">
                                <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground bg-muted/30">POPULAR</div>
                                {POPULAR_FONTS.filter(f => f.name.toLowerCase().includes(fontSearch.toLowerCase())).map(font => (
                                    <button
                                        key={font.name}
                                        className={`w-full text-left px-3 py-2 text-sm rounded-sm hover:bg-muted transition-colors truncate ${style?.fontFamily === font.value ? 'bg-primary/10 text-primary' : ''}`}
                                        style={{ fontFamily: font.value }}
                                        onClick={() => handleStyleChange("fontFamily", font.value)}
                                    >
                                        {font.name}
                                    </button>
                                ))}

                                {ALL_FONTS.map(cat => {
                                    const filteredFonts = cat.fonts.filter(f => f.name.toLowerCase().includes(fontSearch.toLowerCase()));
                                    if (filteredFonts.length === 0) return null;
                                    return (
                                        <React.Fragment key={cat.category}>
                                            <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground bg-muted/30 mt-2">{cat.category.toUpperCase()}</div>
                                            {filteredFonts.map(font => (
                                                <button
                                                    key={font.name}
                                                    className={`w-full text-left px-3 py-2 text-sm rounded-sm hover:bg-muted transition-colors truncate ${style?.fontFamily === font.value ? 'bg-primary/10 text-primary' : ''}`}
                                                    style={{ fontFamily: font.value }}
                                                    onClick={() => handleStyleChange("fontFamily", font.value)}
                                                >
                                                    {font.name}
                                                </button>
                                            ))}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Font Style Controls */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 p-1 bg-muted/50 rounded-md border border-border">
                                <button
                                    onClick={() => toggleStyle("fontWeight", "bold")}
                                    className={`p-2 rounded hover:bg-background hover:shadow-sm transition-all flex-1 flex justify-center ${style?.fontWeight === "bold" ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}`}
                                >
                                    <Bold size={16} />
                                </button>
                                <button
                                    onClick={() => toggleStyle("fontStyle", "italic")}
                                    className={`p-2 rounded hover:bg-background hover:shadow-sm transition-all flex-1 flex justify-center ${style?.fontStyle === "italic" ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}`}
                                >
                                    <Italic size={16} />
                                </button>
                                <button
                                    onClick={() => toggleStyle("textDecoration", "underline", "none")}
                                    className={`p-2 rounded hover:bg-background hover:shadow-sm transition-all flex-1 flex justify-center ${style?.textDecoration === "underline" ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}`}
                                >
                                    <Underline size={16} />
                                </button>
                            </div>

                            <div className="flex items-center gap-2 p-1 bg-muted/50 rounded-md border border-border">
                                <button
                                    onClick={() => handleStyleChange("textAlign", "left")}
                                    className={`p-2 rounded hover:bg-background hover:shadow-sm transition-all flex-1 flex justify-center ${style?.textAlign === "left" || !style?.textAlign ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}`}
                                >
                                    <AlignLeft size={16} />
                                </button>
                                <button
                                    onClick={() => handleStyleChange("textAlign", "center")}
                                    className={`p-2 rounded hover:bg-background hover:shadow-sm transition-all flex-1 flex justify-center ${style?.textAlign === "center" ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}`}
                                >
                                    <AlignCenter size={16} />
                                </button>
                                <button
                                    onClick={() => handleStyleChange("textAlign", "right")}
                                    className={`p-2 rounded hover:bg-background hover:shadow-sm transition-all flex-1 flex justify-center ${style?.textAlign === "right" ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}`}
                                >
                                    <AlignRight size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Color Picker */}
                        <div className="space-y-3">
                            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Color</label>
                            <div className="flex items-center gap-3">
                                <div className="relative group cursor-pointer">
                                    <input
                                        type="color"
                                        value={style?.color || "#000000"}
                                        onChange={(e) => handleStyleChange("color", e.target.value)}
                                        className="w-10 h-10 rounded-md overflow-hidden opacity-0 absolute inset-0 cursor-pointer z-10"
                                    />
                                    <div className="w-10 h-10 rounded-md border border-border shadow-sm flex items-center justify-center" style={{ backgroundColor: style?.color || "#000000" }}>
                                    </div>
                                </div>
                                <input
                                    type="text"
                                    value={style?.color || "#000000"}
                                    onChange={(e) => handleStyleChange("color", e.target.value)}
                                    className="flex-1 bg-muted/30 border border-border rounded-md px-3 py-2 text-sm font-mono uppercase focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                            </div>
                        </div>

                        {/* Size Slider */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Size</label>
                                <span className="text-xs font-mono text-muted-foreground">{parseInt(style?.fontSize?.toString() || "16")}px</span>
                            </div>
                            <input
                                type="range"
                                min="8"
                                max="120"
                                value={parseInt(style?.fontSize?.toString() || "16")}
                                onChange={(e) => handleStyleChange("fontSize", `${e.target.value}px`)}
                                className="w-full accent-primary h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                            />
                        </div>

                    </div>
                </>
            )}
        </aside>
    );
}
