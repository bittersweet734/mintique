const DAY_MS = 86_400_000;

export const money = new Intl.NumberFormat('en-PH', {
  style: 'currency', currency: 'PHP', maximumFractionDigits: 0,
}).format;

export function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function nextDay(value) {
  const date = new Date(`${value}T00:00:00`);
  date.setDate(date.getDate() + 1);
  return localDate(date);
}

export function nightsBetween(checkIn, checkOut) {
  return (Date.parse(checkOut) - Date.parse(checkIn)) / DAY_MS;
}

export function validateStay({ checkIn, checkOut }) {
  if (!checkIn || !checkOut) return 'Choose both check-in and check-out dates.';
  if (checkIn < localDate()) return 'Choose a check-in date from today onward.';
  if (!(nightsBetween(checkIn, checkOut) >= 1)) return 'Check-out must be after check-in.';
  return '';
}

export function updateStay(stay, key, value) {
  const next = { ...stay, [key]: value };
  if (key === 'checkIn' && value && next.checkOut <= value) {
    next.checkOut = nextDay(value);
  }
  return next;
}

export function initialStay() {
  const checkIn = localDate();
  return { checkIn, checkOut: nextDay(checkIn), adults: 2, children: 0 };
}
