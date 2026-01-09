<template>
  <div class="flex items-center gap-4 justify-between">
    <span>
      {{ label }}
    </span>
    <img class="w-16" :src="src" alt="">
  </div>
</template>
<script lang="ts">
export default {
  props: {
    label: {
      type: String,
      required: true
    },
    src: {
      type: String,
      required: true
    }
  }
}
</script>
