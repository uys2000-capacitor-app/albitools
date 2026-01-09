<template>
  <select v-model="value" class="select">
    <option value="fort-sterling">Fort Sterling</option>
    <option value="lymhurst">Lymhurst</option>
    <option value="bridgewatch">Bridgewatch</option>
    <option value="martlock">Martlock</option>
    <option value="thetford">Thetford</option>
    <option value="caerleon">Caerleon</option>
    <option value="brecilien">Brecilien</option>
  </select>
</template>
<script lang="ts">
import type { AlbionCityName } from '@/types/albion';
import type { PropType } from 'vue';

export default {
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: String as PropType<AlbionCityName>,
      default: () => "fort-sterling"
    }
  },
  computed: {
    value: {
      set(value: AlbionCityName) {
        this.$emit("update:modelValue", value)
      },
      get() {
        return this.modelValue
      }
    }
  }
}
</script>
