// the only place the currency is written: 4.8 → "$4.80"
export function formatPrice(amount: number) {
    return `$${amount.toFixed(2)}`;
}
