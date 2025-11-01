<script setup lang="ts">
import { computed } from 'vue';
import { NCard, NScrollbar } from 'naive-ui';
import CardItem from '@/components/CardItem.vue';
import { cardItemWidth, cardTitlePrefix, firstCardTitle } from '@/assets/ts/custom';
import { store } from '@/store';
import HomeFooter from '@/layout/components/HomeFooter.vue';

const itemTitle = (item: BookMarks) => {
  return (item.menuIcon ? item.menuIcon : cardTitlePrefix) + ' ' + item.title;
};
const bookMarks = computed(() => {
  let stack = [];
  let folder = [];
  for (let item of store.bookMarks) {
    if (!item.items) {
      if (item.link) {
        stack.push(item);
      }
    } else {
      if (item.items.length) {
        folder.push(item);
      }
    }
  }
  return {
    stack: stack,
    folder: folder,
  };
});
</script>

<template>
  <!-- <div id="cards-wrapper"> -->
  <!-- <n-scrollbar> -->
  <!-- <div class="card-content">
        <n-card
          class="card"
          id="firstCard"
          :title="firstCardTitle"
          :bordered="false"
          v-if="bookMarks.stack.length"
          hoverable
        >
          <template #header>
            <div>{{ firstCardTitle }}</div>
            <hr class="underlined" />
          </template>
          <div class="items-wrapper">
            <CardItem
              :href="item.link"
              :title="item.title"
              :icon="item.favicon ? item.favicon : null"
              :key="encodeURI('first' + item.title + item.link + index)"
              v-for="(item, index) in bookMarks.stack"
            />
          </div>
        </n-card>
        <n-card
          class="card"
          :title="itemTitle(item)"
          :bordered="false"
          hoverable
          v-for="(item, index) in bookMarks.folder"
          :key="encodeURI(item.title + item.link + index)"
        >
          <template #header>
            <div>{{ itemTitle(item) }}</div>
            <hr class="underlined" />
          </template>
          <div class="items-wrapper">
            <CardItem
              :href="subitem.link"
              :title="subitem.title"
              :icon="subitem.favicon ? subitem.favicon : null"
              :key="encodeURI(subitem.title + item.link + index1)"
              v-for="(subitem, index1) in item.items"
            />
          </div>
        </n-card>
        <HomeFooter />
      </div> -->
  <div id="cards-wrapper">
    <n-scrollbar>
      <div class="hot-panel">
        <TrendingTopics />
      </div>
      <div class="card-content">
        <div class="card" id="firstCard" v-if="bookMarks.stack.length">
          <div class="title">{{ firstCardTitle }}</div>
          <div class="items-wrapper">
            <CardItem
              :href="item.link"
              :title="item.title"
              :icon="item.favicon ? item.favicon : null"
              :key="encodeURI('first' + item.title + item.link + index)"
              v-for="(item, index) in bookMarks.stack"
            />
          </div>
        </div>
        <div
          class="card"
          v-for="(item, index) in bookMarks.folder"
          :key="encodeURI(item.title + item.link + index)"
        >
          <div class="title">{{ itemTitle(item) }}</div>
          <div class="items-wrapper">
            <CardItem
              :href="subitem.link"
              :title="subitem.title"
              :icon="subitem.favicon ? subitem.favicon : null"
              :key="encodeURI(subitem.title + item.link + index1)"
              v-for="(subitem, index1) in item.items"
            />
          </div>
        </div>
        <!-- 底部栏 -->
        <HomeFooter />
      </div>
    </n-scrollbar>
  </div>
</template>

<style lang="scss" scoped>
#cards-wrapper {
  flex: 1;
  height: 0;
  overflow-y: auto;
  scroll-behavior: smooth;
  padding: 0px 40px;
  padding-right: 0px;
  .hot-panel {
    padding-right: 40px;
  }
}
.card-content {
  height: 1000px !important;
  margin-right: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
}
.card {
  border-radius: 10px;
  // background: rgba(255, 255, 255, 0.3);
  // backdrop-filter: blur(10px);
  .title {
    margin-bottom: 20px;
    font-size: 20px;
  }
}
.items-wrapper {
  /* display: grid;
  justify-content: space-between;
  grid-template-columns: repeat(auto-fill, v-bind("cardItemWidth"));
  gap: 15px 30px; */
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr)); /* 1 列 */
  gap: 1.5rem; /* 24px 的行和列间距 */
}
@media (min-width: 768px) {
  .items-wrapper {
    grid-template-columns: repeat(2, minmax(0, 1fr)); /* 2 列 */
  }
}

/* lg 断点及以上 (默认 1024px) */
@media (min-width: 1024px) {
  .items-wrapper {
    grid-template-columns: repeat(3, minmax(0, 1fr)); /* 3 列 */
  }
}
</style>
