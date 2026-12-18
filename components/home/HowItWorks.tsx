import StepBag from "@/components/home/StepBag";

// icon, iconPosition and iconLine come from docs/svg/step-*.svg
const steps = [
    {
        title: "1. You ask",
        text: "Pick the waste, the place and a day.",
        icon: "M17 0L17 34M0 17L34 17",
        iconPosition: "translate(42.5 76.8)",
        iconLine: 7,
    },
    {
        title: "2. We say yes",
        text: "We check it and choose who’s coming.",
        icon: "M0 15L12.9 27.9L36.7 0",
        iconPosition: "translate(41.8 80.2)",
        iconLine: 7,
    },
    {
        title: "3. We take it",
        text: "We come to your door and weigh it.",
        icon: "M0 15.6L42.2 15.6M26.5 0L42.2 15.6L26.5 31.3",
        iconPosition: "translate(38.4 78.2)",
        iconLine: 7,
    },
    {
        title: "4. You pay",
        text: "See the final price and pay online.",
        icon: "M0 10.2L42.2 10.2M0 0L42.2 0L42.2 28.5L0 28.5L0 0Z",
        iconPosition: "translate(38.4 79.6)",
        iconLine: 6,
    },
    {
        title: "5. We sort it",
        text: "You see what was recycled.",
        icon: "M37.4 13C34.045 6.163 27.266 1.665 19.663 1.23C12.06 0.795 4.813 4.491 0.7 10.9M0.7 0L0.7 11.6L12.3 11.6M0 27.9C3.339 34.785 10.144 39.323 17.783 39.759C25.423 40.195 32.7 36.461 36.8 30M36.8 40.8L36.8 29.3L25.2 29.3",
        iconPosition: "translate(41.1 73.4)",
        iconLine: 6,
    },
];

export default function HowItWorks() {
    return (
        <section className="section-y bg-card">
            <div className="content-box">
                <h2 className="heading-section">How it works</h2>

                {/* steps: rows below xl, 5 columns on xl */}
                <ol className="grid grid-cols-1 gap-9 mt-8
                    md:mt-14 xl:grid-cols-5 xl:gap-7">
                    {steps.map((step) =>
                        <li key={step.title} className="flex items-center gap-5
                            xl:flex-col xl:items-start xl:gap-6">
                            <StepBag icon={step.icon} iconPosition={step.iconPosition} iconLine={step.iconLine} className="shrink-0 w-30 h-36.5" />

                            {/* title + text */}
                            <div className="flex flex-col gap-2">
                                <h3 className="text-3xl leading-6.5">{step.title}</h3>
                                <p className="text-lg leading-6.75 text-muted-foreground">{step.text}</p>
                            </div>
                        </li>
                    )}
                </ol>
            </div>
        </section>
    )
}
