<template>
  <div class="w-full flex flex-col gap-4">
    <RecipeList />
    <RecipeForm class="sticky top-2" />
  </div>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import type { AlbionRecipe } from '@/types/albionItem';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    RecipeList: defineAsyncComponent(() => import("@/components/items/RecipeList.vue")),
    RecipeForm: defineAsyncComponent(() => import("@/components/items/RecipeForm.vue")),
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
  },
  mounted() {
    this.getItems()
  }
}
</script>
