// one message in Ask Bagit: what the person typed, or Bagit's answer
export interface ChatMessage {
    role: "user" | "bagit"
    text: string
}

// what askBagit() gives back: Bagit's answer, or a message saying what went wrong
export type ChatAnswer = { reply: string } | { message: string }
