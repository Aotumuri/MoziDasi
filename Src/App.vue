<!-- Root component: switches between the input screen and the display screen. -->
<template>
  <TextScreen v-if="isShowing" :text="text" @back="isShowing = false" />
  <TextEditor v-else v-model="text" @show="isShowing = true" />
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import TextEditor from "./TextEditor.vue";
import TextScreen from "./TextScreen.vue";

export default defineComponent({
  name: "App",
  components: { TextEditor, TextScreen },
  setup() {
    /** Text typed by the user. */
    const text = ref("");
    /** Whether the display screen is open. */
    const isShowing = ref(false);
    return { text, isShowing };
  },
});
</script>

<style>
:root {
  color-scheme: dark;
  font-family: system-ui, sans-serif;
}
*,
*::before,
*::after {
  box-sizing: border-box;
}
html,
body,
#app {
  height: 100%;
  margin: 0;
}
@supports (height: 100dvh) {
  #app {
    height: 100dvh;
  }
}
</style>
