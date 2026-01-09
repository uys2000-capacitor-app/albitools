<template>
  <DCollapse class="bg-base-200 ">
    <template #title>
      <div class="p-2">
        Add Metarial
      </div>
    </template>
    <template #content>
      <form class="flex flex-col gap-4" @submit.prevent="submit">
        <label class="floating-label">
          <span>Metarial Id</span>
          <input type="number" placeholder="Item Id" class="input w-full max-w-full"
            v-model="itemStore.metarialForm.id" />
        </label>
        <label class="floating-label">
          <span>Recipe Id</span>
          <input type="number" placeholder="Item Id" class="input w-full max-w-full"
            v-model="itemStore.metarialForm.recipe_id" />
        </label>
        <label class="floating-label">
          <span>Item Id</span>
          <input type="number" placeholder="Item Name" class="input w-full max-w-full"
            v-model="itemStore.metarialForm.item_id" />
        </label>
        <label class="floating-label">
          <span>Item Quantity</span>
          <input type="number" placeholder="Item Name" class="input w-full max-w-full"
            v-model="itemStore.metarialForm.item_quantity" />
        </label>
        <input class="btn btn-neutral" type="submit" value="create/update">
      </form>
    </template>
  </DCollapse>
</template>
<script lang="ts">
import { useItemStore } from '@/stores/items';
import { useServerStore } from '@/stores/server';
import type { AlbionRecipeMetarial } from '@/types/albionItem';
import { defineAsyncComponent } from 'vue';


export default {
  components: {
    DCollapse: defineAsyncComponent(() => import("@/components/common/DCollapse.vue")),
  },
  data() {
    return {
      itemStore: useItemStore(),
      body: { prefix: "albion", resource: "metarials" },
      server: useServerStore(),
    }
  },
  methods: {
    async getItems() {
      const data = await this.server.get<AlbionRecipeMetarial[]>(this.body)
      if (data) this.itemStore.metarials = data
    },
    async submit() {
      const item = { ...this.itemStore.metarialForm }
      if (item.id == 0) {
        const body = { ...item } as Record<string, string | number>
        delete body.id;
        const result = await this.server.insert({ ...this.body, body: body }).catch(() => false)
        if (result) this.getItems()
      }
      else {
        const result = await this.server.update({ ...this.body, body: item }).catch(() => false)
        if (result) {
          const index = this.itemStore.metarials.findIndex(i => i.id == item.id)
          if (index != -1) this.itemStore.metarials[index] = { ...item }
        }
      }
    },
  },
}
</script>
