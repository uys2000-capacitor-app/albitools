<template>
  <div class="albion-timer">
    <div class="row">
      <div class="flex items-center shrink-0">
        <div class="flex flex-col h-full gap-4">
          <IUp class="size-6 fill-base-content" @click="$emit('up', albionTimer.id)" />
          <IDown class="size-6 fill-base-content" @click="$emit('down', albionTimer.id)" />
        </div>
        <img :src="src" alt="">
      </div>
      <div class="rows">
        <div class="row">
          {{ albionTimer.plotType }}
        </div>
        <div class="row">
          {{ albionTimer.plotInput }}
        </div>
        <div class="row">
          {{ albionTimer.plotCount }} x
          {{ albionTimer.plotRequirmentAmount }} x
          {{ albionTimer.plotCount * albionTimer.plotRequirmentAmount }}
        </div>
      </div>
    </div>
    <div class="row">
      <button class="btn btn-neutral w-full shrink" @click="$emit('remove', albionTimer.id)">Remove</button>
      <button class="btn btn-neutral w-full shrink" @click="albionTimer.schedule">Start</button>
    </div>
  </div>
</template>
<script lang="ts">
import type { AlbionTimer } from '@/types/albionTimer';
import { defineAsyncComponent, type PropType } from 'vue';

export default {
  emits: ["up", "down", "remove"],
  components: {
    IUp: defineAsyncComponent(() => import("@/components/icon/IUp.vue")),
    IDown: defineAsyncComponent(() => import("@/components/icon/IDown.vue")),
  },
  props: {
    albionTimer: {
      type: Object as PropType<AlbionTimer>,
      required: true
    }
  },
  methods: {
    log() {
      console.log(this.albionTimer)
    }
  },
  computed: {
    src() {
      const cityName = this.albionTimer.city.toLocaleLowerCase().replace(" ", "-")
      return `/images/cities/${cityName}.png`
    }
  }
}
</script>
<style scoped>
@reference "@/assets/main.css";

.albion-timer {
  @apply bg-base-300 rounded-box p-2;
  @apply flex flex-col gap-2 items-center;
}

.albion-timer img {
  @apply size-20 m-auto
}

.albion-timer .rows {
  @apply flex flex-col gap-2 w-full;
}

.albion-timer .row {
  @apply flex flex-row justify-between gap-2 w-full items-center;
}
</style>
