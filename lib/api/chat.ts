import { ChatAnswer, ChatMessage } from "@/types/chat";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// the server's controllers/ai.js has the same numbers; change both together
export const maxMessages = 20;          // only the newest 20 go to the server
export const maxQuestionLength = 500;   // the message box stops at 500 characters

// the design's words for any problem the server can't explain itself (it is down, or the connection dropped)
const couldNotAnswer = "I couldn’t answer that. Your question is still here, so you can try again.";

// asks Gemini through our server; the API key never leaves the server
// no toast: the chat shows the problem as Bagit's own message, with Try again
export async function askBagit(messages: ChatMessage[]): Promise<ChatAnswer> {
    try {
        const res = await fetch(`${baseurl}/ai/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: messages.slice(-maxMessages) }),
        });
        const data = await res.json();

        if (!res.ok) return { message: data.message || couldNotAnswer };
        return { reply: data.reply };
    }
    catch {
        return { message: couldNotAnswer };
    }
}
