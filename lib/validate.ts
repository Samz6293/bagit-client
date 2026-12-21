// checks for the Login, Register, Profile and Request Pickup forms; the server repeats them
// each one returns the message to show, or "" when the value is fine

export const minPasswordLength = 8;
const minPhoneDigits = 7;

export function nameError(name: string) {
    return name.trim() ? "" : "Enter your full name.";
}

// something, an @, something, a dot, something: "sara@example.com"
export function emailError(email: string) {
    if (!email.trim()) return "Enter your email.";
    return /^\S+@\S+\.\S+$/.test(email.trim()) ? "" : "This email looks incomplete.";
}

export function phoneError(phone: string) {
    if (!phone.trim()) return "Enter your phone number.";
    // [^...] is any character not in this list: digits, spaces and + ( ) . -
    if (/[^\d\s+().-]/.test(phone)) return "This isn’t a phone number.";
    // \D is anything that isn't a digit, so "+880 1712-345678" counts as 13
    return phone.replace(/\D/g, "").length < minPhoneDigits ? "This phone number is too short." : "";
}

// Profile: empty is fine for a customer or the Admin, but a number they do write still has to look right
export function optionalPhoneError(phone: string) {
    return phone.trim() ? phoneError(phone) : "";
}

// profile photo: "JPG or PNG, up to 2 MB"
const maxPhotoSize = 2 * 1024 * 1024;

export function photoError(photo: File) {
    if (photo.type !== "image/jpeg" && photo.type !== "image/png") return "Choose a JPG or PNG photo.";
    return photo.size > maxPhotoSize ? "This photo is bigger than 2 MB." : "";
}

export function passwordError(password: string) {
    return password.length < minPasswordLength ? `Use at least ${minPasswordLength} characters.` : "";
}

export function loginPasswordError(password: string) {
    return password ? "" : "Enter your password.";
}

// Request Pickup: the guessed weight of one kind, as typed ("4", "2.5"); the server allows up to 500 kg
const maxWeight = 500;

export function weightError(weight: string) {
    if (!weight.trim()) return "Guess the weight in kg.";
    // Number("") is 0 and Number("4 kg") is NaN, so both fail here
    const kg = Number(weight);
    if (!(kg > 0)) return "Write it as a number, like 4 or 2.5.";
    return kg > maxWeight ? `For more than ${maxWeight} kg, please call us.` : "";
}
