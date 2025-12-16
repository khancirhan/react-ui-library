"use client";

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { twMerge } from "tailwind-merge";

interface CodeExampleProps {
    code: string;
    language?: string;
    className?: string;
}

export default function CodeExample({
    code,
    language = "tsx",
    className,
}: CodeExampleProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div
            className={twMerge(
                "relative rounded-lg border border-slate-800 bg-slate-950",
                className
            )}
        >
            {/* Copy button */}
            <button
                onClick={handleCopy}
                className="absolute right-3 top-3 rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-700 transition"
            >
                {copied ? "Copied!" : "Copy"}
            </button>

            {/* Code block */}
            <SyntaxHighlighter
                language={language}
                style={oneDark}
                customStyle={{
                    margin: 0,
                    padding: "1rem",
                    background: "transparent",
                    fontSize: "0.8rem",
                }}
                showLineNumbers={false}
            >
                {code.trim()}
            </SyntaxHighlighter>
        </div>
    );
}
