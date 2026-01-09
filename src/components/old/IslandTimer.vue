<template>
  <div class="flex flex-col lg:flex-row items-center bg-base-200 p-4 rounded-box relative gap-1">
    <button class="btn btn-sm" :disabled="islandTimer.order == 0"
      @click="() => $emit('up', islandTimer.order)">^</button>
    <div class="w-full lg:w-40 text-center lg:text-left ">
      {{ cityNames[islandTimer.cityName] }}
    </div>
    <div class="w-full lg:w-28 text-center lg:text-left ">
      {{ plotTypes[islandTimer.plotType] }}
    </div>
    <div class="w-full lg:w-40 text-center lg:text-left ">
      {{ requiredItemMultiplyer[islandTimer.plotType] * islandTimer.amount }} {{ requiredItem[islandTimer.plotType] }}
    </div>
    <div class="w-full lg:w-40 text-center lg:text-left">
      <span>
        <template v-if="date && date.getTime() < Date.now()">
          Ready To Harvest
        </template>
        <template v-else-if="date && date.getTime() > Date.now()">
          Harvest at {{ date.toLocaleTimeString('tr-TR', { timeStyle: 'short' }) }}
        </template>
        <span v-else>
          Not Set
        </span>
      </span>
    </div>
    <div>
      <button class="btn" @click="scheduleNotification">Create Notification</button>
    </div>
    <button class="btn" @click="() => $emit('remove', islandTimer.order)">X</button>
  </div>
</template>

<script lang="ts">
import { checkPermissions, getPending, requestPermissions, schedule, unschedule } from '@/services/capacitor/localNotification';
import type { AlbionIslandTimer } from '@/types/albion';
import type { PropType } from 'vue';

export default {
  emits: ["up", "remove",],
  props: {
    islandTimer: {
      type: Object as PropType<AlbionIslandTimer>,
      required: true
    },
  },
  data() {
    return {
      date: null as null | Date,
      cityNames: {
        'fort-sterling': "Fort Sterling",
        'lymhurst': "Lymhurst",
        'bridgewatch': "Bridgewatch",
        'martlock': "Martlock",
        'thetford': "Thetford",
        'caerleon': "Caerleon",
        'brecilien': "Brecilien",
      },
      plotTypes: {
        'farm': "Farm",
        'herb': "Herb",
        'pasture': "Pasture",
        'kennel': "Kennel",
        'laborer': "Laborer",
      },
      requiredItem: {
        'farm': "Seed",
        'herb': "Seed",
        'pasture': "Crop or Herb",
        'kennel': "Meet",
        'laborer': "Book",
      },
      requiredItemMultiplyer: {
        'farm': 9,
        'herb': 9,
        'pasture': 81,
        'kennel': 36,
        'laborer': 3,
      }
    }
  },
  methods: {
    async scheduleNotification() {
      const permission = await checkPermissions()
      if (permission.display == "denied") {
        const requestedPermission = await requestPermissions()
        if (requestedPermission.display != "granted") return;
      }

      unschedule(this.islandTimer.notificationId)
      const timestamp = Date.now() + 1000 * 60 * 60 * 22
      await schedule(
        parseInt(this.islandTimer.notificationId.toString()),
        `${this.cityNames[this.islandTimer.cityName]}`,
        `${this.plotTypes[this.islandTimer.plotType]}s in ${this.cityNames[this.islandTimer.cityName]} are Ready`,
        new Date(timestamp)
      )
      this.loadNotificationDate()
    },
    async loadNotificationDate() {
      const result = await getPending()
      const notification = result.notifications.find(n => n.id == this.islandTimer.notificationId)
      if (notification?.schedule?.at) {
        this.date = new Date(notification.schedule.at)
      }
    },
  },
  mounted() {
    this.loadNotificationDate()
  }
}
</script>
