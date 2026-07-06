<template>
  <div class="page keyword-page">
    <section class="page-heading">
      <div>
        <span class="eyebrow">Keyword Intelligence</span>
        <h1>关键词洞察</h1>
        <p>基于客户提供的关键词浏览统计和 eHunt 外部趋势，分析用户搜索兴趣、高增长词和推荐关键词。</p>
      </div>
      <a-button type="primary" @click="handleKeywordSearch">
        <template #icon>
          <SearchOutlined />
        </template>
        查询关键词
      </a-button>
    </section>

    <section class="filter-surface">
      <div class="filter-title">
        <FilterOutlined />
        <span>筛选条件</span>
      </div>
      <a-select
        v-model:value="selectedKeyword"
        class="filter-control keyword-filter"
        show-search
        :options="keywordOptions"
      />
      <a-select v-model:value="selectedCategory" class="filter-control" :options="categoryOptions" />
      <a-select v-model:value="selectedSource" class="filter-control" :options="sourceOptions" />
      <a-range-picker v-model:value="dateRange" class="date-control" />
      <a-button @click="resetFilters">
        <template #icon>
          <ReloadOutlined />
        </template>
        重置
      </a-button>
    </section>

    <section class="keyword-overview-grid">
      <article class="keyword-overview-card">
        <span>当前关键词</span>
        <strong>{{ activeKeyword.keyword }}</strong>
        <p>{{ activeKeyword.category }} · 来自关键词统计样例</p>
      </article>
      <article class="keyword-overview-card">
        <span>浏览次数</span>
        <strong>{{ formatNumber(activeKeyword.views) }}</strong>
        <p>用户搜索后产生的浏览行为</p>
      </article>
      <article class="keyword-overview-card">
        <span>搜索次数</span>
        <strong>{{ formatNumber(activeKeyword.searches) }}</strong>
        <p>用户主动输入并搜索次数</p>
      </article>
      <article class="keyword-overview-card">
        <span>环比增长</span>
        <strong class="positive-text">+{{ activeKeyword.growth }}%</strong>
        <p>浏览占比 {{ activeKeyword.share }}%</p>
      </article>
    </section>

    <section class="keyword-detail-grid">
      <a-card class="panel-card keyword-chart-card" :bordered="false">
        <template #title>eHunt 热度趋势</template>
        <template #extra>
          <a-tag color="processing">{{ activeKeyword.keyword }}</a-tag>
        </template>
        <VChart class="chart chart-xl" :option="trendOption" autoresize />
      </a-card>

      <aside class="keyword-side">
        <a-card class="panel-card" :bordered="false">
          <template #title>浏览次数排行</template>
          <div class="keyword-ranking">
            <div v-for="item in keywordBrowseStats" :key="item.keyword" class="keyword-row">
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

        <a-card class="panel-card" :bordered="false">
          <template #title>高增长词</template>
          <div class="growth-list compact">
            <div v-for="item in ehuntHighGrowthKeywords" :key="item.keyword" class="growth-row">
              <div>
                <strong>{{ item.keyword }}</strong>
                <span>热度 {{ item.previousHeat }} → {{ item.heat }}</span>
              </div>
              <em>+{{ item.growth }}%</em>
            </div>
          </div>
        </a-card>
      </aside>
    </section>

    <a-card class="panel-card recommendation-panel" :bordered="false">
      <template #title>推荐关键词</template>
      <template #extra>
        <a-tag color="green">可用于标题、标签、投放</a-tag>
      </template>
      <div class="recommendation-list">
        <article v-for="item in recommendedKeywords" :key="item.keyword" class="recommendation-item">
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
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import dayjs, { type Dayjs } from 'dayjs'
import { message } from 'ant-design-vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import * as echarts from 'echarts/core'
import {
  FilterOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons-vue'
import {
  ehuntHighGrowthKeywords,
  ehuntTrendData,
  keywordBrowseStats,
  recommendedKeywords,
} from '@/data/mockData'
import { formatNumber } from '@/utils/format'

use([LineChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer])

const selectedKeyword = ref('玉')
const selectedCategory = ref('all')
const selectedSource = ref('all')
const dateRange = ref<[Dayjs, Dayjs]>([dayjs('2026-06-01'), dayjs('2026-06-30')])

const keywordOptions = computed(() =>
  keywordBrowseStats.map((item) => ({
    value: item.keyword,
    label: item.keyword,
  })),
)

const categoryOptions = computed(() => [
  { value: 'all', label: '全部品类' },
  ...Array.from(new Set(keywordBrowseStats.map((item) => item.category))).map((category) => ({
    value: category,
    label: category,
  })),
])

const sourceOptions = [
  { value: 'all', label: '全部来源' },
  { value: 'internal', label: '内部搜索数据' },
  { value: 'ehunt', label: 'eHunt 数据' },
]

const activeKeyword = computed(() =>
  keywordBrowseStats.find((item) => item.keyword === selectedKeyword.value) ?? keywordBrowseStats[0],
)

const trendOption = computed(() => ({
  color: ['#2563eb', '#16a34a', '#d97706'],
  tooltip: { trigger: 'axis' },
  legend: { bottom: 0, data: ['玉', '翡翠', '玉髓'] },
  grid: { left: 48, right: 34, top: 36, bottom: 58 },
  xAxis: {
    type: 'category',
    data: ehuntTrendData.map((item) => item.period),
    axisTick: { show: false },
  },
  yAxis: {
    type: 'value',
    name: '热度',
    splitLine: { lineStyle: { color: '#eef2f7' } },
  },
  series: [
    {
      name: '玉',
      type: 'line',
      smooth: true,
      symbolSize: 8,
      lineStyle: { width: 3 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(37, 99, 235, 0.18)' },
          { offset: 1, color: 'rgba(37, 99, 235, 0)' },
        ]),
      },
      data: ehuntTrendData.map((item) => item.jade),
    },
    {
      name: '翡翠',
      type: 'line',
      smooth: true,
      symbolSize: 8,
      data: ehuntTrendData.map((item) => item.jadeite),
    },
    {
      name: '玉髓',
      type: 'line',
      smooth: true,
      symbolSize: 8,
      data: ehuntTrendData.map((item) => item.chalcedony),
    },
  ],
}))

function resetFilters() {
  selectedKeyword.value = '玉'
  selectedCategory.value = 'all'
  selectedSource.value = 'all'
  dateRange.value = [dayjs('2026-06-01'), dayjs('2026-06-30')]
}

function handleKeywordSearch() {
  message.success(`已查询关键词：${selectedKeyword.value}`)
}
</script>
