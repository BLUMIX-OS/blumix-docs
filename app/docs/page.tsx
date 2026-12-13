"use client";

import { useDocs } from "@/components/docs-context";
import { MarkdownDocument } from "@/components/markdown-document";
import { readFile } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function Main() {
    const { selectedFile } = useDocs();
    const [text, setText] = useState("");

    useEffect(() => {
        if (!selectedFile) {
            setText("");
            return;
        }

        setText(readFile(selectedFile) ?? "");
    }, [selectedFile]);

    if (!selectedFile) {
        return (
            <p className="py-8 text-sm text-muted-foreground">
                Select a document from the sidebar.
            </p>
        );
    }

    return (
        <MarkdownDocument
            markdown={text}
            editUrl={`https://github.com/BLUMIX-OS/blumix-docs/edit/main/${encodeURI(selectedFile.path)}`}
        />
    );
}