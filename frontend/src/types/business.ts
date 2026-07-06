export interface KpiCard {
  key: string
  title: string
  value: string
  trend: number
  trendLabel: string
  footnote: string
  tone: 'blue' | 'green' | 'amber' | 'red'
  reverseTrend?: boolean
}

export interface ProductItem {
  rank: number
  name: string
  category: string
  sales: number
  orders: number
  percentage: number
  cumulativePercentage: number
}

export interface MonthlyItem {
  month: string
  sales: number
  orders: number
  refundRate: number
  lastYearSales: number
}

export interface CategoryItem {
  category: string
  sales: number
  orders: number
  growth: number
  refundRate: number
}

export interface RegionItem {
  region: string
  sales: number
  orders: number
  growth: number
  stores: number
}

export interface KeywordBrowseItem {
  rank: number
  keyword: string
  views: number
  searches: number
  share: number
  growth: number
  category: string
}

export interface EhuntTrendPoint {
  period: string
  jade: number
  jadeite: number
  chalcedony: number
}

export interface EhuntGrowthItem {
  keyword: string
  heat: number
  previousHeat: number
  growth: number
  source: string
  collectedAt: string
}

export interface RecommendedKeyword {
  keyword: string
  score: number
  reason: string
  views: number
  ehuntGrowth: number
  scenario: string
}
