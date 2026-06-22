<script lang="ts" setup>
import { Page } from '@vben/common-ui';

defineOptions({ name: 'Dashboard' });
</script>

<template>
  <Page auto-content-height>
    <div class="flex h-full items-center justify-center">
      <div class="text-center">
        <div class="mb-4 text-6xl text-gray-300">
          <span class="i-lucide:layout-dashboard text-8xl" />
        </div>
        <h1 class="text-2xl font-bold text-gray-700">欢迎使用人事平台子系统</h1>
        <p class="mt-2 text-gray-400">
          此模板仅包含登录认证与基础框架，不含业务代码。
        </p>
        <p class="mt-1 text-gray-400">
          新子系统请基于此模板创建，按需在 <code class="rounded bg-gray-100 px-1">src/router/routes/modules/</code> 中添加业务路由。
        </p>
      </div>
    </div>
  </Page>
</template>

<style scoped lang="scss">
// 仪表盘页面样式
</style>
