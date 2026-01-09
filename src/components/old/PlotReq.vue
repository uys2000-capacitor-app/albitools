<template>
  <div>

  </div>
</template>
<script lang="ts">
import type { AlbionItem, AlbionItemRequirment } from '@/types/albion';
import type { PropType } from 'vue';

export default {
  props: {
    multiplyer: {
      type: Number,
      default: 1
    },
    item: {
      type: Object as PropType<AlbionItem | AlbionItemRequirment>,
      required: true
    }
  }
}
</script>
