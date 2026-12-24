<!-- Display screen: shows the text in large type while keeping the screen on. -->
<template>
  <main class="screen">
    <header>
      <button type="button" @click="$emit('back')">{{ messages.back }}</button>
      <span v-if="isAwake !== null" role="status">
        {{ isAwake ? messages.awake : messages.notAwake }}
      </span>
    </header>
    <div class="body">
      <p>{{ text }}</p>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { messages } from "./Messages";
import { useWakeLock } from "./UseWakeLock";

export default defineComponent({
  name: "TextScreen",
  props: {
    /** Text to display. */
    text: { type: String, required: true },
  },
  emits: ["back"],
  setup() {
    const { isAwake } = useWakeLock();
    return { messages, isAwake };
  },
});
</script>

<style scoped>
.screen {
  display: flex;
  flex-direction: column;
  height: 100%;
}
header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  opacity: 0.6;
}
button {
  padding: 0.5rem 1rem;
  font: inherit;
}
.body {
  display: flex;
  flex: 1;
  overflow: auto;
  padding: 1rem;
}
p {
  margin: auto;
  font-size: 10vmin;
  line-height: 1.4;
  text-align: center;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
