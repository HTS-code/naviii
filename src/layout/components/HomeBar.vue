<script setup lang="ts">
import { NButton } from 'naive-ui';
import { store } from '@/store';
import SearchBar from '@/components/SearchBar.vue';
import { Expand } from '@element-plus/icons-vue';
const changeSiderMode = () => {
  store.changeSiderMode();
};

const openSettingPage = () => {
  store.showSettingPage = true;
};
</script>

<template>
  <div class="content-bar">
    <!-- 侧边栏收缩按钮 -->
    <n-button quaternary circle size="medium" @click="changeSiderMode">
      <i class="item-icon icon-swing fas fa-bars" />
    </n-button>
    <SearchBar />
    <!-- <n-button quaternary circle size="medium" @click="openSettingPage">
      <i class="item-icon icon-rotate fas fa-gear"></i>
    </n-button> -->
    <div class="weather-box">
      <div class="left">
        <div class="icon">
          <img
            src="https://mat1.gtimg.com/qqcdn/xw/tianqi/smallIcon/baitian/01.png"
            alt=""
            referrerpolicy="no-referrer"
          />
        </div>
        <div class="temperature">
          15
          <span style="font-size: 16px">℃</span>
        </div>
      </div>
      <div class="right">
        <div class="address">北京</div>
        <div class="detail">晴18°/8°</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.content-bar {
  display: flex;
  height: 80px;
  z-index: 999;
  padding: 0px 40px;
  justify-content: space-between;
  align-items: center;
}
.item-icon {
  font-size: 20px;
  color: var(--color-text);
}
.weather-box {
  display: flex;
  align-items: center;
  .left {
    display: flex;
    align-items: center;
    .icon {
      width: 40px;
      height: 40px;
      img {
        width: 40px;
        height: 40px;
      }
    }
    .temperature {
      font-size: 20px;
      margin-left: 10px;
    }
    &::after {
      content: '';
      width: 1px;
      height: 30px;
      background-color: #757c8a;
      margin: 0 15px;
    }
  }
  .right {
    display: flex;
    flex-direction: column;
    .detail {
      font-size: 12px;
      color: #757c8a;
    }
  }
}
</style>
