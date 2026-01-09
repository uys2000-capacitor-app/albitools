<template>
  <div class="collapse bg-base-100 border-base-300 border">
    <input type="checkbox" :checked="value" />
    <div class="collapse-title font-semibold">
      <slot name="title" />
    </div>
    <div class="collapse-content text-sm prose max-w-full">
      <slot name="content" />
    </div>
  </div>
</template>

<script lang="ts">
export default {
  props: {
    value: {
      type: Boolean
    }
  }
}
</script>
<style>
@reference "@/assets/main.css";

.collapse-title {
  @apply p-1 px-4;
}
</style>
