// Accept plain decimals and correctly grouped US numbers. Leave typos visible.
export function validNumber(value: string) {
  const clean = value.trim();
  return clean === "" || (/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(clean)
    && Number(clean.replace(/,/g, "")) <= 1e12);
}

export function parseNumberInput(value: string) {
  return validNumber(value) ? Number(value.replace(/,/g, "").trim()) : NaN;
}

export function formatNumberInput(value: string) {
  return value.trim();
}

export function shiftMinutes(start: string, end: string) {
  const minutes = (time: string) => {
    const [h,m] = time.split(":").map(Number);
    return h * 60 + m;
  };
  return (minutes(end) - minutes(start) + 1440) % 1440;
}

export function formatNumber(value: number, fractionDigits = 2) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  });
}

export function formatWholeNumber(value: number) {
  return value.toLocaleString("en-US", {
    maximumFractionDigits: 0
  });
}

export function formatMoney(value: number) {
  return (value < 0 ? "−" : "") + "$" + formatNumber(Math.abs(value), 2);
}
