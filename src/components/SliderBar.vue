<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
const sliderBar = ref([
  {
    icon: 'ant-design:bilibili-filled',
    title: 'B站',
  },
  {
    icon: 'iconfont icon-rotate', // 假设 iconfont icon-rotate 是一个有效的图标
    title: '百度',
  },
  {
    icon: 'logos:github-icon', // 示例：添加一个 Github
    title: 'Github',
  },
  {
    icon: 'logos:google-icon', // 示例：添加一个 Google
    title: 'Google',
  },
]);

const activeTitle = ref('B站');
// 用来存储每个 item 的 DOM 引用，以便计算位置
const itemRefs = ref([]);
// 用来存储滑块的样式
const sliderStyle = ref({
  left: '0px',
  width: '0px',
});

// 计算滑块的样式
const updateSliderStyle = () => {
  const activeItem = itemRefs.value.find(
    (item) => item && item.dataset.title === activeTitle.value
  );
  activeItem.style.animation = '';
  if (activeItem) {
    sliderStyle.value = {
      left: `${activeItem.offsetLeft}px`,
      width: `${activeItem.offsetWidth}px`,
    };
    activeItem.style.animation = '1s swing linear';
  }
};

const handleClick = (title) => {
  activeTitle.value = title;
  // 当 activeTitle 改变时，立即更新滑块样式
  updateSliderStyle();
};

// 初始渲染后设置滑块位置
onMounted(() => {
  updateSliderStyle();
  // 监听窗口大小变化，重新计算滑块位置（响应式布局需要）
  window.addEventListener('resize', updateSliderStyle);
});

// 在组件卸载时移除事件监听器
onUnmounted(() => {
  window.removeEventListener('resize', updateSliderStyle);
});
</script>

<template>
  <div class="slider-bar">
    <div class="slider-bg" :style="sliderStyle" />
    <div
      class="item"
      v-for="(item, index) in sliderBar"
      :key="item.title"
      :data-title="item.title"
      :ref="(el) => (itemRefs[index] = el)"
      @click="handleClick(item.title)"
    >
      <IconifyIcon :icon="item.icon" class="icon" />
      <div class="title">{{ item.title }}</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.slider-bar {
  position: relative; // 父容器需要相对定位，以便子元素进行绝对定位
  box-sizing: border-box;
  width: 100%;
  height: 50px;
  background-color: transparent;
  border-radius: 18px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  padding: 8px;
  @include flex_around; // 假设您有这个mixin
  backdrop-filter: blur(2px);
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);

  .slider-bg {
    position: absolute; // 绝对定位的滑块
    top: 8px; // 与padding对应
    height: calc(100% - 16px); // 与padding对应
    background-image: linear-gradient(to bottom right, #fb923c, #ef4444);
    border-radius: 18px;
    transition: left 0.3s ease-in-out, width 0.3s ease-in-out; // 添加过渡动画
    z-index: 1; // 确保滑块在 item 后面
    filter: blur(0.5px);
    // background-color: rgba(255, 255, 255, 0.8);
    // backdrop-filter: blur(4px);
  }

  .item {
    position: relative;
    z-index: 2;
    @include flex_center;
    flex: 1;
    border-radius: 10px;
    transition: color 0.3s;
    cursor: pointer;
    user-select: none;
    gap: 10px;
    .icon {
      font-size: 20px;
    }
  }

  // .item:hover {
  //   // color: #fc3b2d; // 鼠标悬停效果，可以根据需求调整
  // }
  // .item[data-title='B站'].active,
  // .item[data-title='百度'].active,
  // .item[data-title='Github'].active,
  // .item[data-title='Google'].active {
  //   color: white; // 激活状态的文字颜色
  // }

  // // 如果 IconifyIcon 内部有 SVG，可能需要调整颜色
  // :deep(.iconify--ant-design),
  // :deep(.iconify--logos) {
  //   // 针对 IconifyIcon 组件内部的图标进行样式穿透
  //   transition: color 0.3s;
  // }
  // .item.active :deep(.iconify--ant-design),
  // .item.active :deep(.iconify--logos) {
  //   color: white;
  // }
}
</style>
