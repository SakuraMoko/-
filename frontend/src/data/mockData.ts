// Mock data for the first Vue version.
// Replace these structures with API responses after the backend services are ready.

import type {
  CategoryItem,
  EhuntGrowthItem,
  EhuntTrendPoint,
  KeywordBrowseItem,
  KpiCard,
  MonthlyItem,
  ProductItem,
  RecommendedKeyword,
  RegionItem,
} from '@/types/business'

export const kpiCards: KpiCard[] = [
  {
    key: 'sales',
    title: '总销售额',
    value: '¥2,150万',
    trend: 12.5,
    trendLabel: '同比',
    footnote: '目标完成率 86.4%',
    tone: 'blue',
  },
  {
    key: 'orders',
    title: '总订单量',
    value: '57,760',
    trend: 8.3,
    trendLabel: '环比',
    footnote: '本月新增 6,950 单',
    tone: 'green',
  },
  {
    key: 'avg',
    title: '客单价',
    value: '¥372',
    trend: -2.1,
    trendLabel: '环比',
    footnote: '高价值客户占比 31%',
    tone: 'amber',
  },
  {
    key: 'refund',
    title: '退款率',
    value: '1.8%',
    trend: -0.5,
    trendLabel: '环比',
    footnote: '低于预警线 3.0%',
    tone: 'red',
    reverseTrend: true,
  },
]

export const top10Products: ProductItem[] = [
  { rank: 1, name: 'iPhone 15 Pro Max 256GB', category: '手机数码', sales: 4_580_000, orders: 520, percentage: 21.3, cumulativePercentage: 21.3 },
  { rank: 2, name: 'MacBook Air M3 15 英寸', category: '电脑办公', sales: 3_920_000, orders: 380, percentage: 18.2, cumulativePercentage: 39.5 },
  { rank: 3, name: 'AirPods Pro 第二代', category: '影音娱乐', sales: 2_840_000, orders: 1420, percentage: 13.2, cumulativePercentage: 52.7 },
  { rank: 4, name: 'iPad Air 11 英寸 M2', category: '电脑办公', sales: 2_560_000, orders: 640, percentage: 11.9, cumulativePercentage: 64.6 },
  { rank: 5, name: 'Apple Watch Ultra 2', category: '智能穿戴', sales: 1_980_000, orders: 330, percentage: 9.2, cumulativePercentage: 73.8 },
  { rank: 6, name: 'iMac 24 英寸 M3', category: '电脑办公', sales: 1_750_000, orders: 140, percentage: 8.1, cumulativePercentage: 81.9 },
  { rank: 7, name: 'Magic Keyboard', category: '配件周边', sales: 1_420_000, orders: 890, percentage: 6.6, cumulativePercentage: 88.5 },
  { rank: 8, name: 'HomePod Mini', category: '智能家居', sales: 980_000, orders: 650, percentage: 4.6, cumulativePercentage: 93.1 },
  { rank: 9, name: 'AirTag 4 件装', category: '配件周边', sales: 820_000, orders: 410, percentage: 3.8, cumulativePercentage: 96.9 },
  { rank: 10, name: 'USB-C 充电器 35W', category: '配件周边', sales: 650_000, orders: 720, percentage: 3.0, cumulativePercentage: 99.9 },
]

export const monthlyData: MonthlyItem[] = [
  { month: '1月', sales: 1_280_000, orders: 3420, refundRate: 2.3, lastYearSales: 1_150_000 },
  { month: '2月', sales: 960_000, orders: 2890, refundRate: 2.8, lastYearSales: 880_000 },
  { month: '3月', sales: 1_560_000, orders: 4100, refundRate: 2.1, lastYearSales: 1_380_000 },
  { month: '4月', sales: 1_420_000, orders: 3850, refundRate: 2.5, lastYearSales: 1_280_000 },
  { month: '5月', sales: 1_680_000, orders: 4500, refundRate: 1.9, lastYearSales: 1_500_000 },
  { month: '6月', sales: 1_850_000, orders: 4920, refundRate: 1.7, lastYearSales: 1_620_000 },
  { month: '7月', sales: 1_720_000, orders: 4680, refundRate: 2.0, lastYearSales: 1_550_000 },
  { month: '8月', sales: 1_600_000, orders: 4350, refundRate: 2.2, lastYearSales: 1_480_000 },
  { month: '9月', sales: 1_950_000, orders: 5180, refundRate: 1.8, lastYearSales: 1_700_000 },
  { month: '10月', sales: 2_100_000, orders: 5600, refundRate: 1.6, lastYearSales: 1_850_000 },
  { month: '11月', sales: 2_380_000, orders: 6320, refundRate: 1.5, lastYearSales: 2_050_000 },
  { month: '12月', sales: 2_600_000, orders: 6950, refundRate: 1.4, lastYearSales: 2_250_000 },
]

export const categoryData: CategoryItem[] = [
  { category: '手机数码', sales: 8_500_000, orders: 12_800, growth: 18.2, refundRate: 1.4 },
  { category: '电脑办公', sales: 6_200_000, orders: 8_500, growth: 10.5, refundRate: 1.9 },
  { category: '影音娱乐', sales: 3_800_000, orders: 15_600, growth: 8.8, refundRate: 2.1 },
  { category: '智能家居', sales: 2_100_000, orders: 9_200, growth: 12.3, refundRate: 1.6 },
  { category: '配件周边', sales: 900_000, orders: 11_660, growth: 5.6, refundRate: 2.7 },
]

export const regionData: RegionItem[] = [
  { region: '华东地区', sales: 8_200_000, orders: 21_800, growth: 15.2, stores: 24 },
  { region: '华南地区', sales: 5_600_000, orders: 15_200, growth: 11.8, stores: 19 },
  { region: '华北地区', sales: 4_100_000, orders: 11_200, growth: 9.5, stores: 13 },
  { region: '西南地区', sales: 2_300_000, orders: 6_200, growth: 14.1, stores: 9 },
  { region: '西北地区', sales: 1_300_000, orders: 3_360, growth: 7.8, stores: 5 },
]

export const aiSummary =
  '本月销售额同比增长 12.5%，退款率下降 0.5 个百分点。关键词“玉”带来 31,820 次浏览，eHunt 外部热度近 4 周持续上升，建议优先围绕玉髓、和田玉、玉石吊坠扩展标题词和投放词。'

export const keywordBrowseStats: KeywordBrowseItem[] = [
  { rank: 1, keyword: '玉', views: 31_820, searches: 9_420, share: 18.6, growth: 26.4, category: '珠宝玉石' },
  { rank: 2, keyword: '和田玉', views: 24_560, searches: 7_180, share: 14.3, growth: 18.9, category: '珠宝玉石' },
  { rank: 3, keyword: '翡翠', views: 21_930, searches: 6_840, share: 12.8, growth: 12.7, category: '珠宝玉石' },
  { rank: 4, keyword: '玉髓', views: 18_260, searches: 5_120, share: 10.7, growth: 42.1, category: '珠宝玉石' },
  { rank: 5, keyword: '玉石吊坠', views: 14_880, searches: 4_660, share: 8.7, growth: 31.6, category: '饰品配件' },
  { rank: 6, keyword: '平安扣', views: 12_410, searches: 3_920, share: 7.2, growth: 22.8, category: '饰品配件' },
]

export const productKeywordStats: Record<string, KeywordBrowseItem[]> = {
  'iPhone 15 Pro Max 256GB': [
    { rank: 1, keyword: 'iPhone 15 Pro Max', views: 38_620, searches: 11_240, share: 22.4, growth: 24.6, category: '手机数码' },
    { rank: 2, keyword: '苹果手机', views: 31_460, searches: 9_380, share: 18.2, growth: 18.7, category: '手机数码' },
    { rank: 3, keyword: 'iPhone 256G', views: 21_880, searches: 6_120, share: 12.7, growth: 15.3, category: '手机数码' },
    { rank: 4, keyword: '苹果旗舰手机', views: 16_940, searches: 4_860, share: 9.8, growth: 12.4, category: '手机数码' },
  ],
  'MacBook Air M3 15 英寸': [
    { rank: 1, keyword: 'MacBook Air M3', views: 29_780, searches: 8_640, share: 20.5, growth: 21.8, category: '电脑办公' },
    { rank: 2, keyword: '苹果笔记本', views: 24_120, searches: 7_260, share: 16.6, growth: 17.2, category: '电脑办公' },
    { rank: 3, keyword: '轻薄办公电脑', views: 17_680, searches: 5_420, share: 12.1, growth: 23.5, category: '电脑办公' },
    { rank: 4, keyword: '15 英寸笔记本', views: 13_540, searches: 3_960, share: 9.3, growth: 14.6, category: '电脑办公' },
  ],
  'AirPods Pro 第二代': [
    { rank: 1, keyword: 'AirPods Pro', views: 27_620, searches: 9_140, share: 19.8, growth: 16.3, category: '影音娱乐' },
    { rank: 2, keyword: '降噪耳机', views: 22_380, searches: 7_850, share: 16.0, growth: 28.4, category: '影音娱乐' },
    { rank: 3, keyword: '苹果耳机', views: 19_760, searches: 6_620, share: 14.1, growth: 13.8, category: '影音娱乐' },
    { rank: 4, keyword: '无线蓝牙耳机', views: 15_920, searches: 5_430, share: 11.4, growth: 19.6, category: '影音娱乐' },
  ],
  'iPad Air 11 英寸 M2': [
    { rank: 1, keyword: 'iPad Air M2', views: 25_460, searches: 7_640, share: 18.7, growth: 20.4, category: '电脑办公' },
    { rank: 2, keyword: '苹果平板', views: 20_840, searches: 6_210, share: 15.3, growth: 13.9, category: '电脑办公' },
    { rank: 3, keyword: '学习平板', views: 16_780, searches: 5_580, share: 12.3, growth: 24.1, category: '电脑办公' },
    { rank: 4, keyword: '11 英寸平板', views: 12_960, searches: 3_880, share: 9.5, growth: 10.8, category: '电脑办公' },
  ],
  'Apple Watch Ultra 2': [
    { rank: 1, keyword: 'Apple Watch Ultra', views: 18_640, searches: 5_260, share: 17.2, growth: 19.7, category: '智能穿戴' },
    { rank: 2, keyword: '苹果手表', views: 16_280, searches: 4_910, share: 15.0, growth: 12.6, category: '智能穿戴' },
    { rank: 3, keyword: '运动智能手表', views: 13_540, searches: 4_380, share: 12.5, growth: 26.9, category: '智能穿戴' },
    { rank: 4, keyword: '户外手表', views: 10_720, searches: 3_160, share: 9.9, growth: 18.4, category: '智能穿戴' },
  ],
  'iMac 24 英寸 M3': [
    { rank: 1, keyword: 'iMac M3', views: 15_860, searches: 4_260, share: 16.4, growth: 13.6, category: '电脑办公' },
    { rank: 2, keyword: '一体机电脑', views: 13_940, searches: 3_920, share: 14.4, growth: 18.9, category: '电脑办公' },
    { rank: 3, keyword: '苹果台式机', views: 11_620, searches: 3_240, share: 12.0, growth: 10.4, category: '电脑办公' },
    { rank: 4, keyword: '设计办公电脑', views: 9_880, searches: 2_780, share: 10.2, growth: 21.5, category: '电脑办公' },
  ],
  'Magic Keyboard': [
    { rank: 1, keyword: '妙控键盘', views: 12_480, searches: 3_620, share: 15.8, growth: 11.4, category: '配件周边' },
    { rank: 2, keyword: 'iPad 键盘', views: 10_960, searches: 3_210, share: 13.9, growth: 18.2, category: '配件周边' },
    { rank: 3, keyword: '苹果键盘', views: 9_740, searches: 2_860, share: 12.3, growth: 9.8, category: '配件周边' },
    { rank: 4, keyword: '蓝牙键盘', views: 8_420, searches: 2_420, share: 10.7, growth: 14.6, category: '配件周边' },
  ],
  'HomePod Mini': [
    { rank: 1, keyword: 'HomePod Mini', views: 10_840, searches: 3_020, share: 16.1, growth: 15.2, category: '智能家居' },
    { rank: 2, keyword: '智能音箱', views: 9_620, searches: 2_740, share: 14.3, growth: 20.7, category: '智能家居' },
    { rank: 3, keyword: '苹果音箱', views: 8_180, searches: 2_360, share: 12.2, growth: 11.9, category: '智能家居' },
    { rank: 4, keyword: '桌面音箱', views: 6_940, searches: 1_980, share: 10.3, growth: 9.6, category: '智能家居' },
  ],
  'AirTag 4 件装': [
    { rank: 1, keyword: 'AirTag', views: 9_820, searches: 2_940, share: 16.8, growth: 17.4, category: '配件周边' },
    { rank: 2, keyword: '防丢器', views: 8_760, searches: 2_680, share: 15.0, growth: 22.1, category: '配件周边' },
    { rank: 3, keyword: '苹果定位器', views: 7_940, searches: 2_210, share: 13.6, growth: 12.7, category: '配件周边' },
    { rank: 4, keyword: '钥匙定位器', views: 6_480, searches: 1_860, share: 11.1, growth: 18.8, category: '配件周边' },
  ],
  'USB-C 充电器 35W': [
    { rank: 1, keyword: 'USB-C 充电器', views: 14_920, searches: 4_860, share: 21.6, growth: 31.8, category: '配件周边' },
    { rank: 2, keyword: '35W 快充头', views: 12_740, searches: 4_120, share: 18.4, growth: 42.5, category: '配件周边' },
    { rank: 3, keyword: '苹果充电器', views: 10_860, searches: 3_580, share: 15.7, growth: 20.6, category: '配件周边' },
    { rank: 4, keyword: '双口充电器', views: 8_940, searches: 2_960, share: 12.9, growth: 28.7, category: '配件周边' },
    { rank: 5, keyword: 'PD 快充', views: 7_620, searches: 2_410, share: 11.0, growth: 36.2, category: '配件周边' },
  ],
}

export const ehuntTrendData: EhuntTrendPoint[] = [
  { period: '第1周', jade: 68, jadeite: 61, chalcedony: 42 },
  { period: '第2周', jade: 72, jadeite: 64, chalcedony: 48 },
  { period: '第3周', jade: 79, jadeite: 66, chalcedony: 57 },
  { period: '第4周', jade: 86, jadeite: 71, chalcedony: 69 },
  { period: '第5周', jade: 94, jadeite: 74, chalcedony: 82 },
  { period: '第6周', jade: 101, jadeite: 78, chalcedony: 91 },
]

export const ehuntHighGrowthKeywords: EhuntGrowthItem[] = [
  { keyword: '玉髓手链', heat: 91, previousHeat: 52, growth: 75.0, source: 'eHunt', collectedAt: '2026-06-30' },
  { keyword: '玉石吊坠', heat: 88, previousHeat: 56, growth: 57.1, source: 'eHunt', collectedAt: '2026-06-30' },
  { keyword: '和田玉平安扣', heat: 82, previousHeat: 58, growth: 41.4, source: 'eHunt', collectedAt: '2026-06-30' },
  { keyword: '天然玉手镯', heat: 79, previousHeat: 59, growth: 33.9, source: 'eHunt', collectedAt: '2026-06-30' },
]

export const recommendedKeywords: RecommendedKeyword[] = [
  {
    keyword: '玉髓手链',
    score: 94,
    reason: 'eHunt 增长率最高，且与饰品配件品类强相关。',
    views: 18_260,
    ehuntGrowth: 75.0,
    scenario: '新品标题、投放词',
  },
  {
    keyword: '玉石吊坠',
    score: 91,
    reason: '内部浏览次数稳定上升，外部趋势同步增长。',
    views: 14_880,
    ehuntGrowth: 57.1,
    scenario: '详情页标签、搜索推荐',
  },
  {
    keyword: '和田玉平安扣',
    score: 88,
    reason: '用户搜索意图明确，适合组合长尾词承接转化。',
    views: 12_410,
    ehuntGrowth: 41.4,
    scenario: '长尾词投放',
  },
]

export const productRecommendedKeywords: Record<string, RecommendedKeyword[]> = {
  'iPhone 15 Pro Max 256GB': [
    { keyword: 'iPhone 15 Pro Max 256G', score: 96, reason: '型号和容量词匹配度高，用户搜索意图明确。', views: 38_620, ehuntGrowth: 24.6, scenario: '商品标题、搜索投放' },
    { keyword: '苹果旗舰手机', score: 89, reason: '适合承接高端机型用户，外部热度稳定增长。', views: 16_940, ehuntGrowth: 12.4, scenario: '详情页标签' },
    { keyword: 'iPhone 拍照手机', score: 84, reason: '可补充场景词，提升内容页和推荐位覆盖。', views: 12_860, ehuntGrowth: 18.2, scenario: '内容推荐词' },
  ],
  'MacBook Air M3 15 英寸': [
    { keyword: 'MacBook Air M3', score: 95, reason: '核心型号词搜索量最高，适合作为主标题关键词。', views: 29_780, ehuntGrowth: 21.8, scenario: '商品标题' },
    { keyword: '轻薄办公电脑', score: 90, reason: '增长率高，能覆盖办公场景需求。', views: 17_680, ehuntGrowth: 23.5, scenario: '投放词、标签' },
    { keyword: '苹果笔记本电脑', score: 86, reason: '品牌词需求稳定，适合作为基础长尾词。', views: 24_120, ehuntGrowth: 17.2, scenario: '搜索推荐' },
  ],
  'AirPods Pro 第二代': [
    { keyword: '降噪耳机', score: 94, reason: '功能词增长明显，适合承接非品牌搜索流量。', views: 22_380, ehuntGrowth: 28.4, scenario: '投放词' },
    { keyword: 'AirPods Pro 二代', score: 91, reason: '型号词精准，转化意图更强。', views: 27_620, ehuntGrowth: 16.3, scenario: '商品标题' },
    { keyword: '无线蓝牙耳机', score: 85, reason: '泛需求词覆盖面广，可用于推荐位扩展。', views: 15_920, ehuntGrowth: 19.6, scenario: '搜索推荐' },
  ],
  'iPad Air 11 英寸 M2': [
    { keyword: 'iPad Air M2', score: 94, reason: '核心型号词浏览量最高，适合作为主推词。', views: 25_460, ehuntGrowth: 20.4, scenario: '商品标题' },
    { keyword: '学习平板', score: 90, reason: '场景词增长较高，适合教育场景内容承接。', views: 16_780, ehuntGrowth: 24.1, scenario: '内容标签' },
    { keyword: '苹果平板 11 英寸', score: 86, reason: '品牌和尺寸组合词更精准。', views: 14_320, ehuntGrowth: 15.8, scenario: '长尾词投放' },
  ],
  'Apple Watch Ultra 2': [
    { keyword: '运动智能手表', score: 92, reason: '场景词增长率最高，适合运动人群投放。', views: 13_540, ehuntGrowth: 26.9, scenario: '投放词' },
    { keyword: 'Apple Watch Ultra 2', score: 91, reason: '型号词精准，适合标题前置。', views: 18_640, ehuntGrowth: 19.7, scenario: '商品标题' },
    { keyword: '户外手表', score: 84, reason: '能覆盖户外运动需求，补充人群词。', views: 10_720, ehuntGrowth: 18.4, scenario: '推荐标签' },
  ],
  'iMac 24 英寸 M3': [
    { keyword: 'iMac M3', score: 92, reason: '型号词搜索明确，适合主标题和搜索推荐。', views: 15_860, ehuntGrowth: 13.6, scenario: '商品标题' },
    { keyword: '设计办公电脑', score: 89, reason: '增长率较高，适合设计办公场景承接。', views: 9_880, ehuntGrowth: 21.5, scenario: '场景标签' },
    { keyword: '一体机电脑', score: 86, reason: '泛品类词热度稳定，适合拓展搜索入口。', views: 13_940, ehuntGrowth: 18.9, scenario: '搜索投放' },
  ],
  'Magic Keyboard': [
    { keyword: 'iPad 键盘', score: 91, reason: '配套场景明确，用户购买意图较强。', views: 10_960, ehuntGrowth: 18.2, scenario: '搜索推荐' },
    { keyword: '妙控键盘', score: 89, reason: '官方名称词稳定，适合标题和标签。', views: 12_480, ehuntGrowth: 11.4, scenario: '商品标题' },
    { keyword: '蓝牙键盘', score: 83, reason: '泛需求词覆盖范围大，可用于引流。', views: 8_420, ehuntGrowth: 14.6, scenario: '投放词' },
  ],
  'HomePod Mini': [
    { keyword: '智能音箱', score: 90, reason: '品类词增长较高，适合承接非品牌流量。', views: 9_620, ehuntGrowth: 20.7, scenario: '搜索投放' },
    { keyword: 'HomePod Mini', score: 88, reason: '产品词精准，适合标题和详情页标签。', views: 10_840, ehuntGrowth: 15.2, scenario: '商品标题' },
    { keyword: '桌面音箱', score: 81, reason: '场景词可补充桌面办公使用需求。', views: 6_940, ehuntGrowth: 9.6, scenario: '内容推荐' },
  ],
  'AirTag 4 件装': [
    { keyword: '防丢器', score: 92, reason: '功能词增长最高，适合非品牌搜索流量。', views: 8_760, ehuntGrowth: 22.1, scenario: '投放词' },
    { keyword: 'AirTag 4 件装', score: 88, reason: '规格词精准，适合商品标题和套餐页。', views: 9_820, ehuntGrowth: 17.4, scenario: '商品标题' },
    { keyword: '钥匙定位器', score: 84, reason: '使用场景明确，适合详情页场景标签。', views: 6_480, ehuntGrowth: 18.8, scenario: '详情页标签' },
  ],
  'USB-C 充电器 35W': [
    { keyword: '35W 快充头', score: 95, reason: '增长率最高，且与当前商品功率规格强匹配。', views: 12_740, ehuntGrowth: 42.5, scenario: '商品标题、投放词' },
    { keyword: 'PD 快充', score: 91, reason: '外部增长明显，适合承接快充需求用户。', views: 7_620, ehuntGrowth: 36.2, scenario: '搜索推荐' },
    { keyword: 'USB-C 充电器', score: 90, reason: '内部浏览量最高，适合作为核心品类词。', views: 14_920, ehuntGrowth: 31.8, scenario: '标题词、标签' },
  ],
}
