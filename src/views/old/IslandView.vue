<template>
  <div class="flex flex-col items-center justify-start relative h-full shrink overflow-auto p-4">
    <div class="collapse bg-base-100 border-base-300 border shrink-0">
      <input type="checkbox" />
      <div class="collapse-title font-semibold">Create Island Timer</div>
      <div class="collapse-content text-sm">
        <IslandForm v-model="islandTimer" @submit="onSubmit" />
      </div>
    </div>
    <div class="flex flex-col gap-4 p-4">
      <template v-for="islandTimer, index in islandTimers.filter(x => !x.removed).sort((a, b) => a.order - b.order)"
        :key="index">
        <IslandTimer :island-timer="islandTimer" @up="toUp" @remove="remove" />
      </template>
    </div>
    <button class="btn w-full" @click="resetAll">Clear All</button>
    <div class="w-full">
      <DCollapse>
        <template #title>
          🔔 Never Miss a Harvest: The Island Timer & Resource Planner
        </template>
        <template #content>
          <p>Stop setting generic phone alarms or manually tracking 22-hour growth cycles! Our Island Timer Tool is
            purpose-built to maximize your profit and efficiency in Albion's farming and husbandry system.</p>
          <p>We eliminate the guesswork, giving you a perfect notification every time.</p>
        </template>
      </DCollapse>
      <DCollapse>
        <template #title>
          How It Works: Simple Setup, Perfect Timing
        </template>
        <template #content>
          <p>Our tool guides you through a quick setup to create a customized harvest reminder:</p>
          <ul>
            <li>Select Your City: Tell us the city where your island is located.</li>
            <li>Choose Your Plot Type: Select whether you are planting Crops, Herbs, or raising Livestock (Pasture).
            </li>
            <li>Enter Quantity: Input the number of plots you have (e.g., 16 Farm Plots).</li>
            <li>Click 'Create Notification': That's it! We calculate the exact harvest time based on Albion's specific
              growth cycles and send you a notification when it's time to return.</li>
          </ul>
        </template>
      </DCollapse>
    </div>
  </div>
</template>

<script lang="ts">
import DCollapse from '@/components/common/DCollapse.vue';
import { requestPermissions, unschedule } from '@/services/capacitor/localNotification';
import { getPrefenceObject, removePrefence, setPrefenceObject } from '@/services/capacitor/preferences';
import type { AlbionIslandTimer } from '@/types/albion';
import { defineAsyncComponent } from 'vue';


export default {
  components: {
    DCollapse,
    IslandForm: defineAsyncComponent(() => import("@/components/old/IslandForm.vue")),
    IslandTimer: defineAsyncComponent(() => import("@/components/old/IslandTimer.vue")),
  },
  data() {
    return {
      islandTimers: [] as AlbionIslandTimer[],
      islandTimer: {} as AlbionIslandTimer
    }
  },
  methods: {
    async resetAll() {
      const promises = this.islandTimers.map(i => {
        return Promise.all([removePrefence(i.notificationId.toString()), unschedule(i.notificationId)])
      })
      await Promise.all(promises)
      this.islandTimers = []
      this.saveUpdatedIslandTimerIdList()
    },
    async loadIslandTimers() {
      this.islandTimers = []
      const idList = await getPrefenceObject<number[]>("timerList")
      if (idList) {
        for (let index = 0; index < idList.length; index++) {
          const id = idList[index];
          const islandTimer = await getPrefenceObject<AlbionIslandTimer>(id.toString())
          if (islandTimer) {
            if (islandTimer.order == undefined) islandTimer.order = islandTimer.notificationId
            this.islandTimers.push(islandTimer)
          }
        }
      }
    },
    saveUpdatedIslandTimerIdList() {
      return setPrefenceObject("timerList", this.islandTimers.map(i => i.notificationId))
    },
    fillNullIslandTimerValues() {
      if (!this.islandTimer.cityName) this.islandTimer.cityName = "fort-sterling"
      if (!this.islandTimer.plotType) this.islandTimer.plotType = "farm"
      this.islandTimer.notificationId = this.islandTimers.length
      this.islandTimer.removed = false
      this.islandTimer.order = this.islandTimers.length

    },
    saveIslandTimer(timer: AlbionIslandTimer) {
      return setPrefenceObject(timer.notificationId.toString(), timer)
    },
    onSubmit() {
      this.fillNullIslandTimerValues()
      this.islandTimers.push(this.islandTimer)
      this.saveUpdatedIslandTimerIdList()
      this.saveIslandTimer(this.islandTimer)
      this.islandTimer = {} as AlbionIslandTimer
    },
    toUp(id: number) {
      const o = this.islandTimers.find((t) => t.order == id - 1)
      const n = this.islandTimers.find((t) => t.order == id)

      if (o && n) {
        o.order = id
        n.order = id - 1

        this.saveIslandTimer(o)
        this.saveIslandTimer(n)
      }
      this.loadIslandTimers()
    },
    remove(id: number) {
      const n = this.islandTimers.find((t) => t.order == id)

      if (n) {
        unschedule(n.notificationId)
        n.removed = true
        this.saveIslandTimer(n)
      }
      this.loadIslandTimers()
    }
  },
  async mounted() {
    this.loadIslandTimers()
    await requestPermissions()
  }
}
</script>
