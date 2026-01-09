<template>
  <select v-model="value" class="select">
    <option value="farm">Farm</option>
    <option value="herb">Herb</option>
    <option value="pasture">Pasture [WIP]</option>
    <option value="kennel">Kennel [WIP]</option>
    <option value="laborer">Laborer [WIP]</option>
  </select>
</template>
<script lang="ts">
import type { AlbionIslandPlotType } from '@/types/albion';
import type { PropType } from 'vue';

export default {
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: String as PropType<AlbionIslandPlotType>,
      default: () => "farm"
    }
  },
  computed: {
    value: {
      set(value: AlbionIslandPlotType) {
        this.$emit("update:modelValue", value)
      },
      get() {
        return this.modelValue
      }
    }
  }
}
</script>
