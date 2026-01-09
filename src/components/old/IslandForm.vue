<template>
  <form class="flex flex-col lg:flex-row gap-2  " @submit.prevent="$emit('submit')">
    <label class="select">
      <span class="label">City</span>
      <CitySelect v-model="value.cityName" />
    </label>
    <label class="select">
      <span class="label">Plot UsageType</span>
      <PlotTypeSelect v-model="value.plotType" />
    </label>
    <label class="input">
      <span class="label">Amount</span>
      <input type="number" placeholder="0" max="16" v-model="value.amount" />
    </label>
    <input class="btn" type="submit" value="add">
  </form>
</template>

<script lang="ts">
import type { AlbionIslandTimer } from '@/types/albion';
import { defineAsyncComponent, type PropType } from 'vue';

export default {
  emits: ["update:modelValue", "submit"],
  props: {
    modelValue: {
      type: Object as PropType<AlbionIslandTimer>,
      required: true
    }
  },
  components: {
    CitySelect: defineAsyncComponent(() => import("@/components/old/CitySelect.vue")),
    PlotTypeSelect: defineAsyncComponent(() => import("@/components/old/PlotTypeSelect.vue")),
  },
  methods: {
    createIsland() {
    }
  },
  computed: {
    value: {
      set(value: AlbionIslandTimer) {
        this.$emit("update:modelValue", value)
      },
      get() {
        return this.modelValue
      }
    }
  }
}
</script>
