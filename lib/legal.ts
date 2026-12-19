import { LegalBlock } from "@/types/legal";

// wording of the legal pages; id is the part after # in the "On this page" links
export const privacyBlocks: LegalBlock[] = [
    {
        id: "what-we-keep",
        title: "What we keep",
        text: "Your name, email address, phone number and, if you add one, your photo. For each pickup we also keep the address, the date, what you gave us, its weight and any photos.",
    },
    {
        id: "why-we-need-it",
        title: "Why we need it",
        text: "To come to the right door, work out the right price and show you what happened to your waste. We don’t sell your details.",
    },
    {
        id: "who-sees-it",
        title: "Who sees it",
        text: "Our office sees every pickup. An operator only sees the pickups given to them.",
    },
    {
        id: "other-companies",
        title: "Other companies we use",
        text: "A payment company handles your payment, so we never see your card number. An image company stores the photos. If you log in with Google, they give us your name and email address.",
    },
    {
        id: "chat-helper",
        title: "The chat helper",
        text: "What you type in the chat goes to an AI service so it can answer you. Please don’t type passwords or card numbers there.",
    },
    {
        id: "your-password",
        title: "Your password",
        text: "We store it scrambled, so nobody at Bagit can read it.",
    },
    {
        id: "changing-or-deleting",
        title: "Changing or deleting",
        text: "You can change your details on your Profile page. To have your account deleted, email hello@bagit.example.",
    },
];

export const termsBlocks: LegalBlock[] = [
    {
        id: "your-account",
        title: "Your account",
        text: "You need an account to ask for a pickup. Keep your password to yourself, and give us a phone number that works.",
    },
    {
        id: "asking-for-a-pickup",
        title: "Asking for a pickup",
        text: "We check every request before we say yes. If we have to say no, we’ll tell you why.",
    },
    {
        id: "what-it-costs",
        title: "What it costs",
        text: "You pay for the real weight, at the price per kg shown when you made the request. The total you see before we weigh it is only an estimate.",
    },
    {
        id: "paying",
        title: "Paying",
        text: "You pay online after we’ve collected and weighed your waste. If a payment fails, you can try again.",
    },
    {
        id: "cancelling",
        title: "Cancelling",
        text: "You can cancel any time before we collect your waste. After that, you can’t cancel it yourself.",
    },
    {
        id: "what-you-can-give-us",
        title: "What you can give us",
        text: "Only the types on our Categories page. Please wrap broken glass, and never add anything that could burn, leak or explode.",
    },
    {
        id: "what-we-do-with-it",
        title: "What we do with it",
        text: "We sort it and recycle what we can. Your request shows how much was recycled and how much wasn’t.",
    },
];
