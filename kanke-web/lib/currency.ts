export type Currency = "etb" | "usd"

export const EXCHANGE_RATE = 0.0084 // 1 ETB = ~$0.0084 USD (approximate)

export function convertBirrToUSD(birr: number): number {
  return birr * EXCHANGE_RATE
}

export function convertUSDToBirr(usd: number): number {
  return usd / EXCHANGE_RATE
}

export function formatPrice(amount: number, currency: Currency): string {
  if (currency === "etb") {
    return `ETB ${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
  } else {
    return `$${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
  }
}

export function formatDualPrice(birrAmount: number): string {
  const usdAmount = convertBirrToUSD(birrAmount)
  return `ETB ${(birrAmount / 1000000).toFixed(1)}M (~$${usdAmount.toLocaleString("en-US", { maximumFractionDigits: 0 })})`
}
