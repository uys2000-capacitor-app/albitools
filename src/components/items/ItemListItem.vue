<template>
  <div class="item">
    <div>
      <span>
        {{ item.category }}
      </span>
      <span class="flex gap-2">
        <div class="tooltip" data-tip="Choose For Update">
          <IEdit @click="selectForUpdate" class=" fill-base-content size-4 cursor-pointer" />
        </div>
        <div class="tooltip" data-tip="Choose For Recipie">
          <IItemTree @click="selectForRecipe" class=" fill-base-content size-4 cursor-pointer" />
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
    <div>
      <span>
        Name: {{ item.name }}
      </span>
      <span>
        {{ item.id }}
      </span>
    </div>
    <div>
      <span>
        T{{ item.tier }}.{{ item.enchantment }}
      </span>
      <span>
        {{ item.weight }}
      </span>
    </div>
  </div>
</template>

<script lang="ts">
import { useItemStore } from '@/stores/items';
import type { AlbionItem } from '@/types/albionItem';
import { defineAsyncComponent, type PropType } from 'vue';

export default {
  emits: ["remove"],
  components: {
    IEdit: defineAsyncComponent(() => import("@/components/icon/IEdit.vue")),
    IItemTree: defineAsyncComponent(() => import("@/components/icon/IItemTree.vue")),
    ICategory: defineAsyncComponent(() => import("@/components/icon/ICategory.vue")),
    IClose: defineAsyncComponent(() => import("@/components/icon/IClose.vue")),
  },
  props: {
    item: {
      type: Object as PropType<AlbionItem>,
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
      this.itemStore.itemForm = { ...this.item }
    },
    selectForRecipe() {
      this.itemStore.recipeForm.item_id = this.item.id
    },
    selectForMetarial() {
      this.itemStore.metarialForm.item_id = this.item.id
    }
  }
}
</script>

<style lang="css" scoped>
@reference "@/assets/main.css";

.item {
  @apply w-full bg-base-300 p-4 rounded-box;
  @apply flex flex-col gap-1;
}

.item div {
  @apply flex justify-between;
}
</style>
