<template>
  <RouterLink :to="{ name: viewName }">
    <div class="the-card">
      <img :src="src" alt="">
      <span class="lg:hidden">{{ label }}</span>
    </div>
  </RouterLink>
</template>
<script lang="ts">
export default {
  props: {
    viewName: {
      type: String,
      required: true
    },
    src: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    },
  }
}
</script>

<style scoped>
@reference "@/assets/main.css";

.the-card {
  @apply flex flex-col justify-center items-center;
  @apply bg-base-200 rounded-box;
  @apply w-36 lg:w-82 p-2;
}

.the-card span {
  @apply text-sm m-auto;
}
</style>
