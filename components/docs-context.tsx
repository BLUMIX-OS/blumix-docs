"use client";

import { createContext, useContext, useState } from "react";
import type { FileList } from "@/lib/utils";

interface DocsContextType {
    selectedFile: FileList | null;
    setSelectedFile: (file: FileList) => void;
}

const DocsContext = createContext<DocsContextType | null>(null);

export function DocsProvider({ children }: { children: React.ReactNode }) {
    const [selectedFile, setSelectedFile] = useState<FileList | null>(null);

    return (
        <DocsContext.Provider value={{ selectedFile, setSelectedFile }}>
            {children}
        </DocsContext.Provider>
    );
}

export function useDocs() {
    const context = useContext(DocsContext);

    if (!context) {
        throw new Error("useDocs must be used within DocsProvider");
    }

    return context;
}