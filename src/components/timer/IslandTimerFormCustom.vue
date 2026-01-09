<template>
  <form class="flex flex-col gap-4" @submit.prevent="submit">
    <label class="floating-label">
      <span>City</span>
      <select class="select w-full max-w-full" v-model="city">
        <template v-for="albionCity, index in albionCities" :key="index">
          <option>{{ albionCity }}</option>
        </template>
      </select>
    </label>
    <label class="floating-label">
      <span>Plot Type</span>
      <input type="text" placeholder="Plot Type" class="input w-full max-w-full" v-model="plotType" />
    </label>
    <label class="floating-label">
      <span>Plot Resource</span>
      <input type="text" placeholder="Plot Resource" class="input w-full max-w-full" v-model="plotInput" />
    </label>
    <label class="floating-label">
      <span>Plot Count</span>
      <input type="number" placeholder="Plot Count" class="input w-full max-w-full" v-model.number="plotCount" />
    </label>
    <label class="floating-label">
      <span>Plot Count Multiplier</span>
      <input type="number" placeholder="Plot Count Multiplier" class="input w-full max-w-full"
        v-model.number="plotMultiplier" />
    </label>
    <label class="floating-label">
      <span>Reminder Timer (Hours)</span>
      <input type="number" placeholder="Plot Count Multiplier" class="input w-full max-w-full"
        v-model.number="plotTimer" />
    </label>
    <input class="btn btn-neutral" type="submit" value="Add">
  </form>
</template>
<script lang="ts">
import { AlbionCities, type AlbionCity } from '@/types/albionCity';
import { AlbionPlotItems, AlbionPlotTypes, type AlbionPlotType } from '@/types/albionIsland';
import { AlbionTimer } from '@/types/albionTimer';

export default {
  emits: ["submit"],
  data() {
    return {
      albionCities: AlbionCities,
      albionPlotTypes: AlbionPlotTypes,
      albionPlotItems: AlbionPlotItems,

      city: AlbionCities[0] as AlbionCity,
      plotType: AlbionPlotTypes[0] as AlbionPlotType,
      plotInput: AlbionPlotItems[AlbionPlotTypes[0]].Inputs[0] as string,
      plotCount: 16,
      plotMultiplier: 9,
      plotTimer: 22,
    }
  },
  methods: {
    submit() {
      const timer = new AlbionTimer({
        id: 0,
        city: this.city,
        plotType: this.plotType,
        plotInput: this.plotInput,
        plotOutput: "",
        plotCount: this.plotCount,
        plotRequirmentAmount: this.plotMultiplier,
        timestamp: 0,
        requiredTimestamp: 1000 * 60 * 60 * this.plotTimer // default 22 hour
      })
      this.$emit('submit', timer)
    }
  }
}
</script>
