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
      <select class="select w-full max-w-full" v-model="plotType"
        @change="() => plotInput = albionPlotItems[plotType].Inputs[0]">
        <template v-for="albionPlotType, index in albionPlotTypes" :key="index">
          <option>{{ albionPlotType }}</option>
        </template>
      </select>
    </label>
    <label class="floating-label">
      <span>Plot Resource</span>
      <select class="select w-full max-w-full" v-model="plotInput">
        <template v-for="albionPlotItem, index in albionPlotItems[plotType].Inputs" :key="index">
          <option>{{ albionPlotItem }}</option>
        </template>
      </select>
    </label>
    <label class="floating-label">
      <span>Plot Count</span>
      <input type="number" placeholder="Plot Count" class="input w-full max-w-full" v-model.number="plotCount" />
    </label>
    <input class="btn btn-neutral" type="submit" value="Add">
  </form>
</template>
<script lang="ts">
import { AlbionCities, type AlbionCity } from '@/types/albionCity';
import type { AlbionFarmSeed } from '@/types/albionFarm';
import type { AlbionHerbSeed } from '@/types/albionHerb';
import { AlbionPlotItems, AlbionPlotTypes, type AlbionPlotType } from '@/types/albionIsland';
import type { AlbionPastureOffspring } from '@/types/albionPasture';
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
      plotInput: AlbionPlotItems[AlbionPlotTypes[0]].Inputs[0] as AlbionFarmSeed | AlbionHerbSeed | AlbionPastureOffspring | 'DOES NOT SUPPORTED',
      plotCount: 16,
    }
  },
  methods: {
    getPlotRequirmentAmount(plotType: AlbionPlotType) {
      switch (plotType) {
        case "Pasture":
          return 81
        case "Farm":
        case "Herb":
          return 9
        case "Kennel":
          return 4
        case "Laborer":
          return 3
        default:
          return 1
      }
    },
    submit() {
      const timer = new AlbionTimer({
        id: 0,
        city: this.city,
        plotType: this.plotType,
        plotInput: this.plotInput,
        plotOutput: "",
        plotCount: this.plotCount,
        plotRequirmentAmount: this.getPlotRequirmentAmount(this.plotType),
        timestamp: 0,
        requiredTimestamp: 1000 * 60 * 60 * 22 // default 22 hour
      })
      this.$emit('submit', timer)
    }
  }
}
</script>
