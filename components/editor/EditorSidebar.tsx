"use client";

import React from "react";
import { Layout, Type, Image as ImageIcon, Settings, Square, Circle, Layers } from "lucide-react";
import ImageUploader from "./ImageUploader";
import { useCanvas } from "./CanvasContext";

interface EditorSidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export default function EditorSidebar({ activeTab, setActiveTab }: EditorSidebarProps) {
    const { addElement } = useCanvas();

    const handleAddShape = (shapeType: "rectangle" | "circle") => {
        addElement({
            id: Math.random().toString(36).substr(2, 9),
            type: "shape",
            x: 150,
            y: 150,
            content: "",
            width: 100,
            height: 100,
            style: {
                backgroundColor: "#cbd5e1",
                shapeType: shapeType,
                borderRadius: shapeType === "circle" ? "50%" : "0px",
                borderWidth: "0px"
            }
        });
    };

    const handleAddText = () => {
        addElement({
            id: Math.random().toString(36).substr(2, 9),
            type: "text",
            x: 50,
            y: 50,
            content: "Double click to edit",
            width: 200,
            height: 100,
            style: { fontSize: "16px", color: "#000000", fontFamily: "Inter, sans-serif" },
        });
    };

    const handleAddImage = () => {
        addElement({
            id: Math.random().toString(36).substr(2, 9),
            type: "image",
            x: 100,
            y: 100,
            content: "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=1000&q=80",
            width: 200,
            height: 300,
            style: {}
        });
    };

    return (
        <aside className="w-20 border-r border-border bg-card flex flex-col items-center py-6 gap-6 z-10">
            <ToolButton
                icon={<Layout size={24} />}
                label="Layout"
                active={activeTab === "layout"}
                onClick={() => setActiveTab("layout")}
            />
            <ToolButton
                icon={<Layers size={24} />}
                label="Layers"
                active={activeTab === "layers"}
                onClick={() => setActiveTab("layers")}
            />

            {/* Separator */}
            <div className="w-10 h-[1px] bg-border" />

            <div className="w-full px-2">
                <ImageUploader />
            </div>

            <ToolButton icon={<ImageIcon size={24} />} label="Stock" onClick={handleAddImage} />
            <ToolButton icon={<Type size={24} />} label="Text" onClick={handleAddText} />

            {/* Shapes Section */}
            <div className="flex flex-col gap-2 items-center w-full border-t border-border pt-4">
                <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-70">Shapes</span>
                <div className="flex flex-col gap-2">
                    <button onClick={() => handleAddShape("rectangle")} className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors group" title="Rectangle">
                        <Square size={20} className="group-hover:scale-110 transition-transform" />
                    </button>
                    <button onClick={() => handleAddShape("circle")} className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors group" title="Circle">
                        <Circle size={20} className="group-hover:scale-110 transition-transform" />
                    </button>
                </div>
            </div>

            <div className="flex-1" />
            <ToolButton icon={<Settings size={24} />} label="Settings" />
        </aside>
    );
}

function ToolButton({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all group relative ${active ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
        >
            <div className="p-1">{icon}</div>
            <span className="text-[10px] font-medium">{label}</span>
            {active && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-l-full" />}
        </button>
    );
}
