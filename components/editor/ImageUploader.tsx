"use client";

import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import { useCanvas } from "./CanvasContext";

export default function ImageUploader() {
    const { addElement } = useCanvas();

    const onDrop = useCallback((acceptedFiles: File[]) => {
        acceptedFiles.forEach((file) => {
            const reader = new FileReader();

            reader.onabort = () => console.log("file reading was aborted");
            reader.onerror = () => console.log("file reading has failed");
            reader.onload = () => {
                // Do whatever you want with the file contents
                const binaryStr = reader.result;
                if (typeof binaryStr === "string") {
                    addElement({
                        id: Math.random().toString(36).substr(2, 9),
                        type: "image",
                        x: 100, // default position
                        y: 100,
                        content: binaryStr,
                        width: 200, // default size
                        height: 200 * (1.5), // assume portrait aspect ratio initially or adjust based on image? 
                        // Ideally we'd load the image to get dimensions, but for now fixed
                    });
                }
            };
            reader.readAsDataURL(file);
        });
    }, [addElement]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] } });

    return (
        <div {...getRootProps()} className="w-full">
            <input {...getInputProps()} />
            <button className="flex flex-col items-center gap-1 p-2 rounded-lg transition-all group text-muted-foreground hover:text-foreground hover:bg-muted w-full">
                <div className="p-1">
                    <Upload size={24} />
                </div>
                <span className="text-[10px] font-medium">Upload</span>
            </button>
        </div>
    );
}
