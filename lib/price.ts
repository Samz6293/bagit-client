// the smallest final price: Stripe can't take less than $0.50
// the server's models/request.js has the same number and raises finalFee to it on confirm; change both together
export const minimumFee = 0.5;

// weighed kg × price per kg added up, as the server works out finalFee: to the cent, and never under minimumFee
export function toFinalPrice(sum: number) {
    return Math.max(Math.round(sum * 100) / 100, minimumFee);
}

// the only place the currency is written: 4.8 → "$4.80"
export function formatPrice(amount: number) {
    return `$${amount.toFixed(2)}`;
}
