/** Application entry point: sets the page language and mounts the root component. */
import { createApp } from "vue";
import App from "./App.vue";
import { locale } from "./Messages";

document.documentElement.lang = locale;
createApp(App).mount("#app");
