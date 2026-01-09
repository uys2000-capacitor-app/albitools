<template>
  <div class="item">
    <div>
      <span>
        {{itemStore.items.find(i => i.id == item.item_id)?.name}}
      </span>
      <span class="flex gap-2">
        <div class="tooltip" data-tip="Choose For Update">
          <IEdit @click="selectForUpdate" class=" fill-base-content size-4 cursor-pointer" />
        </div>
        <div class="tooltip" data-tip="Choose For Material">
          <ICategory @click="selectForMetarial" class=" fill-base-content size-4 cursor-pointer" />
        </div>
        <div class="tooltip" data-tip="Detele Item">
          <IClose @click="() => $emit('remove', item.id)"
            class=" bg-base-content fill-base-300 size-4 rounded-full cursor-pointer" />
        </div>
      </span>
    </div>
    <div class="grid grid-cols-2">
      <span>Recipie Id</span>
      <span> {{ item.id }}</span>
      <span>Output Item Id</span>
      <span> {{ item.item_id }}</span>
      <span>Output Item Quanntity</span>
      <span> {{ item.item_quantity }}</span>
      <span>{{ item.city }}</span>
      <span>{{ item.station }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { useItemStore } from '@/stores/items';
import type { AlbionRecipe } from '@/types/albionItem';
import { defineAsyncComponent, type PropType } from 'vue';

export default {
  emits: ["remove"],
  components: {
    IEdit: defineAsyncComponent(() => import("@/components/icon/IEdit.vue")),
    ICategory: defineAsyncComponent(() => import("@/components/icon/ICategory.vue")),
    IClose: defineAsyncComponent(() => import("@/components/icon/IClose.vue")),
  },
  props: {
    item: {
      type: Object as PropType<AlbionRecipe>,
      required: true
    }
  },
  data() {
    return {
      itemStore: useItemStore()
    }
  },
  methods: {
    selectForUpdate() {
      this.itemStore.recipeForm = { ...this.item }
    },
    selectForMetarial() {
      this.itemStore.metarialForm.recipe_id = this.item.id
    },
  }
}
</script>

<style lang="css" scoped>
@reference "@/assets/main.css";

.item {
  @apply w-full bg-base-300 p-4 rounded-box;
  @apply flex flex-col gap-1;
}

.item div:not(.grid) {
  @apply flex justify-between;
}

.item .grid span:nth-child(2n) {
  @apply text-right;
}
</style>
