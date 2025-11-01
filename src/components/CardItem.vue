<script setup lang="ts">
import { NAvatar, NTooltip } from 'naive-ui';
import { itemIconSize, itemTitleSize } from '@/assets/ts/custom';
import { getFullHref } from '@/assets/ts/utils';
import { store } from '@/store';

const props = defineProps<{
  title: string;
  href: string | undefined;
  icon?: string | null;
}>();
const jumpUrl = () => {
  if (props.href) {
    window.open(getFullHref(props.href), '_blank');
  }
};
</script>

<template>
  <div class="item-box">
    <!-- <n-tooltip trigger="hover">
      <template #trigger>
        <a
          :href="getFullHref(props.href)"
          :target="store.openBookMarkJump"
          v-if="props.href"
        >
          <n-avatar
            round
            class="item-icon icon-swing"
            :size="itemIconSize"
            :src="props.icon ? props.icon : store.iconAPI + props.href"
            :fallback-src="store.iconAPI + props.href"
          />
        </a>
        <div v-else>
          <n-avatar round class="item-icon icon-swing" :size="itemIconSize" />
        </div>
      </template>
      <span>{{ props.href ? props.href : "未知" }}</span>
    </n-tooltip>
    <n-tooltip placement="bottom" trigger="hover">
      <template #trigger>
        <div class="item-title" :style="{ fontSize: `${itemTitleSize}px` }">
          {{ props.title }}
        </div>
      </template>
      <span>{{ props.title }}</span>
    </n-tooltip> -->
    <div class="item" @click="jumpUrl()">
      <div class="icon" v-if="props.href" target="_blank">
        <img src="https://mat1.gtimg.com/qqcdn/xw/tianqi/smallIcon/baitian/01.png" alt="" />
      </div>
      <div class="detail">
        <div class="title">{{ props.title }}</div>
        <div class="desc">自由的百科全书，包含海量只是内容</div>
      </div>
    </div>
  </div>
</template>

<!-- <style scoped>
.item-icon {
  box-shadow: 3px 3px 5px 3px rgba(0, 0, 0, 0.2);
  /* filter: drop-shadow(1px 1px 6px rgba(0, 0, 0, 0.3)); */
}
.item-title {
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}
.item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style> -->

<style lang="scss" scoped>
.icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background-image: linear-gradient(to bottom right, #fb923c, #ef4444);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), /* 主要阴影 */ 0 4px 6px -4px rgba(0, 0, 0, 0.1); /* 辅助阴影 */
  transition-property: all;
  transition-duration: 300ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  img {
    width: 30px;
  }
}
.item-box {
  position: relative;
  color: #333333; /* 假设的深灰色，具体值取决于您的 Tailwind 配置 */
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px; /* 12px */
  border-width: 1px;
  border-style: solid;
  border-color: #e5e7eb; /* 假设为 Tailwind 默认的 border-gray-200 */
  overflow: hidden;
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(4px); /* 假设 `sm` 对应 4px 的模糊半径 */
  &:hover {
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); /* 假设的 shadow-2xl 值 */
    transform: translateY(-4px); /* -4px */
    transition: all 0.5s;
    cursor: pointer;
  }
  &:hover .icon {
    scale: 1.1;
  }
  .item {
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 20px;
    .detail {
      .title {
        font-size: 18px;
        font-weight: 600;
      }
      .desc {
        // color: #757c8a;
        color: $text-color;
        height: 3em;
        @include ellipsis-2;
      }
    }
  }
}
.item-box:hover::after {
  transform: scaleX(1);
}
.item-box::after {
  content: ''; /* 必须有 content 属性 */
  position: absolute; /* 绝对定位 */
  bottom: 0; /* 位于底部 */
  left: 0; /* 位于左侧 */
  width: 100%; /* 宽度占满父元素 */
  height: 3px; /* 进度条的高度 */
  background-color: black; /* 进度条的颜色 */
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.5s ease-out; /* 0.3秒的动画，缓动函数为 ease-out */
}
</style>
