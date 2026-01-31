// Utility function to format prices in Sri Lankan Rupees
export function formatLKR(amount: number): string {
  return `LKR ${amount.toLocaleString('en-LK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })}`;
}