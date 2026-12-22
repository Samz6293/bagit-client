import { XIcon } from "lucide-react";

// the panel's top: bag, "Ask Bagit", the warning line, close
export default function ChatHeader({ onClose }: { onClose: () => void }) {
    return (
        <div className="flex items-center gap-3.5 shrink-0 bg-hero py-4.5 px-5.5">
            {/* the same bag as the logo */}
            <svg viewBox="0 0 34 41" className="shrink-0 w-8.5 h-10.25 fill-primary" aria-hidden="true">
                <path d="M15.054 10.503C10.188 11.866 3.182 16.537 0.651 25.879C-1.489 34.248 1.819 39.697 8.047 40.476C13.886 41.157 20.114 41.157 25.953 40.476C32.181 39.697 35.489 34.248 33.349 25.879C30.818 16.537 23.812 11.866 18.946 10.503C23.033 9.141 27.704 5.638 26.731 1.94C25.758 -1.563 20.309 -0.201 17.779 5.054C17.26 6.092 16.74 6.092 16.221 5.054C13.691 -0.201 8.242 -1.563 7.269 1.94C6.296 5.638 10.967 9.141 15.054 10.503Z" />
            </svg>

            <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                <h2 id="chat-title" className="chat-title">Ask Bagit</h2>
                <p className="chat-note font-medium">AI helper. It can get things wrong.</p>
            </div>

            <button type="button" onClick={onClose} className="shrink-0 cursor-pointer
                hover:opacity-70">
                {/* lucide draws the cross across half its box, so 32 gives the design's 16 cross */}
                <XIcon className="size-8" strokeWidth={3} absoluteStrokeWidth />
                <span className="sr-only">Close the chat</span>
            </button>
        </div>
    )
}
