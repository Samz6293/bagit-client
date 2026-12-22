// the four questions on the start screen; a click sends one as if it was typed
const ideas = ["Where does a pizza box go?", "How is glass recycled?", "How do I ask for a pickup?", "How can I make less waste?"];

// before the first message: heading, one line, then the suggestions
export default function ChatStart({ onPick }: { onPick: (question: string) => void }) {
    return (
        <div className="flex flex-col gap-3 pt-6.5 px-5.5 pb-2.5">
            <h2 className="chat-heading">What are you throwing away?</h2>
            <p className="text-muted-foreground chat-text font-medium">Ask what goes where, how it’s recycled, or how a pickup works.</p>

            {/* suggestions */}
            <div className="flex flex-col gap-2.5 pt-3">
                {ideas.map((idea) =>
                    <button key={idea} type="button" onClick={() => onPick(idea)} className="min-h-12 bg-card px-4.5 py-3 rounded-idea chat-text font-semibold text-left cursor-pointer
                        hover:bg-secondary">
                        {idea}
                    </button>
                )}
            </div>
        </div>
    )
}
