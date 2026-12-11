// Utility functions for formatting financial data

export const formatCurrency = (amount: number, currency = "CHF"): string => {
  return new Intl.NumberFormat("de-CH", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export const formatPercent = (value: number, decimals = 2): string => {
  return new Intl.NumberFormat("de-CH", {
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100)
}

export const formatNumber = (value: number, decimals = 0): string => {
  return new Intl.NumberFormat("de-CH", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export const formatCompactNumber = (value: number): string => {
  return new Intl.NumberFormat("de-CH", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)
}

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date)
}

export const formatDateTime = (date: Date): string => {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}

export const getPerformanceColor = (value: number): string => {
  if (value > 0) return "text-green-600"
  if (value < 0) return "text-red-600"
  return "text-muted-foreground"
}

export const getPerformanceIcon = (value: number): string => {
  if (value > 0) return "↗"
  if (value < 0) return "↘"
  return "→"
}
