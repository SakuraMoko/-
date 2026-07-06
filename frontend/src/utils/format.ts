export function formatMoney(value: number) {
  if (value >= 10_000) return `¥${(value / 10_000).toFixed(0)}万`
  return `¥${value.toLocaleString('zh-CN')}`
}

export function formatNumber(value: number) {
  return value.toLocaleString('zh-CN')
}
