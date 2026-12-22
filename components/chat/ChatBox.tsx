"use client";
import { ArrowUpIcon } from "lucide-react";
import { useState } from "react";
import { maxQuestionLength } from "@/lib/api/chat";

// the message box at the bottom: type, then Enter or the arrow sends it
// a plain input, not shadcn's Input: that one is the 60-high form field, this is the design's 50-high round one
// thinking: Bagit is still answering, so the arrow waits; typing the next question is still fine
export default function ChatBox({ thinking, onSend, inputRef }: { thinking: boolean, onSend: (question: string) => void, inputRef: React.RefObject<HTMLInputElement | null> }) {
    const [question, setQuestion] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (thinking || !question.trim()) return;
        onSend(question.trim());
        setQuestion("");
    }

    return (
        <form onSubmit={handleSubmit} className="flex items-center gap-2.5 pt-3 px-4 pb-4">
            <label htmlFor="chat-question" className="sr-only">Your question</label>
            {/* min-w-0 lets the field get narrower than its default width on a 280 screen */}
            <input ref={inputRef} id="chat-question" value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={maxQuestionLength}
                placeholder="Type your question" autoComplete="off"
                className="flex-1 min-w-0 h-12.5 bg-background border-2 border-input px-4.5 rounded-full chat-text font-medium outline-none
                    placeholder:text-muted-foreground focus:border-ring" />
            <button type="submit" disabled={thinking} aria-label="Send" className="flex items-center justify-center shrink-0 size-12 bg-primary text-primary-foreground rounded-full cursor-pointer
                hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-default">
                {/* lucide draws the arrow across about 60% of its box, so 28 gives the design's 16 by 19 arrow */}
                <ArrowUpIcon className="size-7" strokeWidth={3} absoluteStrokeWidth />
            </button>
        </form>
    )
}
