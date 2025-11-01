<script setup lang="ts">
import type { StyleValue } from 'vue';
import { ref, onMounted } from 'vue';
import { NInput, NPopover, NSpace, NTooltip, NButton, NAvatar } from 'naive-ui';
import { useSearch } from '@/hooks/useSearch';
const { searchEngineMap, omniSearch, defaultEngineKey, changeSearchEngineKey } = useSearch();
let searchRef = ref<HTMLElement | null>(null);
let searchContent = ref('');
const itemTooltip: StyleValue = {
  marginLeft: '20px',
  width: 'max-content',
};
/**
 * @method 搜索框聚焦事件
 * @param e 键盘事件
 * 当用户按下 '/' 时聚焦
 */
const focusSearchInput = (e: KeyboardEvent) => {
  if (e.code === 'Slash') {
    const el = searchRef.value;
    if (el) {
      el.focus();
    }
  }
};

/**
 * @method 键盘事件处理
 * @param e 键盘事件
 */
const handleKeyup = (e: KeyboardEvent) => {
  if (e.code === 'Space' || e.key === 'Unidentified') {
    changeSearchEngineKey(searchContent.value);
  } else if (e.code === 'Enter') {
    omniSearch(defaultEngineKey.value, searchContent.value);
  }
};
onMounted(() => {
  addEventListener('keyup', focusSearchInput);
  fetch('https://60s.viki.moe/v2/weather')
    .then((res) => res.json())
    .then((data) => {
      console.log('data', data);
    });
});
</script>

<template>
  <div class="search-wrapper">
    <n-input
      ref="searchRef"
      round
      autofocus
      size="large"
      v-show="true"
      v-model:value="searchContent"
      @keyup="handleKeyup"
      placeholder="输入搜索引擎关键字 + 空格搜索"
    >
      <template #prefix>
        <n-popover trigger="click">
          <template #trigger>
            <IconifyIcon :icon="searchEngineMap[defaultEngineKey]?.icon" class="search-prefix" />
          </template>
          <n-space vertical>
            <n-tooltip
              :style="itemTooltip"
              placement="right"
              :show-arrow="false"
              trigger="hover"
              v-for="(item, key) in searchEngineMap"
              :key="key"
            >
              <template #trigger>
                <div class="engine-list" @click="changeSearchEngineKey(key as string)">
                  <IconifyIcon class="icon" :icon="item.icon" />
                  <span>{{ item.name }}</span>
                </div>
              </template>
              输入关键字"{{ key }}"+空格切换
            </n-tooltip>
          </n-space>
        </n-popover>
      </template>
      <template #suffix>
        <span class="search-icon icon-zoom-in" @click="omniSearch(defaultEngineKey, searchContent)">
          <!-- 🔎 -->
          <IconifyIcon icon="streamline-stickies-color:search" style="font-size: 20px" />
        </span>
      </template>
    </n-input>
  </div>
</template>

<style scoped>
:deep(.n-input-wrapper) {
  padding: 0px 15px;
}
.search-wrapper {
  width: 450px;
  margin: 0px 8px;
}
.search-prefix {
  font-size: 20px;
  margin-right: 10px;
  cursor: pointer;
}
.search-icon {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.engine-list {
  padding: 5px;
  display: flex;
  align-items: center;
  gap: 10px;
  &:hover {
    cursor: pointer;
    background-color: var(--color-background-soft);
  }
  .icon {
    font-size: 18px;
    width: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  span {
    font-size: 12px;
  }
}
</style>
