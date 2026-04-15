"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, SlidersHorizontal, Star, LayoutTemplate } from "lucide-react";

// Mock Data for Templates
const CATEGORIES = ["All", "Minimal", "Creative", "Professional", "Dark", "Typography"];

const TEMPLATES = [
    {
        id: "1",
        title: "Clean Minimalist",
        category: "Minimal",
        image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800",
        description: "A clean, whitespace-heavy design perfectly suited for photographers and architects."
    },
    {
        id: "2",
        title: "Dark Portfolio",
        category: "Dark",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
        description: "Elegant dark theme that makes your vibrant work pop. Ideal for UI/UX designers."
    },
    {
        id: "3",
        title: "Swiss Type",
        category: "Typography",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
        description: "Bold typography and grid systems inspired by Swiss design principles."
    },
    {
        id: "4",
        title: "Creative Splash",
        category: "Creative",
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800",
        description: "Dynamic layouts with overlapping elements for a modern, artistic feel."
    },
    {
        id: "5",
        title: "Corporate Pro",
        category: "Professional",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
        description: "Standard, reliable, and professional. Perfect for resumes and CVs."
    },
    {
        id: "6",
        title: "Studio Grid",
        category: "Minimal",
        image: "https://images.unsplash.com/photo-1481487484168-9b930d5b7d9f?auto=format&fit=crop&q=80&w=800",
        description: "A structured grid layout focusing on showcasing a large volume of work."
    }
];

export default function TemplatesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredTemplates = TEMPLATES.filter(template => {
        const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            {/* Header */}
            <header className="h-20 border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50 flex items-center justify-between px-8">
                <div className="flex items-center gap-6">
                    <Link href="/" className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tight">Template Gallery</h1>
                </div>
                <Link href="/editor" className="px-6 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                    Skip & Start Blank
                </Link>
            </header>

            <main className="flex-1 p-8 md:p-12 max-w-7xl mx-auto w-full space-y-12">

                {/* Search & Filter Section */}
                <div className="flex flex-col gap-8 items-center max-w-3xl mx-auto w-full">
                    <div className="text-center space-y-2">
                        <h2 className="text-4xl font-extrabold tracking-tight">Choose your starting point</h2>
                        <p className="text-muted-foreground text-lg">Professionally crafted templates to kickstart your portfolio.</p>
                    </div>

                    <div className="w-full relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="text-muted-foreground" size={20} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search templates (e.g., 'Minimal', 'Dark')..."
                            className="w-full bg-muted/40 border border-border rounded-full py-4 pl-12 pr-6 text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm group-hover:bg-muted/60"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Categories */}
                    <div className="flex flex-wrap gap-2 justify-center">
                        {CATEGORIES.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${selectedCategory === category
                                        ? "bg-primary text-primary-foreground border-primary shadow-md transform scale-105"
                                        : "bg-card text-muted-foreground border-border hover:border-foreground/20 hover:text-foreground"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTemplates.map(template => (
                        <div key={template.id} className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
                            {/* Image Aspect Ratio Container (A4ish) */}
                            <div className="aspect-[1/1.414] relative overflow-hidden bg-muted">
                                <img
                                    src={template.image}
                                    alt={template.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <Link
                                        href="/editor"
                                        className="w-full py-3 bg-white text-black rounded-lg font-bold text-center hover:bg-zinc-100 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-xl"
                                    >
                                        Use This Template
                                    </Link>
                                </div>
                            </div>

                            <div className="p-5 space-y-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-lg">{template.title}</h3>
                                        <span className="text-xs font-mono text-muted-foreground px-2 py-0.5 rounded-full bg-muted border border-border/50 uppercase tracking-wider">{template.category}</span>
                                    </div>
                                    <div className="p-2 text-muted-foreground hover:text-yellow-500 transition-colors cursor-pointer" title="Add to Favorites">
                                        <Star size={18} />
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                                    {template.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredTemplates.length === 0 && (
                    <div className="text-center py-20 opacity-50">
                        <LayoutTemplate size={48} className="mx-auto mb-4" />
                        <h3 className="text-xl font-bold">No templates found</h3>
                        <p>Try adjusting your search or filters.</p>
                    </div>
                )}

            </main>
        </div>
    );
}
