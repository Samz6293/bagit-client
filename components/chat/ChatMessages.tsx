"use client";
import { useEffect, useRef } from "react";
import ChatText from "@/components/chat/ChatText";
import { ChatMessage } from "@/types/chat";

// the conversation: your messages on the right, Bagit's on the left, newest at the bottom
// thinking: three dots while Bagit answers; problem: the error message with Try again
export default function ChatMessages({ messages, thinking, problem, onTryAgain, onLinkClick }: { messages: ChatMessage[], thinking: boolean, problem: string, onTryAgain: () => void, onLinkClick: () => void }) {
    const listRef = useRef<HTMLDivElement>(null);

    // keep the newest message in view: scroll to the bottom whenever something is added
    useEffect(() => {
        if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
    }, [messages.length, thinking, problem]);

    return (
        // aria-live: a screen reader reads each new answer out without the person moving to it
        <div ref={listRef} aria-live="polite" className="flex flex-col flex-1 overflow-y-auto">
            {/* mt-auto pushes a short conversation to the bottom, like the design, and still scrolls a long one */}
            <div className="flex flex-col gap-3.5 mt-auto pt-5 px-4.5 pb-2.5">
                {messages.map((message, index) =>
                    message.role === "user" ?
                        <p key={index} className="self-end max-w-74 bg-primary text-primary-foreground px-4 py-3 rounded-bubble rounded-br-tail chat-text font-medium whitespace-pre-wrap wrap-break-word">
                            {message.text}
                        </p>
                        :
                        <div key={index} className="self-start max-w-74 bg-card px-4 py-3 rounded-bubble rounded-bl-tail chat-text font-medium wrap-break-word">
                            <ChatText text={message.text} onLinkClick={onLinkClick} />
                        </div>
                )}

                {/* thinking: the dots at 100%, 60% and 30%, gently pulsing */}
                {thinking &&
                    <div role="status" aria-label="Bagit is thinking" className="self-start flex gap-1.75 bg-card p-5 rounded-bubble rounded-bl-tail animate-pulse">
                        <span className="size-2.5 bg-foreground rounded-full" />
                        <span className="size-2.5 bg-foreground/60 rounded-full" />
                        <span className="size-2.5 bg-foreground/30 rounded-full" />
                    </div>
                }

                {problem &&
                    <div className="self-start flex flex-col gap-3 max-w-74 bg-destructive-soft text-destructive px-4 py-3.5 rounded-bubble rounded-bl-tail chat-text font-medium">
                        <p>{problem}</p>
                        <button type="button" onClick={onTryAgain} className="self-start font-bold underline cursor-pointer
                            hover:opacity-70">
                            Try again
                        </button>
                    </div>
                }
            </div>
        </div>
    )
}
