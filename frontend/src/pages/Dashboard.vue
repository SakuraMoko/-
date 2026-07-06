<template>
  <div class="page dashboard-page">
    <section class="page-hero dashboard-hero">
      <div class="hero-copy">
        <span class="eyebrow">数据统计管理系统 · 关键词洞察</span>
        <h1>经营数据总览</h1>
        <p>
          基于已有业务数据、关键词浏览统计和 eHunt 外部趋势，统一展示销售表现、用户搜索兴趣、
          高增长关键词与运营推荐词，辅助经营分析和选词决策。
        </p>
        <div class="hero-actions">
          <a-button type="primary" @click="goKeywords">
            <template #icon>
              <TagsOutlined />
            </template>
            查看关键词洞察
          </a-button>
          <a-button @click="goAnalysis">
            <template #icon>
              <LineChartOutlined />
            </template>
            多维经营分析
          </a-button>
        </div>
      </div>
      <div class="hero-metrics">
        <div>
          <span>关键词浏览</span>
          <strong>{{ formatNumber(totalKeywordViews) }}</strong>
        </div>
        <div>
          <span>当前产品高增长词</span>
          <strong>{{ selectedProductGrowthKeywords.length }}</strong>
        </div>
        <div>
          <span>API P95</span>
          <strong>432ms</strong>
        </div>
      </div>
    </section>

    <section class="insight-strip">
      <div class="insight-icon">
        <RobotOutlined />
      </div>
      <div>
        <span>智能经营摘要</span>
        <p>{{ aiSummary }}</p>
      </div>
    </section>

    <section class="kpi-grid">
      <article v-for="item in kpiCards" 
      :key="item.key" 
      class="kpi-card" 
      :class="`tone-${item.tone}`">
        <div class="kpi-card__top">
          <span>{{ item.title }}</span>
          <component :is="kpiIcons[item.key]" />
        </div>
        <strong>{{ item.value }}</strong>
        <div class="kpi-card__meta">
          <span class="trend" :class="trendClass(item)">
            <ArrowUpOutlined v-if="item.trend > 0" />
            <ArrowDownOutlined v-else-if="item.trend < 0" />
            {{ Math.abs(item.trend) }}%
          </span>
          <span>{{ item.trendLabel }} · {{ item.footnote }}</span>
        </div>
      </article>
    </section>

    <section class="dashboard-grid">
      <a-card class="panel-card top-products-panel" :bordered="false">
        <template #title>Top10 爆品贡献度</template>
 
        <div class="split-panel">
          <VChart class="chart chart-md" :option="topProductPieOption" autoresize @click="handleProductChartClick" />
          <div class="ranking-list">
            <div
              v-for="product in top10Products"
              :key="product.rank"
              class="ranking-row is-clickable"
              :class="{ active: product.name === selectedProductName }"
              role="button"
              tabindex="0"
              @click="selectProduct(product.name)"
              @keydown.enter="selectProduct(product.name)"
              @keydown.space.prevent="selectProduct(product.name)"
            >
              <span class="rank" :class="{ hot: product.rank <= 3 }">{{ product.rank }}</span>
              <div class="ranking-main">
                <strong>{{ product.name }}</strong>
                <span>{{ product.category }} · {{ formatNumber(product.orders) }} 单</span>
                <div class="bar-track">
                  <i :style="{ width: `${product.percentage * 3.2}%` }" />
                </div>
              </div>
              <div class="ranking-value">
                <strong>{{ formatMoney(product.sales) }}</strong>
                <span>{{ product.cumulativePercentage }}%</span>
              </div>
            </div>
          </div>
        </div>
      </a-card>

      <a-card class="panel-card keyword-panel" :bordered="false">
        <template #title>产品关键词搜索浏览洞察</template>
        <template #extra>
          <a-tag color="green">Excel 产品关键词</a-tag>
        </template>

        <div class="keyword-toolbar">
          <a-select
            v-model:value="selectedKeyword"
            class="keyword-select"
            show-search
            :options="keywordOptions"
          />
          <a-tag color="blue">当前产品：{{ selectedProductName }}</a-tag>
        </div>

        <div class="keyword-feature">
          <span>搜索后浏览次数</span>
          <strong>{{ formatNumber(activeKeyword.views) }}</strong>
          <p>
            在 {{ selectedProductName }} 下，搜索 {{ activeKeyword.keyword }} 后产生 {{ formatNumber(activeKeyword.searches) }} 次搜索，
            浏览占比 {{ activeKeyword.share }}%，环比增长 {{ activeKeyword.growth }}%。
          </p>
        </div>

        <div class="keyword-ranking">
          <div v-for="item in selectedProductKeywords" :key="item.keyword" class="keyword-row">
            <div>
              <strong>{{ item.keyword }}</strong>
              <span>{{ item.category }} · {{ formatNumber(item.searches) }} 次搜索</span>
            </div>
            <div class="keyword-row__metric">
              <strong>{{ formatNumber(item.views) }}</strong>
              <em>+{{ item.growth }}%</em>
            </div>
          </div>
        </div>
      </a-card>
    </section>

    <section class="keyword-intelligence-grid">
      <a-card class="panel-card ehunt-trend-panel" :bordered="false">
        <template #title>eHunt 关键词趋势</template>
        <template #extra>
          <a-tag color="processing">近 6 周</a-tag>
        </template>
        <VChart class="chart chart-md" :option="ehuntTrendOption" autoresize />
      </a-card>

      <a-card class="panel-card growth-panel" :bordered="false">
        <template #title>产品高增长关键词</template>
        <template #extra>
          <a-tag color="orange">跟随当前产品</a-tag>
        </template>
        <div class="growth-list">
          <div v-for="item in selectedProductGrowthKeywords" :key="item.keyword" class="growth-row">
            <div>
              <strong>{{ item.keyword }}</strong>
              <span>{{ selectedProductName }} · {{ formatNumber(item.searches) }} 次搜索</span>
            </div>
            <em>+{{ item.growth }}%</em>
          </div>
        </div>
      </a-card>
    </section>

    <a-card class="panel-card recommendation-panel" :bordered="false">
      <template #title>产品推荐关键词</template>
      <template #extra>
        <a-tag color="purple">跟随当前产品</a-tag>
      </template>
      <div class="recommendation-list">
        <article v-for="item in selectedProductRecommendations" :key="item.keyword" class="recommendation-item">
          <div class="recommendation-score">{{ item.score }}</div>
          <div>
            <strong>{{ item.keyword }}</strong>
            <p>{{ item.reason }}</p>
            <div>
              <a-tag>{{ item.scenario }}</a-tag>
              <span>{{ formatNumber(item.views) }} 次浏览</span>
              <span>eHunt +{{ item.ehuntGrowth }}%</span>
            </div>
          </div>
        </article>
      </div>
    </a-card>

    <a-card class="panel-card trend-panel" :bordered="false">
      <template #title>月度销售额 vs 退款率</template>
      <template #extra>
        <a-segmented v-model:value="trendMode" :options="['销售额', '订单量']" />
      </template>
      <VChart class="chart chart-lg" :option="trendOption" autoresize />
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { BarChart, LineChart, PieChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import * as echarts from 'echarts/core'
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  DollarOutlined,
  FileSearchOutlined,
  LineChartOutlined,
  RobotOutlined,
  ShoppingCartOutlined,
  TagsOutlined,
  TransactionOutlined,
} from '@ant-design/icons-vue'
import {
  aiSummary,
  kpiCards,
  monthlyData,
  productKeywordStats,
  productRecommendedKeywords,
  top10Products,
} from '@/data/mockData'
import type { KeywordBrowseItem, KpiCard } from '@/types/business'
import { formatMoney, formatNumber } from '@/utils/format'

use([BarChart, LineChart, PieChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer])

const router = useRouter()
const trendMode = ref('销售额')
const selectedProductName = ref(top10Products[0].name)
const selectedKeyword = ref(productKeywordStats[top10Products[0].name]?.[0]?.keyword ?? '')
const emptyKeyword: KeywordBrowseItem = {
  rank: 0,
  keyword: '暂无关键词',
  views: 0,
  searches: 0,
  share: 0,
  growth: 0,
  category: '未分类',
}

const kpiIcons: Record<string, unknown> = {
  sales: DollarOutlined,
  orders: ShoppingCartOutlined,
  avg: TransactionOutlined,
  refund: FileSearchOutlined,
}

const allProductKeywords = computed(() => Object.values(productKeywordStats).flat())

const totalKeywordViews = computed(() =>
  allProductKeywords.value.reduce((sum, item) => sum + item.views, 0),
)

const selectedProductKeywords = computed(() =>
  productKeywordStats[selectedProductName.value] ?? [],
)

const selectedProductGrowthKeywords = computed(() =>
  [...selectedProductKeywords.value]
    .sort((left, right) => right.growth - left.growth)
    .slice(0, 4),
)

const selectedProductRecommendations = computed(() =>
  productRecommendedKeywords[selectedProductName.value] ?? [],
)

const trendPeriods = ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周']

function buildKeywordTrend(item: KeywordBrowseItem, index: number) {
  const endValue = Math.max(24, Math.round(item.views / 180))
  const startValue = Math.max(12, Math.round(endValue / (1 + item.growth / 100)))

  return trendPeriods.map((_, periodIndex) => {
    const progress = periodIndex / (trendPeriods.length - 1)
    const wave = Math.sin((periodIndex + index) * 0.9) * 2
    return Math.max(1, Math.round(startValue + (endValue - startValue) * progress + wave))
  })
}

const keywordOptions = computed(() =>
  selectedProductKeywords.value.map((item) => ({
    value: item.keyword,
    label: item.keyword,
  })),
)

const activeKeyword = computed(() =>
  selectedProductKeywords.value.find((item) => item.keyword === selectedKeyword.value) ??
  selectedProductKeywords.value[0] ??
  allProductKeywords.value[0] ??
  emptyKeyword,
)

function goKeywords() {
  router.push('/keywords')
}

function goAnalysis() {
  router.push('/analysis')
}

function selectProduct(productName: string) {
  selectedProductName.value = productName
  selectedKeyword.value = productKeywordStats[productName]?.[0]?.keyword ?? ''
}

function handleProductChartClick(params: { name?: string }) {
  if (params.name) {
    selectProduct(params.name)
  }
}

function trendClass(item: KpiCard) {
  if (item.trend === 0) return 'neutral'
  const isPositive = item.reverseTrend ? item.trend < 0 : item.trend > 0
  return isPositive ? 'up' : 'down'
}

const topProductPieOption = computed(() => ({
  color: ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#7c3aed', '#0891b2', '#f59e0b', '#64748b', '#0f766e', '#be123c'],
  tooltip: {
    trigger: 'item',
    formatter: (params: { name: string; value: number; percent: number }) =>
      `${params.name}<br/>销售额：${formatMoney(params.value)}<br/>占比：${params.percent}%`,
  },
  legend: { show: false },
  series: [
    {
      name: '爆品贡献',
      type: 'pie',
      radius: ['48%', '72%'],
      center: ['50%', '52%'],
      itemStyle: {
        borderColor: '#fff',
        borderWidth: 3,
        borderRadius: 6,
      },
      label: {
        formatter: '{b}\n{d}%',
        color: '#475569',
        fontSize: 11,
      },
      data: top10Products.map((item) => ({
        name: item.name,
        value: item.sales,
        selected: item.name === selectedProductName.value,
      })),
      selectedMode: 'single',
      selectedOffset: 8,
    },
  ],
}))

const ehuntTrendOption = computed(() => {
  const keywords = selectedProductGrowthKeywords.value

  return {
    color: ['#2563eb', '#16a34a', '#d97706', '#7c3aed'],
    tooltip: {
      trigger: 'axis',
      formatter: (params: Array<{ marker: string; seriesName: string; value: number }>) => {
        const lines = params.map((item) => `${item.marker}${item.seriesName}：${item.value}`)
        return [`${selectedProductName.value}<br/>产品高增长词趋势`, ...lines].join('<br/>')
      },
    },
    legend: {
      bottom: 0,
      data: keywords.map((item) => item.keyword),
    },
    grid: { left: 44, right: 26, top: 34, bottom: 64 },
    xAxis: {
      type: 'category',
      data: trendPeriods,
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      name: '热度',
      splitLine: { lineStyle: { color: '#eef2f7' } },
    },
    series: keywords.map((item, index) => ({
      name: item.keyword,
      type: 'line',
      smooth: true,
      symbolSize: 7,
      lineStyle: { width: index === 0 ? 3 : 2 },
      areaStyle: index === 0
        ? {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(37, 99, 235, 0.18)' },
              { offset: 1, color: 'rgba(37, 99, 235, 0)' },
            ]),
          }
        : undefined,
      data: buildKeywordTrend(item, index),
    })),
  }
})

const trendOption = computed(() => {
  const mainSeries =
    trendMode.value === '销售额'
      ? monthlyData.map((item) => item.sales)
      : monthlyData.map((item) => item.orders)
  const lastYearSeries =
    trendMode.value === '销售额'
      ? monthlyData.map((item) => item.lastYearSales)
      : monthlyData.map((item) => Math.round(item.orders * 0.88))

  return {
    color: ['#2563eb', '#94a3b8', '#dc2626'],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
    },
    legend: {
      bottom: 0,
      data: [`今年${trendMode.value}`, `去年${trendMode.value}`, '退款率'],
    },
    grid: {
      left: 48,
      right: 48,
      top: 36,
      bottom: 56,
    },
    xAxis: {
      type: 'category',
      data: monthlyData.map((item) => item.month),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisTick: { show: false },
    },
    yAxis: [
      {
        type: 'value',
        name: trendMode.value,
        axisLabel: {
          formatter: (value: number) => (trendMode.value === '销售额' ? `${value / 10_000}万` : `${value}`),
        },
        splitLine: { lineStyle: { color: '#eef2f7' } },
      },
      {
        type: 'value',
        name: '退款率',
        min: 0,
        max: 5,
        axisLabel: { formatter: '{value}%' },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: `今年${trendMode.value}`,
        type: 'bar',
        barWidth: 22,
        itemStyle: {
          borderRadius: [6, 6, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2563eb' },
            { offset: 1, color: '#93c5fd' },
          ]),
        },
        data: mainSeries,
      },
      {
        name: `去年${trendMode.value}`,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { type: 'dashed', width: 2 },
        data: lastYearSeries,
      },
      {
        name: '退款率',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbol: 'circle',
        symbolSize: 7,
        lineStyle: { width: 3 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(220, 38, 38, 0.18)' },
            { offset: 1, color: 'rgba(220, 38, 38, 0)' },
          ]),
        },
        data: monthlyData.map((item) => item.refundRate),
      },
    ],
  }
})
</script>
