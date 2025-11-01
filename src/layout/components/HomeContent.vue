<script setup lang="ts">
import { computed } from 'vue';
import { NDrawer } from 'naive-ui';
import HomeBar from './HomeBar.vue';
import SettingPage from '@/components/SettingPage.vue';
import SiteCards from '@/components/SiteCards.vue';
import { contentTheme, settingPageWidth } from '@/assets/ts/custom';
import { store } from '@/store';
import TrendingTopics from '@/components/TrendingTopics.vue';
/**
 * x: 主内容偏移值
 * left: 侧边栏宽度值
 * 0 - 收缩模式
 * 1 - 只展示图标（默认模式）
 * 2 - 完全展开模式
 */
const contentStyle = computed(() => {
  switch (store.siderMode) {
    case 0:
      return {
        x: '0px',
        left: '0px',
      };
    case 1:
      return {
        x: '0px',
        left: '50px',
      };
    case 2:
      return {
        x: '0px',
        left: '200px',
      };
    default:
      return {
        x: '0px',
        left: '50px',
      };
  }
});
console.log(store.isDarkTheme);
</script>

<template>
  <!-- :style="{
      'background-image': store.isDarkTheme
        ? contentTheme.dark
        : contentTheme.light,
    }" -->
  <div class="content">
    <HomeBar />
    <SiteCards />
  </div>
  <n-drawer v-model:show="store.showSettingPage" :width="settingPageWidth">
    <SettingPage />
  </n-drawer>
</template>

<style lang="scss" scoped>
.content {
  top: 0;
  left: v-bind('contentStyle.left');
  position: absolute;
  width: calc(100% - v-bind('contentStyle.left'));
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform: translateX(v-bind('contentStyle.x'));
  transition: all 0.6s;
  z-index: 1;
  background-image: var(--gradient-background);
}
</style>
