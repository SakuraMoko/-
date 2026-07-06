<template>
  <a-layout class="app-shell">
    <a-layout-sider
      v-model:collapsed="collapsed"
      :trigger="null"
      collapsible
      :width="236"
      :collapsed-width="72"
      class="app-sider"
      :class="{ 'is-collapsed': collapsed }"
    >
      <div class="brand">
        <div class="brand-mark">
          <BarChartOutlined />
        </div>
        <div v-if="!collapsed" class="brand-copy">
          <strong>企业数据统计管理</strong>
          <span>Data & Keyword Insight</span>
        </div>
      </div>

      <a-menu
        theme="dark"
        mode="inline"
        class="side-menu"
        :selected-keys="[selectedKey]"
        @click="handleMenuClick"
      >
        <a-menu-item key="/dashboard">
          <DashboardOutlined />
          <span>首页看板</span>
        </a-menu-item>
        <a-menu-item key="/analysis">
          <BarChartOutlined />
          <span>数据分析</span>
        </a-menu-item>
        <a-menu-item key="/keywords">
          <TagsOutlined />
          <span>关键词洞察</span>
        </a-menu-item>
      </a-menu>

      <div v-if="!collapsed" class="sider-health">
        <div>
          <span>服务健康度</span>
          <strong>99.96%</strong>
        </div>
        <a-progress :percent="96" :show-info="false" size="small" stroke-color="#34d399" />
      </div>

      <button
        type="button"
        class="sider-collapse-trigger"
        :aria-label="collapsed ? '展开侧边栏' : '收起侧边栏'"
        :title="collapsed ? '展开侧边栏' : '收起侧边栏'"
        @click="collapsed = !collapsed"
      >
        <MenuUnfoldOutlined v-if="collapsed" />
        <MenuFoldOutlined v-else />
      </button>
    </a-layout-sider>

    <a-layout class="main-shell" :class="{ collapsed }">
      <a-layout-header class="topbar">
        <div class="topbar-left">
          <a-button type="text" class="icon-button" @click="collapsed = !collapsed">
            <template #icon>
              <MenuUnfoldOutlined v-if="collapsed" />
              <MenuFoldOutlined v-else />
            </template>
          </a-button>
          <a-input class="global-search" placeholder="全局搜索订单、商品、关键词或知识库">
            <template #prefix>
              <SearchOutlined />
            </template>
          </a-input>
          <a-tag class="shortcut-tag">Ctrl K</a-tag>
        </div>

        <div class="topbar-right">
          <a-tag color="processing">P95 432ms</a-tag>
          <a-badge :count="3" size="small">
            <a-button type="text" class="icon-button">
              <template #icon>
                <BellOutlined />
              </template>
            </a-button>
          </a-badge>
          <a-dropdown>
            <button class="user-chip">
              <a-avatar :size="30">管</a-avatar>
              <span>管理员</span>
            </button>
            <template #overlay>
              <a-menu @click="handleDropdownClick">
                <a-menu-item key="profile">
                  <UserOutlined />
                  个人中心
                </a-menu-item>
                <a-menu-item key="settings" @click="handleDropdownClick">
                  <SettingOutlined />
                  系统设置
                </a-menu-item>
                <a-menu-divider />
                <a-menu-item key="logout" danger @click="handleDropdownClick">
                  <LogoutOutlined />
                  退出登录
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
      </a-layout-header>

      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import {
  BarChartOutlined,
  BellOutlined,
  DashboardOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
  SettingOutlined,
  TagsOutlined,
  UserOutlined,
} from '@ant-design/icons-vue'

const collapsed = ref(false)
const route = useRoute()
const router = useRouter()

const selectedKey = computed(() => {
  const firstSegment = route.path.split('/')[1] || 'dashboard'
  return `/${firstSegment}`
})

function handleMenuClick(info: { key: string | number }) {
  router.push(String(info.key))
}

function handleDropdownClick(info: { key: string | number }) {
  if (info.key === 'profile' || info.key === 'settings' || info.key === 'logout') {
    message.info('尚未开发')
  }
}
</script>
