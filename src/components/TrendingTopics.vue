<script setup>
import SliderBar from './SliderBar.vue';
</script>

<template>
  <div class="trending-topics">
    <el-card>
      <template #header>
        <div class="card-header">
          <div class="icon">
            <img src="https://mat1.gtimg.com/qqcdn/xw/tianqi/smallIcon/baitian/01.png" alt="" />
          </div>
          <div class="title-box">
            <div class="title">实时热榜</div>
            <div class="desc">追踪全网热点</div>
          </div>
        </div>
      </template>
      <SliderBar />
      <div v-for="o in 4" :key="o" class="item">
        <div class="hot-title">
          <div class="index">{{ o }}</div>
          <div class="title">热播大结局</div>
        </div>
        <div class="viewer">234万</div>
      </div>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.trending-topics {
  :deep(.el-card) {
    background-color: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(4px);
  }
  .card-header {
    display: flex;
    gap: 10px;
    .icon {
      width: 44px;
      height: 44px;
      border-radius: 16px;
      background-image: linear-gradient(to bottom right, #fb923c, #ef4444);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
        /* 主要阴影 */ 0 4px 6px -4px rgba(0, 0, 0, 0.1); /* 辅助阴影 */
      transition-property: all;
      transition-duration: 300ms;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      img {
        width: 20px;
      }
    }
    .title-box {
      @include flex_column;
      .title {
        font-size: 16px;
        font-weight: 500;
      }
      .desc {
        font-size: 12px;
        color: #757c8a;
      }
    }
  }
  .item {
    @include flex_between;
    padding: 10px;
    .hot-title {
      @include flex_center;
      gap: 10px;
      font-size: 14px;
      .index {
        width: 30px;
        height: 30px;
        background-color: red;
        border-radius: 10px;
        @include flex_center;
      }
    }
    .viewer {
      font-size: 12px;
    }
  }
}
</style>
