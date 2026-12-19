// a message about the whole form: red for a problem, green when it worked
// role makes screen readers read it out as soon as it appears
export default function Notice({ isProblem = false, children }: { isProblem?: boolean, children: React.ReactNode }) {
    return (
        <p role={isProblem ? "alert" : "status"} className={`py-4 px-5 rounded-xl text-lg leading-6.75 font-semibold
            ${isProblem ? "bg-destructive-soft text-destructive" : "bg-success text-success-foreground"}`}>
            {children}
        </p>
    )
}
