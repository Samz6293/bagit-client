import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const questions = [
    {
        question: "When do I pay?",
        answer: "After we’ve weighed your waste. You get a message with the final price, then you pay online.",
    },
    {
        question: "Can I cancel?",
        answer: "Yes, any time before we collect it. After that, the pickup can’t be cancelled.",
    },
    {
        question: "What if I don’t know the type?",
        answer: "Pick the closest one and add a note or a photo. We check it before we say yes.",
    },
    {
        question: "Do you come to my area?",
        answer: "You’ll see the areas we cover when you ask for a pickup. If yours isn’t there, we don’t come to you yet.",
    },
];

export default function GoodQuestions() {
    return (
        <section className="section-y-lg">
            <div className="content-box flex flex-col gap-8
                md:gap-10 xl:flex-row xl:justify-between">
                <h2 className="heading-section
                    xl:w-90">
                    Good questions
                </h2>

                {/* defaultValue: the question that is open when the page loads */}
                <Accordion className="xl:w-180" defaultValue={[questions[0].question]}>
                    {questions.map((item) =>
                        <AccordionItem key={item.question} value={item.question}>
                            <AccordionTrigger>{item.question}</AccordionTrigger>
                            <AccordionContent>{item.answer}</AccordionContent>
                        </AccordionItem>
                    )}
                </Accordion>
            </div>
        </section>
    )
}
