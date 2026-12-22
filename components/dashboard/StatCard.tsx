// one number card on an overview: "Total customers", "248"
export default function StatCard({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex flex-col gap-2.5 bg-card pt-5.5 px-6 pb-5 rounded-card-sm">
            <p className="dashboard-label font-semibold text-muted-foreground">{label}</p>
            <p className="stat-number wrap-anywhere">{value}</p>
        </div>
    )
}
