const bdt = new Intl.NumberFormat('en-BD', {
  style: 'currency',
  currency: 'BDT',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

export function formatBDT(amount: number) {
  return bdt.format(Math.round(amount))
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('en-BD', { maximumFractionDigits: 1 }).format(value)
}