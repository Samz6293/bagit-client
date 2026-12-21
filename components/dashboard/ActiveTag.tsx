// the Active or Inactive tag in the Admin lists (areas, categories, operators, centers)
export default function ActiveTag({ isActive }: { isActive: boolean }) {
    return (
        <span className={`inline-flex items-center h-8.25 px-3.5 rounded-full text-base font-bold
            ${isActive ? "bg-success text-success-foreground" : "bg-secondary text-secondary-foreground"}`}>
            {isActive ? "Active" : "Inactive"}
        </span>
    )
}
