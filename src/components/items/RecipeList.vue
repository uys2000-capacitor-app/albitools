<template>
  <DCollapse class="bg-base-200 ">
    <template #title>
      <div class="flex flex-row justify-between p-2 relative">
        <span>
          Recipes
        </span>
        <IRefresh class="absolute right-2 top-2 size-6 fill-base-content z-50" @click="getItems" />
      </div>
    </template>
    <template #content>
      <div class="flex flex-col gap-2">
        <label class="floating-label">
          <span>Filter</span>
          <input type="text" placeholder="Filter" class="input w-full max-w-full" v-model="filter" />
        </label>
        <template v-for="item in itemStore.recipes" :key="item.id">
          <RecipieListItem v-if="isFiltered(item)" :item="item" @remove="removeItem" />
        </template>
      </div>
    </template>
  </DCollapse>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import type { AlbionRecipe } from '@/types/albionItem';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    DCollapse: defineAsyncComponent(() => import("@/components/common/DCollapse.vue")),
    IRefresh: defineAsyncComponent(() => import("@/components/icon/IRefresh.vue")),
    RecipieListItem: defineAsyncComponent(() => import("@/components/items/RecipieListItem.vue")),
  },
  data() {
    return {
      filter: "",
      body: { prefix: "albion", resource: "recipes" },
      server: useServerStore(),
      itemStore: useItemStore()
    }
  },
  methods: {
    async getItems() {
      const res = await this.server.get<AlbionRecipe[]>(this.body)
      if (res) this.itemStore.recipes = res
    },
    async removeItem(id: number) {
      const res = await this.server.delete({ ...this.body, body: { id } }).catch(() => false)
      if (res) {
        const index = this.itemStore.recipes.findIndex(i => i.id == id)
        if (index != -1) this.itemStore.recipes.splice(index, 1)
      }
    },
    isFiltered(recipe: AlbionRecipe) {
      const filter = this.filter.toLocaleLowerCase()
      if (recipe.station.includes(filter)) return true
      if (recipe.city.includes(filter)) return true

      const item = this.itemStore.items.find(i => i.id == recipe.item_id)
      const itemName = item?.name.toLocaleLowerCase()
      const itemCategory = item?.category.toLocaleLowerCase()
      if (!itemName) return false
      if (itemName.includes(filter)) return true
      if (!itemCategory) return false
      if (itemCategory.includes(filter)) return true
      return false
    }
  },
  mounted() {
    this.getItems()
  }
}
</script>
