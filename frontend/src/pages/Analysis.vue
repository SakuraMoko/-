<template>
  <div class="page analysis-page">
    <section class="page-heading">
      <div>
        <span class="eyebrow">Analysis Workspace</span>
        <h1>多维经营分析</h1>
        <p>围绕品类、区域、时间维度进行下钻筛选，面向管理层快速回答“哪里增长、哪里异常、下一步看什么”。</p>
      </div>
      <a-button type="primary" @click="handleExport">
        <template #icon>
          <DownloadOutlined />
        </template>
        导出 PNG
      </a-button>
    </section>

    <section class="filter-surface">
      <div class="filter-title">
        <FilterOutlined />
        <span>分析条件</span>
      </div>
      <a-segmented
        v-model:value="chartType"
        :options="[
          { label: '品类', value: 'category' },
          { label: '区域', value: 'region' },
          { label: '时间', value: 'trend' },
        ]"
      />
      <a-select
        v-model:value="selectedCategory"
        class="filter-control"
        :options="categoryOptions"
      />
      <a-select
        v-model:value="selectedRegion"
        class="filter-control"
        :options="regionOptions"
      />
      <a-range-picker v-model:value="dateRange" class="date-control" />
      <a-button @click="resetFilters">
        <template #icon>
          <ReloadOutlined />
        </template>
        重置
      </a-button>
    </section>

    <section class="analysis-grid">
      <a-card class="panel-card analysis-chart-card" :bordered="false">
        <template #title>{{ chartTitle }}</template>
        <template #extra>
          <a-tag color="blue">{{ activeFilterText }}</a-tag>
        </template>
        <VChart ref="chartRef" class="chart chart-xl" :option="currentOption" autoresize />
      </a-card>

      <aside class="analysis-side">
        <article class="decision-card">
          <span>核心判断</span>
          <strong>{{ primaryInsight.title }}</strong>
          <p>{{ primaryInsight.description }}</p>
        </article>
        <article v-for="item in sideMetrics" :key="item.label" class="mini-metric">
          <span>{{ item.label }}</span>
          <strong>{{ item.value }}</strong>
          <em :class="item.trend > 0 ? 'up' : 'down'">
            <ArrowUpOutlined v-if="item.trend > 0" />
            <ArrowDownOutlined v-else />
            {{ Math.abs(item.trend) }}%
          </em>
        </article>
      </aside>
    </section>

    <a-card class="panel-card" :bordered="false">
      <template #title>下钻明细</template>
      <div class="detail-table">
        <div class="detail-row detail-head">
          <span>维度</span>
          <span>销售额</span>
          <span>订单量</span>
          <span>增长率</span>
          <span>补充指标</span>
        </div>
        <div v-for="row in detailRows" :key="row.name" class="detail-row">
          <strong>{{ row.name }}</strong>
          <span>{{ formatMoney(row.sales) }}</span>
          <span>{{ formatNumber(row.orders) }}</span>
          <span :class="row.growth >= 0 ? 'positive-text' : 'negative-text'">
            {{ row.growth >= 0 ? '+' : '' }}{{ row.growth }}%
          </span>
          <span>{{ row.extra }}</span>
        </div>
      </div>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import dayjs, { type Dayjs } from 'dayjs'
import { message } from 'ant-design-vue'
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
  DownloadOutlined,
  FilterOutlined,
  ReloadOutlined,
} from '@ant-design/icons-vue'
import {
  categoryData,
  monthlyData,
  regionData,
} from '@/data/mockData'
import { formatMoney, formatNumber } from '@/utils/format'

use([BarChart, LineChart, PieChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer])

type ChartType = 'category' | 'region' | 'trend'

const chartRef = ref<InstanceType<typeof VChart> | null>(null)
const chartType = ref<ChartType>('category')
const selectedCategory = ref('all')
const selectedRegion = ref('all')
const dateRange = ref<[Dayjs, Dayjs]>([dayjs('2026-01-01'), dayjs('2026-06-30')])

const categoryOptions = computed(() => [
  { value: 'all', label: '全部店铺' },
  ...categoryData.map((item) => ({ value: item.category, label: item.category })),
])

const regionOptions = computed(() => [
  { value: 'all', label: '全部商品' },
  ...regionData.map((item) => ({ value: item.region, label: item.region })),
])

const chartTitle = computed(() => {
  if (chartType.value === 'category') return '品类销售额与增长率'
  if (chartType.value === 'region') return '区域销售分布'
  return '月度销售额与订单量趋势'
})

const activeFilterText = computed(() => {
  const category = selectedCategory.value === 'all' ? '全部店铺' : selectedCategory.value
  const region = selectedRegion.value === 'all' ? '全部商品' : selectedRegion.value
  return `${category} · ${region}`
})

const categoryOption = computed(() => ({
  color: ['#2563eb', '#0891b2', '#d97706'],
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: { bottom: 0, data: ['销售额', '同比增长率', '退款率'] },
  grid: { left: 56, right: 52, top: 36, bottom: 58 },
  xAxis: {
    type: 'category',
    data: categoryData.map((item) => item.category),
    axisTick: { show: false },
  },
  yAxis: [
    {
      type: 'value',
      name: '销售额',
      axisLabel: { formatter: (value: number) => `${value / 1_000_000}百万` },
      splitLine: { lineStyle: { color: '#eef2f7' } },
    },
    {
      type: 'value',
      name: '百分比',
      axisLabel: { formatter: '{value}%' },
      splitLine: { show: false },
    },
  ],
  series: [
    {
      name: '销售额',
      type: 'bar',
      barWidth: 30,
      itemStyle: {
        borderRadius: [6, 6, 0, 0],
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#2563eb' },
          { offset: 1, color: '#bfdbfe' },
        ]),
      },
      data: categoryData.map((item) => item.sales),
    },
    {
      name: '同比增长率',
      type: 'line',
      yAxisIndex: 1,
      smooth: true,
      symbolSize: 7,
      data: categoryData.map((item) => item.growth),
    },
    {
      name: '退款率',
      type: 'line',
      yAxisIndex: 1,
      smooth: true,
      symbolSize: 7,
      data: categoryData.map((item) => item.refundRate),
    },
  ],
}))

const regionOption = computed(() => ({
  color: ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#7c3aed'],
  tooltip: {
    trigger: 'item',
    formatter: (params: { name: string; value: number; percent: number }) =>
      `${params.name}<br/>销售额：${formatMoney(params.value)}<br/>占比：${params.percent}%`,
  },
  legend: { bottom: 0 },
  series: [
    {
      name: '区域销售分布',
      type: 'pie',
      radius: ['42%', '72%'],
      center: ['50%', '46%'],
      label: { formatter: '{b}\n{d}%' },
      itemStyle: {
        borderRadius: 6,
        borderColor: '#fff',
        borderWidth: 3,
      },
      data: regionData.map((item) => ({ name: item.region, value: item.sales })),
    },
  ],
}))

const trendOption = computed(() => ({
  color: ['#2563eb', '#16a34a'],
  tooltip: { trigger: 'axis' },
  legend: { bottom: 0, data: ['销售额', '订单量'] },
  grid: { left: 56, right: 52, top: 36, bottom: 58 },
  xAxis: {
    type: 'category',
    data: monthlyData.map((item) => item.month),
    axisTick: { show: false },
  },
  yAxis: [
    {
      type: 'value',
      name: '销售额',
      axisLabel: { formatter: (value: number) => `${value / 10_000}万` },
      splitLine: { lineStyle: { color: '#eef2f7' } },
    },
    {
      type: 'value',
      name: '订单量',
      splitLine: { show: false },
    },
  ],
  series: [
    {
      name: '销售额',
      type: 'bar',
      barWidth: 24,
      itemStyle: {
        borderRadius: [6, 6, 0, 0],
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#2563eb' },
          { offset: 1, color: '#93c5fd' },
        ]),
      },
      data: monthlyData.map((item) => item.sales),
    },
    {
      name: '订单量',
      type: 'line',
      yAxisIndex: 1,
      smooth: true,
      symbolSize: 7,
      lineStyle: { width: 3 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(22, 163, 74, 0.16)' },
          { offset: 1, color: 'rgba(22, 163, 74, 0)' },
        ]),
      },
      data: monthlyData.map((item) => item.orders),
    },
  ],
}))

const currentOption = computed(() => {
  if (chartType.value === 'category') return categoryOption.value
  if (chartType.value === 'region') return regionOption.value
  return trendOption.value
})

const primaryInsight = computed(() => {
  if (chartType.value === 'category') {
    return {
      title: '手机数码仍是主增长引擎',
      description: '销售额 850 万，增长率 18.2%，建议在库存和投放预算上继续倾斜。',
    }
  }
  if (chartType.value === 'region') {
    return {
      title: '华东地区贡献最高',
      description: '华东销售额占比领先，但西南增长率达到 14.1%，可作为下一轮渠道扩张重点。',
    }
  }
  return {
    title: '6 月后进入上行周期',
    description: '销售额与订单量在下半年明显抬升，需要关注 11-12 月活动峰值下的服务承压。',
  }
})

const sideMetrics = computed(() => [
  { label: '销售额', value: '¥2,150万', trend: 12.5 },
  { label: '订单量', value: '57,760', trend: 8.3 },
  { label: '退款率', value: '1.8%', trend: -0.5 },
])

const detailRows = computed(() => {
  if (chartType.value === 'region') {
    return regionData.map((item) => ({
      name: item.region,
      sales: item.sales,
      orders: item.orders,
      growth: item.growth,
      extra: `${item.stores} 家门店`,
    }))
  }

  if (chartType.value === 'trend') {
    return monthlyData.slice(0, 6).map((item) => ({
      name: item.month,
      sales: item.sales,
      orders: item.orders,
      growth: Number((((item.sales - item.lastYearSales) / item.lastYearSales) * 100).toFixed(1)),
      extra: `退款率 ${item.refundRate}%`,
    }))
  }

  return categoryData.map((item) => ({
    name: item.category,
    sales: item.sales,
    orders: item.orders,
    growth: item.growth,
    extra: `退款率 ${item.refundRate}%`,
  }))
})

function resetFilters() {
  chartType.value = 'category'
  selectedCategory.value = 'all'
  selectedRegion.value = 'all'
  dateRange.value = [dayjs('2026-01-01'), dayjs('2026-06-30')]
}

function handleExport() {
  const chart = chartRef.value
  const url = chart?.getDataURL?.({
    type: 'png',
    pixelRatio: 2,
    backgroundColor: '#ffffff',
  })

  if (!url) {
    message.warning('图表暂未渲染完成，请稍后再试')
    return
  }

  const link = document.createElement('a')
  link.href = url
  link.download = `经营分析_${chartType.value}_${dayjs().format('YYYYMMDD_HHmmss')}.png`
  link.click()
  message.success('图表已导出为 PNG')
}
</script>
