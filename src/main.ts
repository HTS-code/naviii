import App from "./App.vue";
import { createApp } from "vue";
import { basicSetup } from "codemirror";
import { json } from "@codemirror/lang-json";
import VueCodemirror from "vue-codemirror";
import "@/assets/css/hover.css";
import "@/assets/css/theme.scss";
// 导入 Iconify 的 Vue 组件
import { Icon } from "@iconify/vue"; // 重命名以避免与可能的其他Icon组件冲突
const app = createApp(App);
// 全局注册 Iconify 的组件
// 这样在任何 Vue 模板中都可以直接使用 <IconifyIcon icon="mdi:home" />
app.component("IconifyIcon", Icon);
app.use(VueCodemirror, {
  extensions: [basicSetup, json()],
});

app.mount("#app");
