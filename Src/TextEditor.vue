<!-- Input screen: lets the user type the text and start displaying it. -->
<template>
  <form class="editor" @submit.prevent="$emit('show')">
    <textarea
      :value="modelValue"
      :placeholder="messages.placeholder"
      :aria-label="messages.placeholder"
      @input="updateText"
    ></textarea>
    <button type="submit" :disabled="!modelValue.trim()">
      {{ messages.show }}
    </button>
  </form>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { messages } from "./Messages";

export default defineComponent({
  name: "TextEditor",
  props: {
    /** Text being edited. */
    modelValue: { type: String, required: true },
  },
  emits: ["update:modelValue", "show"],
  setup(_props, { emit }) {
    /** Passes the typed text to the parent. */
    function updateText(event: Event): void {
      emit("update:modelValue", (event.target as HTMLTextAreaElement).value);
    }

    return { messages, updateText };
  },
});
</script>

<style scoped>
.editor {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  padding: 1rem;
}
textarea {
  flex: 1;
  resize: none;
  padding: 1rem;
  font: inherit;
  font-size: 1.25rem;
}
button {
  padding: 1rem;
  font: inherit;
  font-size: 1.25rem;
}
</style>
