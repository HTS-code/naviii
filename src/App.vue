<script setup lang="ts">
import {
  NGlobalStyle,
  NConfigProvider,
  darkTheme,
  zhCN,
  dateZhCN,
} from "naive-ui";
import HomePage from "@/layout/HomePage.vue";
import { store } from "@/store";
</script>

<template>
  <n-config-provider
    :locale="zhCN"
    :date-locale="dateZhCN"
    :theme="store.isDarkTheme ? darkTheme : null"
  >
    <HomePage />
    <n-global-style />
  </n-config-provider>
</template>

<style>
html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: var(--color-background) !important;
  color: var(--color-text) !important;
}
#app {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
