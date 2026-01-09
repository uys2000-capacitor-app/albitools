<template>
  <DCollapse class="bg-base-200 ">
    <template #title>
      <div class="p-2">
        Add Recipe
      </div>
    </template>
    <template #content>
      <form class="flex flex-col gap-4" @submit.prevent="submit">
        <label class="floating-label">
          <span>Recipe Id</span>
          <input type="number" placeholder="Item Id" class="input w-full max-w-full"
            v-model="itemStore.recipeForm.id" />
        </label>
        <label class="floating-label">
          <span>Item Id</span>
          <input type="number" placeholder="Item Name" class="input w-full max-w-full"
            v-model="itemStore.recipeForm.item_id" />
        </label>
        <label class="floating-label">
          <span>Item Quantity</span>
          <input type="number" placeholder="Item Name" class="input w-full max-w-full"
            v-model="itemStore.recipeForm.item_quantity" />
        </label>
        <label class="floating-label">
          <span>Crafting Station</span>
          <select class="select w-full max-w-full" v-model="itemStore.recipeForm.station">
            <template v-for="station in albionStations" :key="station">
              <option :value="station">{{ station }}</option>
            </template>
          </select>
        </label>
        <label class="floating-label">
          <span>Crafting Bonus City</span>
          <select class="select w-full max-w-full" v-model="itemStore.recipeForm.city">
            <option value="">Nan</option>
            <template v-for="city in albionCities" :key="city">
              <option :value="city">{{ city }}</option>
            </template>
          </select>
        </label>
        <input class="btn btn-neutral" type="submit" value="create/update">
      </form>
    </template>
  </DCollapse>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import { AlbionCities } from '@/types/albionCity';
import type { AlbionRecipe } from '@/types/albionItem';
import { AlbionStations, } from '@/types/albionStation';
import { defineAsyncComponent } from 'vue';

export default {
  components: {
    DCollapse: defineAsyncComponent(() => import("@/components/common/DCollapse.vue")),
  },
  data() {
    return {
      albionStations: AlbionStations,
      albionCities: AlbionCities,
      itemStore: useItemStore(),
      body: { prefix: "albion", resource: "recipes" },
      server: useServerStore(),
    }
  },
  methods: {
    async getItems() {
      const res = await this.server.get<AlbionRecipe[]>(this.body)
      if (res) this.itemStore.recipes = res
    },
    async submit() {
      const item = { ...this.itemStore.recipeForm }
      if (item.id == 0) {
        const body = { ...item } as Record<string, string | number>
        delete body.id;
        const res = await this.server.insert({ ...this.body, body: body }).catch(() => false)
        if (res) this.getItems()
      }
      else {
        const res = await this.server.update({ ...this.body, body: item }).catch(() => false)
        if (res) {
          const index = this.itemStore.recipes.findIndex(i => i.id == item.id)
          if (index != -1) this.itemStore.recipes[index] = { ...item }
        }
      }
    },
  },
}
</script>
