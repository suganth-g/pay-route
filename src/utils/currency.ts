const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const inrCompactFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/**
 * Formats an integer paise amount into Indian Rupees (e.g., 125050 -> "₹1,250.50").
 */
export function formatInrFromPaise(paise: number, compact = false): string {
  const rupees = paise / 100
  return compact ? inrCompactFormatter.format(rupees) : inrFormatter.format(rupees)
}

/**
 * Formats large rupee amounts concisely for chart axes (e.g., ₹2.4L, ₹45K).
 */
export function formatInrAxisFromPaise(paise: number): string {
  const rupees = paise / 100
  if (rupees >= 10000000) {
    return `₹${(rupees / 10000000).toFixed(1)}Cr`
  }
  if (rupees >= 100000) {
    return `₹${(rupees / 100000).toFixed(1)}L`
  }
  if (rupees >= 1000) {
    return `₹${(rupees / 1000).toFixed(0)}K`
  }
  return `₹${rupees}`
}
