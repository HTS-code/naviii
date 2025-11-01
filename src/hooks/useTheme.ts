import { ref, onMounted, watch } from "vue";

// 默认主题，可以从 localStorage 读取用户偏好
const preferredTheme = localStorage.getItem("theme") || "light";
const isDark = ref(preferredTheme === "dark");

// 封装主题切换逻辑
export function useTheme() {
  // 监听 isDark 的变化，并应用到 HTML 根元素
  watch(
    isDark,
    (newVal) => {
      const theme = newVal ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
    },
    { immediate: true }
  ); // 立即执行一次，应用初始主题

  // 切换主题函数
  const toggleTheme = () => {
    isDark.value = !isDark.value;
  };

  // 尝试在挂载后检测系统偏好（可选）
  onMounted(() => {
    if (!localStorage.getItem("theme") && window.matchMedia) {
      // 如果用户没有明确设置过主题，则遵循系统偏好
      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      if (systemPrefersDark) {
        isDark.value = true;
      }
    }
  });

  return {
    isDark,
    toggleTheme,
  };
}
