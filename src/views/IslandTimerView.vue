<template>
  <div class="page">
    <div class="section">
      <DCollapse class="bg-base-200 text-base-content" value>
        <template #title>
          <IslandTimerTitle label="Active Timers" src="/images/island-timer/list.png" />
        </template>
        <template #content>
          <div class="flex flex-col gap-4">
            <template v-for="timer in timers" :key="timer.id">
              <IslandTimer :albion-timer="timer" @up="up" @down="down" @remove="remove" />
            </template>
          </div>
        </template>
      </DCollapse>
      <DCollapse class="bg-base-200 text-base-content hidden lg:grid">
        <template #title>
          <IslandTimerTitle label="Explanation" src="/images/island-timer/explanation.png" />
        </template>
        <template #content>
          <IslandTimerExp />
        </template>
      </DCollapse>
    </div>
    <div class="section">
      <DCollapse class="bg-base-200 text-base-content">
        <template #title>
          <IslandTimerTitle label="Island Timer" src="/images/island-timer/add.png" />
        </template>
        <template #content>
          <IslandTimerForm @submit="saveTimer" />
        </template>
      </DCollapse>
      <DCollapse class="bg-base-200 text-base-content">
        <template #title>
          <IslandTimerTitle label="Custom Timer" src="/images/island-timer/add-custom.png" />
        </template>
        <template #content>
          <IslandTimerFormCustom @submit="saveTimer" />
        </template>
      </DCollapse>
      <DCollapse class="bg-base-200 text-base-content lg:hidden">
        <template #title>
          <IslandTimerTitle label="Explanation" src="/images/island-timer/explanation.png" />
        </template>
        <template #content>
          <IslandTimerExp />
        </template>
      </DCollapse>
    </div>
  </div>
</template>
<script lang="ts">
import { getPrefenceObject, removePrefence, setPrefenceObject } from '@/services/capacitor/preferences';
import type { AlbionTimer } from '@/types/albionTimer';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    DCollapse: defineAsyncComponent(() => import('@/components/common/DCollapse.vue')),
    IslandTimerTitle: defineAsyncComponent(() => import('@/components/timer/IslandTimerTitle.vue')),
    IslandTimer: defineAsyncComponent(() => import('@/components/timer/IslandTimer.vue')),
    IslandTimerForm: defineAsyncComponent(() => import('@/components/timer/IslandTimerForm.vue')),
    IslandTimerFormCustom: defineAsyncComponent(() => import('@/components/timer/IslandTimerFormCustom.vue')),
    IslandTimerExp: defineAsyncComponent(() => import('@/components/timer/IslandTimerExp.vue')),
  },
  data() {
    return {
      timerCount: 0,
      timers: [] as AlbionTimer[],
    }
  },
  methods: {
    async updateTimerCount() {
      const savedCount = await getPrefenceObject<{ timerCount: number }>("timerCount")
      this.timerCount = savedCount != null ? savedCount.timerCount : 0
    },
    async increaseTimerCount() {
      this.updateTimerCount()
      this.timerCount++
      await setPrefenceObject("timerCount", { timerCount: this.timerCount })
    },
    async getTimer(id: number) {
      const albionTimer = await getPrefenceObject<AlbionTimer>(`albionTimer-${id}`)
      if (albionTimer) this.timers.push(albionTimer)
    },
    async getTimers() {
      for (let index = 0; index < this.timerCount; index++)
        this.getTimer(index)
    },
    async loadTimers() {
      await this.updateTimerCount()
      await this.getTimers()
    },
    async updateTimer(albionTimer: AlbionTimer) {
      await setPrefenceObject(`albionTimer-${albionTimer.id}`, albionTimer)
    },
    async updateTimers() {
      this.timers.forEach(this.updateTimer)
    },
    async saveTimer(albionTimer: AlbionTimer) {
      albionTimer.id = this.timerCount
      albionTimer.order = this.timerCount
      await this.increaseTimerCount()
      await setPrefenceObject(`albionTimer-${albionTimer.id}`, albionTimer)
      this.timers.push(albionTimer)
      this.updateTimerCount()
    },
    async up(id: number) {
      const index = this.timers.findIndex(t => t.id == id)
      if (index < 0) return

      const item = this.timers[index]
      const targetItem = this.timers[index - 1]
      if (!targetItem || !item) return

      const tmp = item.order
      item.order = targetItem.order
      targetItem.order = tmp

      this.timers.splice(index - 1, 0, this.timers.splice(index, 1)[0]);
      this.updateTimers()
    },
    down(id: number) {
      const index = this.timers.findIndex(t => t.id == id)
      if (index < 0) return

      const item = this.timers[index]
      const targetItem = this.timers[index + 1]
      if (!targetItem || !item) return

      const tmp = item.order
      item.order = targetItem.order
      targetItem.order = tmp

      this.timers.splice(index + 1, 0, this.timers.splice(index, 1)[0]);
      this.updateTimers()
    },
    async remove(id: number) {
      const index = this.timers.findIndex(t => t.id == id)
      if (index < 0) return
      const item = this.timers[index]
      if (this.timers.length == 1) this.timers = []
      else this.timers.splice(index, 1)
      await removePrefence(`albionTimer-${item.id}`)
    }
  },
  computed: {
    width() {
      return window.innerWidth
    }
  },
  mounted() {
    this.loadTimers()
  }
}
</script>

<style scoped>
@reference "@/assets/main.css";

.page {
  @apply flex flex-col p-4 gap-4;
  @apply lg:flex-row;
}

.section {
  @apply flex flex-col gap-4;
  @apply w-full
}
</style>
