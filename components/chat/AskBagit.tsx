"use client";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import ChatBox from "@/components/chat/ChatBox";
import ChatHeader from "@/components/chat/ChatHeader";
import ChatMessages from "@/components/chat/ChatMessages";
import ChatStart from "@/components/chat/ChatStart";
import { askBagit } from "@/lib/api/chat";
import { ChatMessage } from "@/types/chat";

// sessionStorage keeps the chat while this tab is open, so moving between the public pages
// and the dashboard (two layouts, so two copies of this component) doesn't start it again
const savedKey = "ask-bagit";

function readSaved(): ChatMessage[] {
    // on the server there is no sessionStorage; the panel starts closed, so nothing shows the messages yet
    if (typeof window === "undefined") return [];
    try {
        return JSON.parse(sessionStorage.getItem(savedKey) ?? "[]");
    }
    catch {
        return [];
    }
}

// the round chat button and the panel it opens, on every public and dashboard page
export default function AskBagit() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>(readSaved);
    const [thinking, setThinking] = useState(false);
    const [problem, setProblem] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        sessionStorage.setItem(savedKey, JSON.stringify(messages));
    }, [messages]);

    // Escape closes the panel, like a popup
    useEffect(() => {
        if (!isOpen) return;
        const handleKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [isOpen]);

    function handleOpen() {
        setIsOpen(true);
        // from md, put the cursor in the message box; on phones that would open the keyboard over the suggestions
        if (window.matchMedia("(min-width: 48rem)").matches) setTimeout(() => inputRef.current?.focus());
    }

    // sends the conversation to the server and adds Bagit's answer, or shows the problem
    async function ask(conversation: ChatMessage[]) {
        setProblem("");
        setThinking(true);
        const answer = await askBagit(conversation);
        setThinking(false);

        if ("reply" in answer) setMessages([...conversation, { role: "bagit", text: answer.reply }]);
        else setProblem(answer.message);
    }

    function handleSend(question: string) {
        const conversation: ChatMessage[] = [...messages, { role: "user", text: question }];
        setMessages(conversation);
        ask(conversation);
    }

    return (
        <>
            {!isOpen &&
                <button type="button" onClick={handleOpen} aria-label="Ask Bagit" className="fixed bottom-5 right-5 z-40 flex items-center justify-center size-17 bg-primary text-primary-foreground ring-4 ring-background rounded-full cursor-pointer
                    md:bottom-8 md:right-8
                    hover:opacity-90 active:scale-95">
                    {/* speech bubble, from the FigCraft Chat/Button */}
                    <svg viewBox="0 0 32 31" className="w-8 h-7.75 fill-current" aria-hidden="true">
                        <path d="M6 0L26 0C29.314 0 32 2.686 32 6L32 18C32 21.314 29.314 24 26 24L15 24L7 31L7 24L6 24C2.686 24 0 21.314 0 18L0 6C0 2.686 2.686 0 6 0Z" />
                    </svg>
                </button>
            }

            {/* fills the screen on phones; from md a 400 x 640 panel, 32 from the right and bottom */}
            {isOpen &&
                // motion.section: eases in from 16px lower and a little faded
                <motion.section role="dialog" aria-labelledby="chat-title"
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: "easeOut" }}
                    className="fixed inset-0 z-50 flex flex-col bg-background overflow-hidden
                    md:inset-auto md:bottom-8 md:right-8 md:chat-panel md:border-2 md:rounded-card">
                    <ChatHeader onClose={() => setIsOpen(false)} />

                    {messages.length === 0 && !problem ?
                        <div className="flex-1 overflow-y-auto">
                            <ChatStart onPick={handleSend} />
                        </div>
                        :
                        <ChatMessages messages={messages} thinking={thinking} problem={problem} onTryAgain={() => ask(messages)} onLinkClick={() => setIsOpen(false)} />
                    }

                    <ChatBox thinking={thinking} onSend={handleSend} inputRef={inputRef} />
                </motion.section>
            }
        </>
    )
}
